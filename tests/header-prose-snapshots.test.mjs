import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { readAeonChecked } from '@altopelago/aeon-sdk';
import { parseAnd } from 'and-core';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const manifest = JSON.parse(read('resources/snapshots/header-prose/1/manifest.json'));
const { targets, snapshot_inputs: snapshots, base_inputs: base } = manifest;
const contents = key => read(snapshots[key].path).toString();

test('each documented marker selects one contract and one proposed CTS name', () => {
  const docs = read('docs/header-prose-spec-snapshots.md').toString();
  const rows = docs.split('\n').filter(line => line.startsWith('| ') && line.includes('-specs-v'));
  assert.equal(rows.length, 23);
  assert.equal(Object.keys(targets).length, 23);
  const ids = new Set();
  const selection = contents('selection');
  for (const row of rows) {
    const [, lane, spec, , cts] = row.split('|').map(s => s.trim().replaceAll('`', ''));
    const target = targets[lane];
    assert.equal(target.spec_snapshot_id, spec);
    assert.equal(target.proposed_cts_snapshot_id, cts);
    assert.equal(cts, spec.replace('-specs-v', '-cts-v'));
    assert.match(spec, lane === 'note' ? /-specs-v2-snapshot-0\.1$/ : /-specs-v1-snapshot-0\.\d+$/);
    assert.equal(target.selection_clause, lane);
    assert.equal(selection.split('[# ' + lane + ']').length, 2);
    ids.add(spec);
  }
  assert.equal(ids.size, 23);
  assert.equal(targets.query.spec_snapshot_id, 'sansa-query-specs-v1-snapshot-0.3');
  for (const section of ['implementation-conformance-slice', 'expressions', 'text-values',
    'security-and-policy', 'diagnostics']) {
    assert.ok(targets.query.clauses.query.includes(section), section);
  }
  assert.ok(targets.integrity.clauses['gp-integrity'].includes('envelope-exclusion-rule'));
  assert.ok(targets.integrity.clauses['aes-integrity'].includes('7-deterministic-structural-byte-mapping'));
});

test('Core distinguishes profile admission and Query specifies expression rendering', () => {
  const rules = contents('selection');
  assert.ok(targets.core.clauses.generic.includes('core-descriptors'));
  assert.ok(targets.core.clauses.compliance.includes('generic-parameter-semantics'));
  assert.ok(targets.profile.clauses.generic.includes('gp-admission'));
  const admission = rules.split('[# generic-admission]')[1].split('[# nodes]')[0];
  assert.ok(admission.includes('r:rational<number> = |1/3|'));
  assert.ok(admission.includes('doc:node<string> = ~tag'));
  assert.ok(admission.includes('doc:node<node> = ~tag'));
  const query = rules.split('[# query]')[1].split('[# instruction]')[0];
  assert.ok(query.includes('canonical expression rendering'));
  assert.ok(query.includes('.color == #Ff_00_Aa'));
  assert.ok(query.includes('.color == #ff00aa'));
});

test('node selection, inherited authority and historical exceptions stay explicit', () => {
  for (const lane of ['aes', 'events', 'telex', 'film', 'inspect']) {
    assert.equal(targets[lane].portable_node_mapping, 'tagged');
    assert.ok(targets[lane].clauses.nodes.includes('portable-records'));
  }
  for (const lane of ['note', 'poem']) {
    assert.equal(targets[lane].portable_node_mapping, 'indexed-heads');
    assert.ok(targets[lane].clauses.events.includes('5-4-nodes'));
  }
  assert.equal(base.nodes.lifecycle, 'proposal');
  assert.equal(base['json-profile'].normativity, 'informative');
  assert.equal(base['former-values'].lifecycle, 'superseded');
  assert.equal(base['aes-appendix'].lifecycle, 'superseded');
  assert.ok(targets['value-semantics'].clauses.asl.includes('text-values'));
});

test('snapshot bytes and unpublished AEON envelopes retain the selected metadata', () => {
  assert.equal(Object.keys(snapshots).length, 9);
  for (const [key, item] of Object.entries(snapshots)) {
    const bytes = read(item.path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), item.sha256, key);
    if (!item.id) continue;
    const { finalized } = readAeonChecked(bytes.toString());
    const value = finalized.value ?? finalized;
    const doc = value.document ?? value;
    assert.equal(doc.id, item.id);
    assert.equal(doc.publish, false);
    assert.equal(doc.lifecycle, 'proposal');
    assert.equal(doc.bodyFormat, 'and-v2');
    const parsed = parseAnd(doc.body, { version: 'v2', allowV2: true });
    assert.ok(parsed.ok, key + ' ' + parsed.errorCode);
    if (key === 'selection') continue;
    const lane = key === 'asl-03' ? 'aeonic-comparison' : 'aeonic-' + item.derived_from;
    const target = targets[lane];
    assert.equal(doc.specSnapshotId, target.spec_snapshot_id);
    const links = [...doc.body.matchAll(/@ \/artifacts\/assets\/(\S+) /g)]
      .map(match => 'resources/' + match[1]);
    const assets = Object.keys(target.clauses).filter(k => snapshots[k]?.path.endsWith('.json'));
    assert.deepEqual(links.sort(), assets.map(k => snapshots[k].path).sort());
    const operation = lane.slice('aeonic-'.length);
    const schema = JSON.parse(contents(operation + '-schema-03'));
    assert.equal(schema.$id, 'urn:aeonic-operations:' + operation + '-contract:v1:snapshot-0.3');
  }
});
