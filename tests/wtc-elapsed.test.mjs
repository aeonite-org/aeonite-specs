import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const load = path => JSON.parse(read('resources/aeonic-operations/v1/' + path + '.json'));
const defs = load('wtc-elapsed-contract.schema').$defs;

test('elapsed proposal is unpublished and keeps imported evidence and numbers intact', () => {
  const source = read('sources/aes/v1/aeonic-temporal-wtc-elapsed-v1.aeon');
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^lifecycle:string = "proposal"$/m);
  for (const name of ['wtc', 'known-offset-arithmetic']) {
    const frozen = load('snapshots/0.1/' + name + '-contract.schema').$defs;
    const keys = name === 'wtc' ? ['assessment', 'materialization', 'claim'] :
      ['finiteAmount', 'derivedAmount', 'finiteNumber', 'exactNumber'];
    for (const key of keys) assert.deepEqual(defs[key], frozen[key]);
  }
  for (const kind of ['configuration', 'operation']) {
    const defaults = load('wtc-elapsed-resource-defaults')[kind];
    assert.deepEqual(Object.keys(defaults), Object.keys(defs[kind + 'Limits'].properties));
    assert.ok(Object.values(defaults).every(v => Number.isInteger(v) && v > 0));
  }
  assert.equal(defs.request.oneOf.length, 2);
  assert.equal(defs.result.oneOf.length, 3);
  assert.ok(!Object.hasOwn(defs.diagnosticResult.properties, 'value'));
});

test('mapping envelope keeps digest outside payload and separates leap identity from fraction', () => {
  const envelope = load('wtc-elapsed-authority.schema');
  assert.deepEqual(envelope.required, ['payload', 'sha256']);
  const payload = envelope.properties.payload;
  assert.equal(payload.additionalProperties, false);
  assert.ok(!Object.hasOwn(payload.properties, 'sha256'));
  assert.deepEqual(payload.properties.adjustments.items.properties.adjustment.enum, [1, -1]);
  const fraction = new RegExp(defs.position.properties.fraction.pattern);
  for (const v of ['0','0001','123456789123']) assert.ok(fraction.test(v));
  for (const v of ['00','01.2','1\n','100','-1']) assert.ok(!fraction.test(v));
  const starts = [10, 11, 10].map((offset, i) => Date.UTC(1972, 0, 1+i)/1000 + offset);
  assert.deepEqual(starts, [63072010, 63158411, 63244810]);
  assert.equal(starts[1]-starts[0], 86401);
  assert.equal(starts[2]-starts[1], 86399);
});

test('elapsed diagnostics preserve Sun-dial refusals and admission precedes arithmetic', () => {
  const reasons = defs.diagnosticResult.properties.reason.enum;
  for (const reason of ['zone_unavailable','zone_gap','ambiguous_gap_boundary','offset_zone_conflict'])
    assert.ok(reasons.includes(reason));
  const source = read('sources/aes/v1/aeonic-temporal-wtc-elapsed-v1.aeon');
  assert.match(source, /Require A strictly positive/);
  assert.match(source, /magnitude before normalization, including authored zero/);
});
