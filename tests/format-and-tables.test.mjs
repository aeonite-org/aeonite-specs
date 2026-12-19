import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { formatSpec } from '../scripts/format-and-tables.mjs';

function spec(...lines) {
  return ['bodyFormat:string = "and-v2"', 'body:prose = >`', '  &ND v2', '',
    ...lines.map(line => line ? '  ' + line : ''), '`', ''].join('\n');
}

const input = spec('|A| B |', '|<--|-->|', '|wide|x|', '| | |', '|~ Caption');
const expected = spec('| A    | B   |', '| <--  | --> |', '| wide | x   |', '|      |     |', '|~ Caption');

test('aligns only cell padding and preserves alignment, empty cells, captions and CRLF', () => {
  for (const newline of ['\n', '\r\n']) {
    const result = formatSpec(input.replaceAll('\n', newline));
    assert.equal(result.count, 1);
    assert.equal(result.formatted, expected.replaceAll('\n', newline));
    assert.deepEqual(formatSpec(result.formatted), result);
  }
});

test('counts wide and combining characters in source columns', () => {
  const source = spec('|字|e\u0301|', '|---|-=-|', '|a|字字|');
  assert.equal(formatSpec(source).formatted,
    spec('| 字  | e\u0301    |', '| --- | -=-  |', '| a   | 字字 |'));
});

test('distinguishes adjacent spans from literal > content, including a spanning header', () => {
  const source = spec('|> Heading|C|', '|---|---|---|', '| > literal |x|y|', '|>> long spanning content|');
  const { formatted } = formatSpec(source);
  const rows = formatted.split('\n').filter(line => line.includes('|'));
  assert.match(rows[0], /^  \|> Heading/);
  assert.match(rows[2], /^  \| > literal /);
  assert.match(rows[3], /^  \|>> long spanning content/);
  assert.equal(new Set(rows.map(line => line.length)).size, 1);
  assert.equal(formatSpec(formatted).formatted, formatted);
});

test('uses &ND escaping for delimiters and AEON spelling for widths', () => {
  const pipe = '[$ ' + '\\'.repeat(6) + '|]';
  const tick = '[$ \\`]';
  const source = spec('|A|B|', '|---|---|', `|${pipe}|[$  ]|`, `|${tick}|x|`);
  const { formatted } = formatSpec(source);
  assert.ok(formatted.includes(`| ${pipe} | [$  ] |`));
  assert.ok(formatted.includes(`| ${tick}      | x     |`));
  assert.equal(formatSpec(formatted).formatted, formatted);
});

test('ignores table examples inside fences and preserves quoted table prefixes', () => {
  const source = spec('~~~$ text', '|a|b|', '|---|---|', '~~~$', '',
    '> |a|b|', '> |---|---|', '> |x|y|', '', 'Prose | with pipes.');
  const { formatted, count } = formatSpec(source);
  assert.equal(count, 1);
  assert.equal(formatted, source.replace('> |a|b|', '> | a   | b   |')
    .replace('> |---|---|', '> | --- | --- |').replace('> |x|y|', '> | x   | y   |'));
});

test('preserves omitted final delimiters without adding trailing whitespace', () => {
  assert.equal(formatSpec(spec('|A|B', '|---|---', '|x|y')).formatted,
    spec('| A   | B', '| --- | ---', '| x   | y'));
});

test('preview and check never write, and a failed batch leaves earlier files untouched', async t => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'spec-tables-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'input.aeon');
  const bad = path.join(dir, 'invalid.aeon');
  await writeFile(file, input);
  await writeFile(bad, spec('|A|B|', '|---|---|', '|x|'));
  const run = (...args) => spawnSync(process.execPath, [
    path.resolve(import.meta.dirname, '../scripts/format-and-tables.mjs'), ...args,
  ], { cwd: dir, encoding: 'utf8' });
  assert.equal(run(file).stdout, expected);
  assert.equal(run('--check', file).status, 1);
  const failure = run('--write', file, bad);
  assert.equal(failure.status, 1);
  assert.match(failure.stderr, /invalid_table_shape/);
  await writeFile(bad, Buffer.concat([Buffer.from(input), Buffer.from([0xff])]));
  assert.equal(run('--write', file, bad).status, 1);
  assert.equal(await readFile(file, 'utf8'), input);
  assert.equal(run('--write', file).status, 0);
  assert.equal(await readFile(file, 'utf8'), expected);
  assert.equal(run('--check', file).status, 0);
});

test('accepts a bare pipe as a one-column empty row', () => {
  assert.equal(formatSpec(spec('|A|', '|---|', '|', '|~ Cap')).formatted,
    spec('| A   |', '| --- |', '|', '|~ Cap'));
});

test('aligns rows with incidental extra indentation', () => {
  const source = spec('|A|B|', ' |---|---|', '|x|yy|', '|~ Cap');
  const { formatted } = formatSpec(source);
  const rows = formatted.split('\n').filter(line => line.includes('|') && !line.includes('|~'));
  assert.equal(new Set(rows.map(line => line.length)).size, 1);
  assert.equal(formatSpec(formatted).formatted, formatted);
});

function assertNoLargePadding(check) {
  const repeat = String.prototype.repeat;
  let expanded = 0;
  try {
    String.prototype.repeat = function(n) {
      if (this === ' ' && n > 1000) expanded++;
      return repeat.call(this, n);
    };
    check();
  } finally {
    String.prototype.repeat = repeat;
  }
  assert.equal(expanded, 0);
}

test('rejects excessive cumulative padding before expanding even the first row', () => {
  const wide = 'x'.repeat(1024);
  const table = [`|${wide}|B|`, '|---|---|', ...Array(520).fill('|x|y|')];
  const source = spec(...table, '', ...table);
  assertNoLargePadding(() => {
    assert.throws(() => formatSpec(source), /padding.*max_string_codepoints/);
  });
});

test('open rows never allocate unused final-column padding', () => {
  const source = spec('|A|' + 'x'.repeat(1024), '|---|---', ...Array(64).fill('|x|y'));
  assertNoLargePadding(() => {
    assert.ok(formatSpec(source).formatted.includes('| x   | y\n'));
  });
});

test('aligns quoted rows without removing nested quote markers', () => {
  for (const prefix of ['> ', '> > ']) {
    const source = spec(prefix + '|A|B|', prefix + ' |---|---|', prefix + '|x|yy|', prefix + '|~ Cap');
    const expected = spec(prefix + '| A   | B   |', prefix + '| --- | --- |',
      prefix + '| x   | yy  |', prefix + '|~ Cap');
    assert.equal(formatSpec(source).formatted, expected);
    assert.equal(formatSpec(expected).formatted, expected);
  }
});
