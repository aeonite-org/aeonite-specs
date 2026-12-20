import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const resource = name => JSON.parse(read('resources/aeonic-operations/v1/' + name));

test('civil-day proposal is unpublished and retains WTC shared allowances only', () => {
  const source = read('sources/aes/v1/aeonic-temporal-wtc-civil-day-v1.aeon');
  assert.match(source, /^publish:boolean = false$/m);
  const defaults = resource('wtc-civil-day-resource-defaults.json');
  const frozen = resource('snapshots/0.1/wtc-resource-defaults.json');
  const keys = ['depth', 'nodes', 'textBytes', 'logicalRequestBytes', 'rawInputBytes', 'resultBytes', 'rawOutputBytes'];
  assert.deepEqual(defaults, {
    ...Object.fromEntries(keys.map(k => [k, frozen[k]])), calendarWork: 1, countDigits: 7,
  });
  const defs = resource('wtc-civil-day-contract.schema.json').$defs;
  for (const record of [defs.request, defs.request.properties.policy, defs.claim, defs.derived, ...defs.diagnostic.oneOf])
    assert.equal(record.additionalProperties, false);
  const count = new RegExp(defs.count.pattern);
  for (const s of ['1', '-1', '0', '3652058']) assert.ok(count.test(s));
  for (const s of ['+1', '01', '-0', '1.5', '0\n', '']) assert.ok(!count.test(s));
  for (const d of defs.diagnostic.oneOf) {
    assert.ok(!Object.hasOwn(d.properties, 'derivedClaim'));
    assert.equal(Object.hasOwn(d.properties, 'claim'), ['calendar', 'output'].includes(d.properties.stage.const));
  }
});
