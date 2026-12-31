import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {readAeonChecked} from '@altopelago/aeon-sdk';
import {parseAnd} from 'and-core';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const verified = ({path, sha256}) => {
  const bytes = read(path);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256, path);
  return bytes;
};
const status = JSON.parse(read('resources/conformance/v1/status.json'));
const book = JSON.parse(verified(status.manifest));
const base = JSON.parse(verified(book.inherits));

test('unpublished scope authority selects every successor once', () => {
  assert.equal(status.lifecycle, 'proposal');
  assert.equal(status.stability, 'frozen');
  assert.equal(status.publish, false);
  assert.deepEqual(book.contracts.map(r => r.path), ['contract', 'scopes'].map(
    name => 'resources/conformance/v1/' + name + '.aeon'));
  const {finalized} = readAeonChecked(verified(book.contracts[1]).toString());
  const value = finalized.value ?? finalized;
  const doc = value.document ?? value;
  assert.equal(doc.publish, false);
  assert.equal(doc.normativity, 'normative');
  const parsed = parseAnd(doc.body, {version:'v2', allowV2:true});
  assert.ok(parsed.ok, parsed.errorCode);
  const anchors = [...doc.body.matchAll(/\[# ([^\]]+)\]/g)].map(match => match[1]);
  assert.deepEqual(anchors, ['selection', ...Object.keys(base.targets)]);
  assert.deepEqual(Object.keys(book.targets), Object.keys(base.targets));
});

test('explicit pairs, scope dependencies and independent claims', () => {
  const ids = new Set();
  const claims = new Set();
  for (const [lane, target] of Object.entries(book.targets)) {
    assert.equal(target.selection_clause, lane);
    assert.equal(target.inherits, base.targets[lane].spec_snapshot_id);
    for (const key of ['spec_snapshot_id', 'proposed_cts_snapshot_id']) {
      assert.notEqual(target[key], base.targets[lane][key]);
      assert.ok(target[key] && !ids.has(target[key]));
      ids.add(target[key]);
    }
    const seen = new Set();
    for (const [scope, spec] of Object.entries(target.scopes)) {
      assert.ok(['scope', 'support', 'evidence'].includes(spec.role));
      assert.ok(spec.requires.every(dep => seen.has(dep) && target.scopes[dep].role === 'scope'));
      if (spec.role === 'scope') {
        const name = spec.capability + '/' + scope;
        assert.ok(spec.capability && !claims.has(name));
        claims.add(name);
      }
      seen.add(scope);
    }
    assert.ok(seen.size);
  }
  for (const name of ['StringOperations','ListOperations','SANSA.Query','SANSA.Instruction','SANSA.Mutate'])
    assert.ok(claims.has(name + '/complete'));
  assert.deepEqual(book.targets.core.dependencies, ['aes', 'limits']);
  assert.equal(book.targets.limits.scopes.compile.role, 'support');
  assert.equal(book.targets.query.scopes.transform.role, 'evidence');
  assert.deepEqual(book.targets.note.scopes['storage.combined'].requires, ['storage.reader','storage.writer']);
  assert.equal(ids.size, 46);
});
