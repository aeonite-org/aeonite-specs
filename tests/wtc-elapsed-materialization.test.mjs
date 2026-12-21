import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const load = path => JSON.parse(read('resources/aeonic-operations/v1/' + path + '.json'));
const name = 'wtc-elapsed-materialization';
const defs = load(name + '-contract.schema').$defs;

test('unpublished materialization imports the frozen instant and every dependency unchanged', () => {
  const source = read('sources/aes/v1/aeonic-temporal-' + name + '-v1.aeon');
  assert.match(source, /^publish:boolean = false$/m);
  assert.match(source, /^lifecycle:string = "proposal"$/m);
  const title = source.match(/^title:string = "(.+)"$/m)[1];
  assert.equal(source.match(/^  # (.+?) \[#/m)[1], title);
  const snapshot = load('snapshots/0.1/wtc-elapsed-contract.schema').$defs;
  const pending = new Set(['instantRecord']);
  for (const key of pending) {
    assert.ok(Object.hasOwn(snapshot, key));
    assert.deepEqual(defs[key], snapshot[key]);
    for (const [, child] of JSON.stringify(snapshot[key]).matchAll(/#\/\$defs\/(\w+)/g)) pending.add(child);
  }
});

test('materialization requires explicit form and scale, with no arithmetic or provider work', () => {
  const policy = defs.request.properties.policy;
  assert.deepEqual(policy.required, ['form', 'fractionScale']);
  assert.deepEqual(policy.properties.form.enum, ['local-wtc', 'utc-wtc']);
  assert.deepEqual(policy.properties.fractionScale.enum, ['minimal', ...Array.from('0123456789')]);
  for (const key of ['mapping', 'authority', 'providerCallbacks']) assert.equal(defs.work.properties[key].const, '0');
  for (const key of ['request', 'verificationInput', 'verificationResponse', 'valueResult', 'diagnosticResult']) {
    assert.equal(defs[key].additionalProperties, false);
  }
  assert.ok(!Object.hasOwn(defs.diagnosticResult.properties, 'value'));
  const defaults = load(name + '-resource-defaults').operation;
  assert.deepEqual(Object.keys(defaults), Object.keys(defs.operationLimits.properties));
  const frozen = load('snapshots/0.1/wtc-elapsed-resource-defaults').operation;
  for (const [key, value] of Object.entries(defaults)) {
    assert.equal(value, key === 'literalCharacters' ? 65536 : frozen[key]);
  }
});
