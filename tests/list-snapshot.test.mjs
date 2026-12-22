import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../resources/aeonic-operations/v1/snapshots/0.1/', import.meta.url);
const pins = {
  "aeonic-list-v1.aeon": "b6d8181f9fdfc562e3e363a22b71d5bd5f66e2ab681bf973bded77a648147f2b",
  "list-contract.schema.json": "aa8fdfbe7ed88d000f75f7f5120d0f76eebc75cc1236ba1a893ac4d87ef5c7e0",
  "list-resource-defaults.json": "7572cc35f61e55dae18cf62793fbada224d35514c047ae49431537c57c32bb62"
};

test('list operations 0.1 pins all three unpublished resources independently of next', () => {
  for (const [name, digest] of Object.entries(pins)) {
    const bytes = readFileSync(new URL(name, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name);
  }
  const source = readFileSync(new URL('aeonic-list-v1.aeon', root), 'utf8');
  assert.match(source, /29dfe6444c4db43d671560db6189fd5a9a37b7a9/);
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^specSnapshotId:string = "aeonic-list-specs-v1-snapshot-0[.]1"$/m);
  const links = [...source.matchAll(/@ (\/artifacts\/assets\/[^ ]+) /g)].map(match => match[1]);
  const expected = Object.keys(pins).filter(name => name.endsWith('.json'))
    .map(name => '/artifacts/assets/aeonic-operations/v1/snapshots/0.1/' + name);
  assert.deepEqual(links.sort(), expected.sort());
  const schema = JSON.parse(readFileSync(new URL('list-contract.schema.json', root)));
  assert.equal(schema.$id, 'urn:aeonic-operations:list-contract:v1:snapshot-0.1');
});
