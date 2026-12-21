import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../resources/aeonic-operations/v1/snapshots/0.1/', import.meta.url);
const pins = {
  "aeonic-temporal-wtc-elapsed-materialization-v1.aeon": "422a53342675bbc09f645fbdcf60e3319a2824f14be1071992fc241e269203f1",
  "wtc-elapsed-materialization-contract.schema.json": "c25b3700d02fd1fd77234a7b1a39a0b16dbef218a9f170e85e97ebcb3e0a58ab",
  "wtc-elapsed-materialization-resource-defaults.json": "da9d60b8b19dc843e9b4586d35f2ac3ec0fac33057638d4e6017955f618c36b5"
};

test('elapsed materialization 0.1 pins all three unpublished resources independently of next', () => {
  for (const [name, digest] of Object.entries(pins)) {
    const bytes = readFileSync(new URL(name, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name);
  }
  const source = readFileSync(new URL('aeonic-temporal-wtc-elapsed-materialization-v1.aeon', root), 'utf8');
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^specSnapshotId:string = "aeonic-temporal-wtc-elapsed-materialization-specs-v1-snapshot-0[.]1"$/m);
  const links = [...source.matchAll(/@ (\/artifacts\/assets\/[^ ]+) /g)].map(match => match[1]);
  const expected = Object.keys(pins).filter(name => name.endsWith('.json'))
    .map(name => '/artifacts/assets/aeonic-operations/v1/snapshots/0.1/' + name);
  assert.deepEqual(links.sort(), expected.sort());
  const schema = JSON.parse(readFileSync(new URL('wtc-elapsed-materialization-contract.schema.json', root)));
  assert.equal(schema.$id, 'urn:aeonic-operations:temporal:wtc-elapsed-materialization:contract:v1:snapshot-0.1');
});
