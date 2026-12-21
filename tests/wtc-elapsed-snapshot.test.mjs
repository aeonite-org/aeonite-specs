import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../resources/aeonic-operations/v1/snapshots/0.1/', import.meta.url);
const pins = {
  "aeonic-temporal-wtc-elapsed-v1.aeon": "23399871543a937e4f90e09708cf8b8c66437d32141d0f9b39318312abe10cee",
  "wtc-elapsed-authority.schema.json": "5461978259cd6b6da7a87f1a166324199f67573c4fbd6ebd724dc9eb4d623ed9",
  "wtc-elapsed-contract.schema.json": "fe71a0badd84ce6c369b0e9ada6cb37ebea8f12f95d8c6b554d77ff272f878fa",
  "wtc-elapsed-resource-defaults.json": "4d12ac00e2d904946381665bc8b3b5b42061c226090f2ccb7f7231ae3fce0cd1"
};

test('elapsed 0.1 pins all four unpublished resources independently of next', () => {
  for (const [name, digest] of Object.entries(pins)) {
    const bytes = readFileSync(new URL(name, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name);
  }
  const source = readFileSync(new URL('aeonic-temporal-wtc-elapsed-v1.aeon', root), 'utf8');
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^specSnapshotId:string = "aeonic-temporal-wtc-elapsed-specs-v1-snapshot-0[.]1"$/m);
  const links = [...source.matchAll(/@ (\/artifacts\/assets\/[^ ]+) /g)].map(match => match[1]);
  const expected = Object.keys(pins).filter(name => name.endsWith('.json'))
    .map(name => '/artifacts/assets/aeonic-operations/v1/snapshots/0.1/' + name);
  assert.deepEqual(links.sort(), expected.sort());
  const authority = JSON.parse(readFileSync(new URL('wtc-elapsed-authority.schema.json', root)));
  assert.equal(authority.$id, 'urn:aeonic-operations:temporal:wtc-elapsed:authority:v1:snapshot-0.1');
  const schema = JSON.parse(readFileSync(new URL('wtc-elapsed-contract.schema.json', root)));
  assert.equal(schema.$id, 'urn:aeonic-operations:temporal:wtc-elapsed:contract:v1:snapshot-0.1');
});
