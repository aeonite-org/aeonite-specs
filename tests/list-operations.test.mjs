import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const source = read('sources/aes/v1/aeonic-list-v1.aeon');
const resource = name => JSON.parse(read('resources/aeonic-operations/v1/list-' + name + '.json'));
const defs = resource('contract.schema').$defs;

test('unpublished list binding covers all operations and limits', () => {
  assert.match(source, /^publish:boolean = false$/m);
  const ops = ['length', 'at', 'slice', 'reverse', 'concat'];
  assert.deepEqual(defs.request.oneOf.map(r => r.$ref.split('/').pop()), ops);
  assert.deepEqual(defs.success.oneOf.map(r => r.properties.operation.const), ops);
  assert.deepEqual(Object.keys(resource('resource-defaults')), Object.keys(defs.resourceLimits.properties));
  for (const op of ops) {
    assert.equal(defs[op].additionalProperties, false);
    assert.ok(source.includes('- ' + op + ' takes'));
  }
});

test('elements preserve metadata and exclude intermediate numbers', () => {
  const names = defs.value.properties.category.enum;
  assert.equal(defs.value.allOf.length, names.length);
  for (const name of names) {
    const matches = defs.value.allOf.filter(x => x.if.properties.category.const === name);
    assert.deepEqual(matches.map(x => x.then.$ref), ['#/$defs/' + name]);
    assert.ok(!['exactNumber', 'exactRational'].includes(name));
    assert.equal(defs[name].properties.metadata.$ref, '#/$defs/metadata');
    assert.equal(defs[name].additionalProperties, false);
  }
  assert.ok(defs.node.required.includes('tag'));
  assert.equal(defs.freshList.properties.metadata, undefined);
});

test('finiteNumber admits Core separators only between digits', () => {
  const re = new RegExp(defs.finiteNumber.properties.value.pattern, 'u');
  for (const s of ['1_000', '-1_2.3_4E+0_1', '.1_2']) assert.ok(re.test(s));
  for (const s of ['_1', '1_', '1__2', '1_.0', '1e_3']) assert.ok(!re.test(s));
});
