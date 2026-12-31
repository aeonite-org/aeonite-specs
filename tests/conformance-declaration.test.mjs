import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { readAeonChecked } from '@altopelago/aeon-sdk';

const root = 'resources/conformance-declaration/v1/';
const source = 'sources/conformance/v1/conformance-declaration-v1.aeon';
const read = file => readFileSync(new URL('../' + file, import.meta.url));
const hash = file => createHash('sha256').update(read(file)).digest('hex');
const manifest = JSON.parse(read(root + 'manifest.json'));

function document(text) {
  const { finalized } = readAeonChecked(text);
  const value = finalized.value ?? finalized;
  return value.document ?? value;
}

test('the exchange marker pins its own formal source and schema', () => {
  const status = JSON.parse(read(root + 'status.json'));
  assert.equal(status.manifest_sha256, hash(root + 'manifest.json'));
  assert.equal(manifest.spec_snapshot_id, 'conformance-declaration-specs-v1-snapshot-0.1');
  assert.deepEqual(manifest.inputs, {
    [source]: hash(source),
    [root + 'declaration.aeos']: hash(root + 'declaration.aeos'),
  });
  const spec = document(read(source).toString());
  assert.equal(spec.lifecycle, status.lifecycle);
  assert.equal(spec.publish, status.publish);
  assert.ok(spec.body.includes(manifest.purl.definitions));
});

test('schema separates the header and requires each of the four entry fields', () => {
  const { aeos } = document(read(root + 'declaration.aeos').toString());
  assert.equal(aeos.id, manifest.format);
  assert.equal(aeos.world, 'closed');
  const byPath = new Map(aeos.rules.map(r => [r.path ?? r.selector, r.constraints]));
  assert.equal(byPath.size, aeos.rules.length);
  assert.equal(byPath.get('$.<"aeon">.format').required, true);
  assert.equal(byPath.has('$.format'), false);
  assert.equal(byPath.get('$.conformance').min_children, 1);
  for (const name of ['capability', 'scope', 'specification', 'cts']) {
    const field = byPath.get('$.conformance.*.' + name);
    assert.equal(field.kind, 'StringLiteral');
    assert.equal(field.required, true);
  }
});

test('the two illustrative representations carry the same declaration', () => {
  const { body } = document(read(source).toString());
  const aeon = body.split('~~~$ aeon\n')[1].split('\n~~~$')[0];
  const json = JSON.parse(body.split('~~~$ json\n')[1].split('\n~~~$')[0]);
  // The locked publication SDK predates header processing. Check the literal
  // header separately here. Full document parsing is covered by exchange CTS.
  const [header, ...payload] = aeon.split('\n');
  assert.equal(header, ':format = "' + manifest.format + '"');
  assert.deepEqual({ format: manifest.format, ...document(payload.join('\n')) }, json);
});
