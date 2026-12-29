import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { readAeon, readAeonChecked } from '@altopelago/aeon-sdk';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const defs = name => JSON.parse(read('resources/aeonic-operations/v1/' + name + '-contract.schema.json')).$defs;

function section(file, anchor) {
  const { finalized } = readAeonChecked(read('sources/' + file + '.aeon'));
  const value = finalized.value ?? finalized;
  const parts = (value.document ?? value).body.split('[# ' + anchor + ']');
  assert.equal(parts.length, 2);
  return parts[1].split(/\n##+ /)[0];
}

function textBlocks(text) {
  return [...text.matchAll(/~~~\$ text\n([\s\S]*?)\n~~~\$/g)].map(m => m[1]);
}

function bytes(block) {
  assert.match(block, /^[\dA-F]{2}(?:\s+[\dA-F]{2})*$/);
  return Buffer.from(block.replace(/\s/g, ''), 'hex');
}

test('Telex 2 and Film 2 examples preserve kind independently of a declaration', () => {
  const [telex] = textBlocks(section('aes/v1/telex-aes-v1', 'format-two'));
  assert.deepEqual(telex.split('\n\n'), [
    'telex.aes=2\nprojection=aeon.document.v1',
    'header=$.intro\nkind=ProseLiteral\nvalue=Hello\\nworld',
    'path=$.message\nkind=StringLiteral\nvalue=hello',
  ]);
  const [film] = textBlocks(section('aes/v1/film-aes-v1', 'format-two'));
  const data = bytes(film);
  assert.deepEqual([...data.subarray(0, 9)], [0x4f, 0x5f, 0x5f, 0xff, 2, 0, data.length - 7, 0, 0x1a]);
  assert.deepEqual(data.subarray(9), Buffer.from('\x09$.message\x05hello'));
});

test('Note 2.0 performance and compact examples encode the same header-only prose document', () => {
  const note = section('note/v2/note-standard-v2', 'worked-documents');
  const files = textBlocks(note).map(bytes);
  const payload = Buffer.from([1, 1, 2, 1, 3, 1, 0x78, 30, 1, 0x41, 0]);
  assert.equal(files.length, 2);
  for (const [i, file] of files.entries()) {
    assert.deepEqual(file.subarray(0, 8), bytes('4E 4F 54 45 0D 0A 1A 89'));
    assert.deepEqual([...file.subarray(8, 16)], [2, 0, 0, 0, i + 1, 0, 0, 0]);
    assert.equal(file.readBigUInt64LE(16), BigInt(file.length));
    assert.deepEqual([...file.subarray(24, 32)], [1, 0, 0, 0, 1, 0, 1, 0]);
    assert.equal(file.readBigUInt64LE(32), 48n);
    assert.equal(file.readBigUInt64LE(40), BigInt(file.length - 48));
    if (i === 1) {
      assert.equal(file.readBigUInt64LE(48), BigInt(payload.length));
      assert.equal(file[56], payload.length - 1);
    }
    assert.deepEqual(file.subarray(i === 0 ? 48 : 57), payload);
  }
  assert.match(note, /01 01 02 00 00[^\n]+Reject/);
  assert.match(note, /01 01 02 01 03 01 78 1E 02 20 41 00[^\n]+Reject/);
});

test('working descriptor schemas agree on the Core prose fixed point', () => {
  const { establishedProse, scalarString } = defs('comparison');
  for (const name of ['comparison', 'string', 'list']) {
    const d = defs(name);
    assert.equal(d.prose.properties.category.const, 'prose');
    assert.deepEqual(d.establishedProse, establishedProse);
    assert.deepEqual(d.scalarString, scalarString);
    assert.equal(d.prose.properties.value.$ref, '#/$defs/establishedProse');
    assert.equal(d.string.properties.value.$ref, '#/$defs/scalarString');
    assert.equal(d.prose.additionalProperties, false);
  }
  // Exercise the actual schema patterns, including mixed horizontal prefixes.
  const [empty, nonempty] = establishedProse.anyOf;
  const scalar = new RegExp(scalarString.pattern, 'u');
  const forbidden = new RegExp(nonempty.not.pattern, 'u');
  const required = nonempty.allOf.map(x => new RegExp(x.pattern, 'u'));
  const accepts = s => scalar.test(s) && (s === empty.const ||
    (!forbidden.test(s) && required.every(pattern => pattern.test(s))));
  for (const s of ['', 'a\n\nb ', ' a\n\tb', '😀\n  b', '\u00a0', '\u2028']) assert.ok(accepts(s));
  for (const s of [' a', ' a\n b', '\ta\n\tb', 'a\n \nb', 'a\r\nb', '\na', 'a\n', '\ud800']) assert.ok(!accepts(s));
});

test('operation schemas admit prose as text input and retain distinct result contracts', () => {
  const comparison = defs('comparison');
  assert.ok(comparison.operand.oneOf.some(x => x.$ref === '#/$defs/prose'));
  const list = defs('list');
  assert.ok(list.value.properties.category.enum.includes('prose'));
  assert.ok(!list.value.properties.category.enum.includes('trimtick'));
  assert.equal(list.prose.properties.metadata.$ref, '#/$defs/metadata');
  const string = defs('string');
  assert.deepEqual(string.textOperand.oneOf.map(x => x.$ref), ['#/$defs/string', '#/$defs/prose']);
  for (const op of ['concat', 'trim', 'contains', 'length', 'charAt', 'slice']) {
    const args = string[op].properties.input.properties.operands;
    const positions = args.prefixItems ?? [args.items];
    assert.deepEqual(positions.map(x => x.$ref), positions.map((_, i) =>
      i === 0 || op === 'contains' ? '#/$defs/textOperand' : '#/$defs/index'));
  }
  assert.doesNotMatch(JSON.stringify(string.success), /textOperand|prose/);
  const example = section('aes/v1/aeonic-string-v1', 'text-operands');
  const [request, result] = [...example.matchAll(/~~~\$ json\n(.*?)\n~~~\$/gs)].map(x => JSON.parse(x[1]));
  const text = request.input.operands.map(x => x.value).join('');
  assert.deepEqual(result.value, { category: 'string', value: text });
  assert.equal(result.work, String(1 + [...text].length));
});

test('published GP examples agree with both registered resources', () => {
  const root = 'resources/contracts/v1/';
  const { contracts } = JSON.parse(read(root + 'registry.json'));
  for (const kind of ['profile', 'schema']) {
    const { version, path } = contracts.find(entry => entry.id === 'aeon.gp.' + kind + '.v1');
    const source = read(root + path).trim();
    assert.ok(source.includes(kind + '_version = "' + version + '"'));
    assert.ok(section('contracts/v1/contracts-v1', kind + '-contract-shape').includes(source));
    for (const family of ['StringLiteral', 'ProseLiteral']) assert.ok(source.includes('"' + family + '"'));
  }
});

test('POEM binding 2 carries ordered string metadata followed by body prose', () => {
  const [wire] = textBlocks(section('poem/v1/poem-wire-v1', 'binding-two-example'));
  assert.deepEqual(wire.split('\n\n'), [
    'telex.aes=2\nprofile=aes.complete.v1\nprojection=aeon.document.v1',
    'header=$.poem\nkind=ObjectNode',
    'header=$.poem.protocol\nkind=StringLiteral\nvalue=poem.v1',
    'header=$.poem.policy\nkind=StringLiteral\nvalue=poem.oneway.v1',
    'header=$.poem.role\nkind=StringLiteral\nvalue=initiation',
    'path=$.article\nkind=ProseLiteral\nvalue=Hello',
  ]);
});

test('AEOS alternatives place kind filters only inside their branches', () => {
  const example = section('aeos/v1/AEOS-spec-v1', 'text-alternatives');
  const { constraints } = JSON.parse(example.split('~~~$ json\n')[1].split('\n~~~$')[0]);
  assert.deepEqual(constraints, {
    required: true, min_length: 1,
    any_of: [{ kind: 'StringLiteral' }, { kind: 'ProseLiteral' }],
  });
});

test('live String and List links advertise the working revision in the contract and schema', () => {
  const readme = read('README.md');
  for (const name of ['string', 'list']) {
    const contract = 'sources/aes/v1/aeonic-' + name + '-v1.aeon';
    const schema = 'resources/aeonic-operations/v1/' + name + '-contract.schema.json';
    const id = JSON.parse(read(schema)).$id;
    const revision = id.match(/:working-next-(\d+\.\d+)$/)[1];
    const entry = readme.split('(docs/aeonic-' + name + '-snapshot-0.1.md)')[1].split('\n### ')[0];
    assert.ok(entry.includes('Working ' + revision + ' '), name + ' README working version ' + revision);
    assert.ok(entry.includes('](' + contract + ')') && entry.includes('](' + schema + ')'));
    const working = read(contract).match(/Unpublished working [^\n]*?(\d+\.\d+)\./);
    assert.equal(working?.[1], revision, name + ' contract revision');
  }
});

test('GP text rules preserve references alongside exactly one literal family', () => {
  // Read events directly to keep the schema's large numeric bounds out of host JSON.
  const { compile } = readAeon(read('resources/contracts/v1/schemas/aeon.gp.schema.v1.aeon'));
  assert.deepEqual(compile.errors, []);
  for (const [label, kind] of [['string', 'StringLiteral'], ['prose', 'ProseLiteral']]) {
    const prefix = '$.datatype_rules.' + label + '.';
    const fields = compile.events
      .filter(event => event.normalizedPath.startsWith(prefix))
      .map(({ normalizedPath, value }) => [normalizedPath.slice(prefix.length), value.type, value.value]);
    assert.deepEqual(fields, [
      ['any_of', 'ListNode', undefined],
      ...[kind, 'CloneReference', 'PointerReference'].flatMap(valueKind => [
        ['any_of.*', 'ObjectNode', undefined],
        ['any_of.*.kind', 'StringLiteral', valueKind],
      ]),
    ]);
  }
});

test('GP integer labels require exact integrality independently of number form', () => {
  const { compile } = readAeon(read('resources/contracts/v1/schemas/aeon.gp.schema.v1.aeon'));
  assert.deepEqual(compile.errors, []);
  for (const label of ['int', 'uint', 'int8', 'int16', 'int32', 'int64', 'uint8', 'uint16',
                       'uint32', 'uint64', 'float', 'float32', 'float64']) {
    const prefix = '$.datatype_rules.' + label + '.';
    const fields = Object.fromEntries(compile.events
      .filter(event => event.normalizedPath.startsWith(prefix))
      .map(({ normalizedPath, value }) => [normalizedPath.slice(prefix.length), value]));
    assert.equal(fields.kind.type, 'StringLiteral');
    assert.equal(fields.kind.value, 'NumberLiteral');
    assert.equal(Object.hasOwn(fields, 'number_form'), false);
    if (label.startsWith('float')) {
      assert.equal(Object.hasOwn(fields, 'integral'), false);
    } else {
      assert.equal(fields.integral.type, 'BooleanLiteral');
      assert.equal(fields.integral.value, true);
    }
  }
});

test('active temporal schema artifacts declare kind for each datatype rule', () => {
  const root = 'resources/contracts/v1/';
  const { contracts } = JSON.parse(read(root + 'registry.json'));
  for (const name of ['calendar-precision', 'leap-aware', 'tz-transition']) {
    const id = 'aeon.test.temporal.' + name + '.schema.v1';
    const entry = contracts.find(item => item.id === id && item.status === 'active');
    const source = read(root + entry.path);
    assert.equal(createHash('sha256').update(source).digest('hex'), entry.sha256);
    const { compile } = readAeonChecked(source);
    const fields = Object.fromEntries(compile.events.map(e => [e.normalizedPath, e.value.value]));
    assert.equal(fields['$.schema_id'], id);
    assert.equal(fields['$.schema_version'], entry.version);
    const expected = name === 'calendar-precision'
      ? { calendarDate: 'ObjectNode', calendarDateTime: 'ObjectNode' }
      : { datetime: 'DateTimeLiteral', wtc: 'WTCDateTimeLiteral' };
    for (const [label, kind] of Object.entries(expected)) {
      const prefix = '$.datatype_rules.' + label;
      assert.equal(fields[prefix + '.kind'], kind, id + ' ' + label);
      assert.equal(Object.hasOwn(fields, prefix + '.type'), false);
    }
  }
});
