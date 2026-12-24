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

test('the document projection preserves prose, declaration presence and exact canonical layout', () => {
  assert.deepEqual(records, [
    { header: '$.profile', kind: 'StringLiteral', datatype: 'string', generics: [], clarifiers: [], value: 'core' },
    { header: '$.summary', kind: 'ProseLiteral', value: 'First\n  Second' },
    { path: '$.n', kind: 'SeparatorLiteral', value: '1' },
  ]);
  assert.deepEqual(outputs, ['', 'n = ^1\n', ':aeon = {\n  profile:string = "core"\n}\n',
    ':aeon = {\n  profile:string = "core"\n}\n\nn = ^1\n']);
  assert.equal(canonical, ':aeon = {\n  profile:string = "core"\n  summary = >`\n    First\n      Second\n  `\n}\n\nn = ^1\n');
  const [shorthand, expanded] = example.split('~~~$ aeon\n')[1].split('\n~~~$')[0].split('\n\n');
  assert.equal(expanded.replace('}\nn', '}\n\nn') + '\n', canonical);
  assert.ok(gp('source-document').includes(shorthand + '\n\n' + shorthand + '\n"aeon:envelope"'));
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
  assert.deepEqual(jsonBlocks(gp('final-canonical-state')), [canonical]);
  const body = section('appendices/v1/appendix-integrity-envelope', 'minimal-full-example');
  for (const [text, size, evidence] of [
    [canonical, 88, gp('source-document')], [outputs[1], 7, body],
    [outputs[2], 38, gp('coverage-boundaries')], [outputs[0], 0, gp('coverage-boundaries')],
  ]) {
    assert.equal(Buffer.byteLength(text), size);
    assert.ok(evidence.includes(sha256(text)));
  }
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
    const row = table.split('\n').find(line => line.includes(sha256(bytes)));
    assert.ok(row, scope);
    assert.deepEqual(row.split('|').slice(1, 4).map(x => x.trim()), [String(projection), scope, String(size)]);
  }
});
