import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const source = read('sources/aes/v1/aeonic-string-v1.aeon');
const resource = name => JSON.parse(read('resources/aeonic-operations/v1/string-' + name + '.json'));
const defs = resource('contract.schema').$defs;

test('working string proposal stays unpublished with six closed request forms', () => {
  assert.match(source, /^publish:boolean = false$/m);
  const names = ['concat', 'length', 'charAt', 'slice', 'contains', 'trim'];
  assert.deepEqual(defs.request.oneOf.map(r => r.$ref.split('/').pop()), names);
  for (const name of names) {
    assert.equal(defs[name].additionalProperties, false);
    assert.equal(defs[name].properties.operation.const, name);
    assert.equal(defs[name].properties.policy.$ref, '#/$defs/' + (name === 'trim' ? 'trimPolicy' : 'context'));
    assert.ok(source.includes('- ' + name + ' takes'));
  }
  assert.deepEqual(Object.keys(resource('resource-defaults')), Object.keys(defs.resourceLimits.properties));
});

test('scalar strings reject lone surrogates and index syntax preserves exact spellings', () => {
  const scalar = new RegExp(defs.scalarString.pattern, 'u');
  for (const s of ['😀', 'a\u0301', '\0', '']) assert.ok(scalar.test(s));
  for (const s of ['\ud800', '\udc00']) assert.ok(!scalar.test(s));
  const number = new RegExp(defs.finiteNumber.properties.value.pattern, 'u');
  for (const n of ['-0', '1.0', '1e0', '+.5', '1e999999']) assert.ok(number.test(n));
  for (const n of ['01', '1.', '1\n', 'NaN']) assert.ok(!number.test(n));
});
