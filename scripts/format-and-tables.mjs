#!/usr/bin/env node
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readAeonChecked } from '@altopelago/aeon-sdk';
import { emitCanonical, parseAnd } from 'and-core';
import stringWidth from 'string-width';

const root = path.resolve(import.meta.dirname, '..');
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

function parse(source) {
  const { finalized } = readAeonChecked(source);
  const value = finalized.value ?? finalized;
  const { body, bodyFormat } = value.document ?? value;
  if (bodyFormat !== 'and-v2' || typeof body !== 'string') {
    throw new Error('Expected an and-v2 specification body');
  }
  const parsed = parseAnd(body, { version: 'v2', allowV2: true, includeSpans: true });
  if (!parsed.ok) throw new Error(`Invalid &ND: ${parsed.errorCode}`);
  return {
    body,
    lines: body.split(/\r?\n/),
    document: parsed.document,
    canonical: emitCanonical(parsed.document, { profile: 'standalone', version: 'v2' }),
  };
}

function* tables(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'table') {
    yield node;
    return;
  }
  for (const child of Object.values(node)) yield* tables(child);
}

// Find delimiters in decoded &ND. A literal pipe can have several backslashes
// in the AEON trimtick, so use pipe ordinals to slice the original spelling.
function splitRow(raw, decoded, cells) {
  const first = decoded.indexOf('|');
  const pipes = [...raw.matchAll(/\|/g)].map(match => match.index);
  const end = decoded.trimEnd().length;
  const closed = end > first + 1 && decoded[end - 1] === '|';
  const boundaries = [pipes[0]];
  let ordinal = 1;
  let escaped = false;
  for (let i = first + 1; i < end; i++) {
    if (decoded[i] === '|') {
      if (!escaped || i === end - 1) boundaries.push(pipes[ordinal]);
      ordinal++;
    }
    escaped = !escaped && decoded[i] === '\\';
  }
  if (!closed) boundaries.push(raw.length);
  if (first < 0 || ordinal !== pipes.length || boundaries.length !== cells.length + 1) {
    throw new Error('Cannot map parsed table cells to source');
  }
  let column = 0;
  const parts = cells.map(({ colSpan = 1 }, i) => {
    let left = boundaries[i] + 1;
    let right = boundaries[i + 1];
    while (left < right && raw[left] === ' ') left++;
    while (right > left && raw[right - 1] === ' ') right--;
    const text = raw.slice(left, right);
    // A span touches the pipe, while a literal > needs a leading space.
    const content = colSpan > 1 ? text : ' ' + text;
    const part = { column, colSpan, content, width: stringWidth(content) + 1 };
    column += colSpan;
    return part;
  });
  return { prefix: raw.slice(0, pipes[0]), parts, closed, length: raw.length };
}

function planTable(rows, columns) {
  const widths = Array(columns).fill(0);
  const available = ({ column, colSpan }) => {
    let width = colSpan - 1; // Spanned cells occupy the intervening pipes.
    for (let i = column; i < column + colSpan; i++) width += widths[i];
    return width;
  };
  const parts = rows.flatMap(row => row.parts);
  for (const part of parts) {
    if (part.colSpan === 1) widths[part.column] = Math.max(widths[part.column], part.width);
  }
  for (const part of parts) {
    if (part.colSpan > 1) {
      widths[part.column + part.colSpan - 1] += Math.max(0, part.width - available(part));
    }
  }
  // Only plain indentation is interchangeable. Preserve list and quote markers.
  const plain = rows.every(row => /^ *$/.test(row.prefix));
  const margin = rows.reduce((min, row) => Math.min(min, row.prefix.length), Infinity);
  let growth = 0;
  for (const row of rows) {
    if (plain) row.prefix = row.prefix.slice(0, margin);
    growth += row.prefix.length + Number(row.closed) - row.length;
    for (const [i, part] of row.parts.entries()) {
      const openEnd = !row.closed && i === row.parts.length - 1;
      if (openEnd && part.content === ' ') part.content = '';
      part.padding = openEnd ? 0 : available(part) - part.width + 1;
      growth += 1 + part.content.length + part.padding;
    }
  }
  return growth;
}

function renderRow({ prefix, parts, closed }) {
  return prefix + parts.map(part =>
    '|' + part.content + ' '.repeat(part.padding)
  ).join('') + (closed ? '|' : '');
}

export function formatSpec(source) {
  const original = parse(source);
  const lines = source.split('\n');
  const opener = lines.findIndex(line => /^body:prose\s*=\s*>`\s*$/.test(line));
  if (opener < 0) throw new Error('Missing body trimtick');
  // The SDK retains the opening newline for CRLF trimticks.
  const bodyStart = opener + (lines[opener].endsWith('\r') && original.lines[0] === '' ? 0 : 1);
  const plans = [];
  // Padding is ASCII, so its source length delta also counts decoded code points.
  let size = 0;
  for (const _ of original.body) size++;
  for (const table of tables(original.document)) {
    const start = table.span.startLine - 1;
    const columns = table.header.reduce((sum, cell) => sum + (cell.colSpan ?? 1), 0);
    const separator = Array(columns).fill({});
    const index = bodyStart + start;
    const rows = [table.header, separator, ...table.rows].map((cells, i) =>
      splitRow(lines[index + i].replace(/\r$/, ''), original.lines[start + i], cells)
    );
    size += planTable(rows, columns);
    plans.push({ index, rows });
  }
  // Match the locked AEON SDK default before materializing any padding.
  if (size > 1_048_576) throw new Error('Table padding exceeds max_string_codepoints');
  for (const { index, rows } of plans) {
    rows.forEach((row, i) => {
      lines[index + i] = renderRow(row) + (lines[index + i].endsWith('\r') ? '\r' : '');
    });
  }
  const formatted = lines.join('\n');
  if (formatted !== source) {
    if (formatted.replaceAll(' ', '') !== source.replaceAll(' ', '')) {
      throw new Error('Formatting changed more than ASCII spaces');
    }
    if (parse(formatted).canonical !== original.canonical) {
      throw new Error('Formatting changed canonical &ND');
    }
  }
  return { formatted, count: plans.length };
}

async function main(args) {
  const flags = args.filter(arg => arg.startsWith('-'));
  const files = args.filter(arg => !arg.startsWith('-'));
  if (flags.length > 1 || flags.some(flag => !['--check', '--write'].includes(flag)) ||
      (!flags.length && files.length !== 1)) {
    throw new Error('Usage: node scripts/format-and-tables.mjs [--check | --write] [file.aeon ...]');
  }
  if (!files.length) {
    const dir = path.join(root, 'sources');
    for (const name of (await readdir(dir, { recursive: true })).sort()) {
      if (name.endsWith('.aeon')) files.push(path.join(dir, name));
    }
  }
  const changes = [];
  let tables = 0;
  for (const file of files) {
    try {
      const source = utf8.decode(await readFile(file));
      const { formatted, count } = formatSpec(source);
      if (!flags.length) return process.stdout.write(formatted);
      tables += count;
      if (formatted !== source) changes.push({ file, formatted });
    } catch (error) {
      throw new Error(`${path.relative(root, file)}: ${error.message}`, { cause: error });
    }
  }
  // Validate the entire batch before touching any source file.
  for (const { file, formatted } of changes) {
    if (flags[0] === '--write') await writeFile(file, formatted);
    console.log(path.relative(root, file));
  }
  const check = flags[0] === '--check';
  console.log(`${files.length} specs, ${tables} tables, ${changes.length} files ${check ? 'need formatting' : 'formatted'}.`);
  if (check && changes.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
