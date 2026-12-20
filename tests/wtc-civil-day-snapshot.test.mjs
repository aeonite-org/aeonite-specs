import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../resources/aeonic-operations/v1/snapshots/0.1/', import.meta.url);
const pins = {
  "aeonic-temporal-wtc-civil-day-v1.aeon": "4b920ac52ac81cc5a6b093053eb40e745433416807aa9a45c4421503d711d460",
  "wtc-civil-day-contract.schema.json": "24003b1502c878aa9b80166d2fa80dceda432eb755d5e1730f4064c320731d3d",
  "wtc-civil-day-resource-defaults.json": "8a50804ed7f742a2930387349f25d81ad16433e6f104fcbeac8ce92dea2d6183"
};

test('civil-day 0.1 pins all three unpublished resources independently of next', () => {
  for (const [name, digest] of Object.entries(pins)) {
    const bytes = readFileSync(new URL(name, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name);
  }
  const source = readFileSync(new URL('aeonic-temporal-wtc-civil-day-v1.aeon', root), 'utf8');
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^specSnapshotId:string = "aeonic-temporal-wtc-civil-day-specs-v1-snapshot-0[.]1"$/m);
  const schema = JSON.parse(readFileSync(new URL('wtc-civil-day-contract.schema.json', root)));
  assert.equal(schema.$id, 'urn:aeonic-operations:temporal:wtc-civil-day:contract:v1:snapshot-0.1');
});
