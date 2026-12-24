import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { readAeonChecked } from '@altopelago/aeon-sdk';

// Decode only the publication envelopes. The pinned SDK predates the embedded examples.
function section(file, anchor) {
  const source = readFileSync(new URL('../sources/' + file + '.aeon', import.meta.url), 'utf8');
  const { finalized } = readAeonChecked(source);
  const value = finalized.value ?? finalized;
  const body = (value.document ?? value).body;
  const parts = body.split('[# ' + anchor + ']');
  assert.equal(parts.length, 2, anchor);
  return parts[1].split(/\n##+ /)[0];
}

function jsonBlocks(text) {
  return [...text.matchAll(/~~~\$ json\n([\s\S]*?)\n~~~\$/g)].map(m => JSON.parse(m[1]));
}

const example = section('aes/v1/aes-events-v1', 'document-example');
const [records, canonical] = jsonBlocks(example);
const [outputs] = jsonBlocks(section('appendices/v1/appendix-canonical-form', 'whitespace'));
const gp = anchor => section('conventions/v1/aeon-gp-integrity-v1', anchor);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

// Read complete data rows so a correct digest in a different row cannot satisfy a case.
function digestRows(text) {
  const lines = text.split('\n').filter(line => line.startsWith('|') && line.endsWith('|'));
  const [head, , ...rows] = lines.map(line => line.slice(1, -1).split('|').map(cell => cell.trim()));
  assert.deepEqual(head.slice(-2), ['Bytes', 'SHA-256']);
  return rows;
}

function aeonExample(text) {
  const blocks = text.split('~~~$ aeon\n');
  assert.equal(blocks.length, 2);
  return blocks[1].split('\n~~~$')[0];
}

function withEnvelope(source, bytes) {
  return [
    source,
    '"aeon:envelope":securityEnvelope = {',
    '  integrity:integrityBlock = {',
    '    alg:string = "sha256"',
    '    hash:bytes = #' + sha256(bytes),
    '  }',
    '}',
  ].join('\n');
}

test('the document projection preserves prose, declaration presence and exact canonical layout', () => {
  assert.deepEqual(records, [
    { header: '$.profile', kind: 'StringLiteral', datatype: 'string', generics: [], clarifiers: [], value: 'core' },
    { header: '$.summary', kind: 'ProseLiteral', value: 'First\n  Second' },
    { path: '$.n', kind: 'SeparatorLiteral', value: '1' },
  ]);
  assert.deepEqual(outputs, ['', 'n = ^1\n', ':aeon = {\n  profile:string = "core"\n}\n',
    ':aeon = {\n  profile:string = "core"\n}\n\nn = ^1\n']);
  assert.equal(canonical, ':aeon = {\n  profile:string = "core"\n  summary = >`\n    First\n      Second\n  `\n}\n\nn = ^1\n');
  const [shorthand, expanded] = aeonExample(example).split('\n\n');
  assert.equal(shorthand, ':profile = "core"\n:summary = >`  First\\n    Second`\nn=^1');
  assert.equal(expanded.replace('}\nn', '}\n\nn') + '\n', canonical);
});

test('canonical objects and sequences have a single default layout', () => {
  const [containers] = jsonBlocks(section('appendices/v1/appendix-canonical-form', 'container-bytes'));
  assert.deepEqual(containers, [
    'x = {\n  p = >`Hello`\n}\n',
    'x = {\n}\n',
    'x = [1, 2]\n',
    'x = [\n  [\n    1,\n    2\n  ],\n  3\n]\n',
    'x@{meta = { a = 1, b = 2 }} = 0\n',
    'x@{meta = {  }} = 0\n',
    'x = (>`Hello`, 42)\n',
  ]);
});

test('canonical prose examples preserve payload spaces and escape inline text once', () => {
  const [examples] = jsonBlocks(section('appendices/v1/appendix-canonical-form', 'prose'));
  assert.deepEqual(examples, [
    'x = >`\n  A \n  \n  B\n`\n',
    'x@{note = >`A\\nB`} = 1\n',
    'x = >`A\\u000cB\\\\u000cC`\n',
  ]);
});

test('GP examples hash exact covered bytes including the last LF when present', () => {
  const state = gp('final-canonical-state');
  assert.deepEqual(jsonBlocks(state), [canonical]);
  const length = Buffer.byteLength(canonical);
  assert.ok(state.includes('Hash the ' + length + ' UTF-8 bytes'));
  assert.ok(state.includes('final LF is byte ' + length + '.'));
  const [source] = aeonExample(example).split('\n\n');
  assert.equal(aeonExample(gp('source-document')), source + '\n\n' + withEnvelope(source, canonical));
  const body = section('appendices/v1/appendix-integrity-envelope', 'minimal-full-example');
  assert.equal(aeonExample(body), withEnvelope('n=^1', outputs[1]));
  assert.deepEqual(digestRows(gp('coverage-boundaries')), [
    ['Header only', String(Buffer.byteLength(outputs[2])), '[$ ' + sha256(outputs[2]) + ']'],
    ['None', String(Buffer.byteLength(outputs[0])), '[$ ' + sha256(outputs[0]) + ']'],
  ]);
});

// AES Integrity §7 for these logical examples. All map keys here are ASCII.
function encode(value) {
  if (value === null) return 'n';
  if (typeof value === 'string') return 's' + Buffer.byteLength(value) + ':' + value;
  if (Array.isArray(value)) return 'l' + value.length + ':' + value.map(encode).join('');
  const keys = Object.keys(value).sort();
  return 'm' + keys.length + ':' + keys.map(k => encode(k) + encode(value[k])).join('');
}

test('AES structural inputs bind scope and projection independently of GP bytes', () => {
  const table = section('aes/v1/aes-integrity-v1', 'worked-digest-inputs');
  const expected = [];
  for (const [projection, scope, size] of [
    ['aeon.document.v1', 'aes.scope.document.v1', 524],
    ['aeon.document.v1', 'aes.scope.body.v1', 333],
    [null, 'aes.scope.body.v1', 314],
  ]) {
    const input = {
      integrity: 'aes.integrity.v1', events: 'aes.events.v1', profile: 'aes.complete.v1',
      projection, scope, ordering: 'aes.order.exact.v1', provenance: 'aes.provenance.excluded.v1',
      digest: 'sha256', records: scope === 'aes.scope.body.v1' ? records.filter(r => r.path) : records,
    };
    const bytes = 'aes.integrity.v1\0' + encode(input);
    assert.equal(Buffer.byteLength(bytes), size);
    expected.push([String(projection), scope, String(size), '[$ ' + sha256(bytes) + ']']);
  }
  assert.deepEqual(digestRows(table), expected);
});
