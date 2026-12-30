import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { readAeonChecked } from '@altopelago/aeon-sdk';
import { parseAnd } from 'and-core';

function read(path) {
  return readFileSync(new URL('../resources/' + path, import.meta.url), 'utf8');
}

function decode(source) {
  const { finalized } = readAeonChecked(source);
  const value = finalized.value ?? finalized;
  return value.document ?? value;
}

const contract = decode(read('conformance/v1/contract.aeon'));

function example(anchor, language) {
  const section = contract.body.split('[# ' + anchor + ']')[1].split(/\n##+ /)[0];
  const blocks = section.split('~~~$ ' + language + '\n');
  assert.equal(blocks.length, 2, anchor + ' ' + language);
  return blocks[1].split('\n~~~$')[0];
}

test('provider contract is a parseable normative proposal with distinct assessment anchors', () => {
  assert.equal(contract.id, 'aeon-provider-conformance-v1');
  assert.equal(contract.lifecycle, 'proposal');
  assert.equal(contract.publish, false);
  assert.equal(contract.normativity, 'normative');
  assert.equal(contract.bodyFormat, 'and-v2');
  const parsed = parseAnd(contract.body, { version: 'v2', allowV2: true });
  assert.equal(parsed.ok, true, parsed.errorCode);
  const anchors = [...contract.body.matchAll(/^#+ .+ \[# ([^\]]+)\]$/gm)].map(m => m[1]);
  assert.equal(new Set(anchors).size, anchors.length);
  for (const id of ['selection', 'declaration', 'representation', 'eligibility', 'execution',
    'bindings', 'core', 'acceptance', 'diagnostics', 'boundaries', 'aeos']) {
    assert.ok(anchors.includes(id), id);
  }
});

test('mixed AEON and JSON examples identify the same subject and historical candidate', () => {
  const aeon = example('examples', 'aeon');
  const json = JSON.parse(example('examples', 'json'));
  assert.deepEqual(decode(aeon), json);
  assert.deepEqual(decode(aeon.replace('version:string', 'version')), json);
  assert.equal(json.implementation.version, '2.4.0');
  const { query } = JSON.parse(read('snapshots/header-prose/1/manifest.json')).targets;
  assert.deepEqual(json.conformance, [{
    capability: 'SANSA.Query',
    scope: 'complete',
    specification: query.spec_snapshot_id,
    cts: query.proposed_cts_snapshot_id,
  }]);
});

test('first refusal examples distinguish occurrence starts from whole-input refusal', () => {
  const cases = JSON.parse(example('first-refusal', 'json'));
  assert.equal(cases.length, 3);
  const source = 'a = { b = 1 }';
  const start = Buffer.from(source).indexOf('b');
  const [both, depth, whole] = cases;
  for (const item of cases) assert.equal(item.source, source);
  assert.deepEqual(both.limits, { max_events: 1, max_path_depth: 1 });
  assert.deepEqual(depth.limits, { max_path_depth: 1 });
  assert.ok(whole.limits.max_input_bytes < Buffer.byteLength(source));
  const point = { stage: 'structure', path: null, span: [start, start] };
  assert.deepEqual(both.error, { ...point, code: 'EVENT_COUNT_EXCEEDED' });
  assert.deepEqual(depth.error, { ...point, code: 'MAX_PATH_DEPTH_EXCEEDED' });
  assert.deepEqual(whole.error, {
    stage: 'input', code: 'INPUT_SIZE_EXCEEDED', path: null, span: null,
  });
});
