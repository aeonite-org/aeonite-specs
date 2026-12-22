import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../resources/aeonic-operations/v1/snapshots/0.1/', import.meta.url);
const pins = {
  "aeonic-string-v1.aeon": "09fe161c4093b238d033e8af709bbe547751766e179337b7e02b5c596693f1ab",
  "string-contract.schema.json": "06d7718820df85eadd73ecce4f36d445dc2593fc2a8ef1c2fa349a4c8415aa55",
  "string-resource-defaults.json": "b5970ce07a77f17947766048d29ff80b61a483641c8d41d905cccc80c633aa0b"
};

test('string operations 0.1 pins all three unpublished resources independently of next', () => {
  for (const [name, digest] of Object.entries(pins)) {
    const bytes = readFileSync(new URL(name, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name);
  }
  const source = readFileSync(new URL('aeonic-string-v1.aeon', root), 'utf8');
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^specSnapshotId:string = "aeonic-string-specs-v1-snapshot-0[.]1"$/m);
  const links = [...source.matchAll(/@ (\/artifacts\/assets\/[^ ]+) /g)].map(match => match[1]);
  const expected = Object.keys(pins).filter(name => name.endsWith('.json'))
    .map(name => '/artifacts/assets/aeonic-operations/v1/snapshots/0.1/' + name);
  assert.deepEqual(links.sort(), expected.sort());
  const schema = JSON.parse(readFileSync(new URL('string-contract.schema.json', root)));
  assert.equal(schema.$id, 'urn:aeonic-operations:string-contract:v1:snapshot-0.1');
});
