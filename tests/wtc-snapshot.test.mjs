import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const pins = {
  "resources/aeonic-operations/v1/snapshots/0.1/aeonic-temporal-wtc-v1.aeon": "00e1962cc7ef78d75917ef56db717186637c68a40c7dd5b88ca141b4daced26b",
  "resources/aeonic-operations/v1/snapshots/0.1/wtc-contract.schema.json": "db89bcbf805385bc847e486692ee39f86e92640a67783861c97f463caf6141ea",
  "resources/aeonic-operations/v1/snapshots/0.1/wtc-resource-defaults.json": "bbf959aefca9d18d39b8e2979412efa9be208147e005f3e4440ae38e1fdab964"
};
test('WTC snapshot 0.1 retains its isolated owning bytes',()=>{
 for(const [path,expected] of Object.entries(pins))assert.equal(createHash('sha256').update(readFileSync(new URL('../'+path,import.meta.url))).digest('hex'),expected,path);
 const source=readFileSync(new URL('../resources/aeonic-operations/v1/snapshots/0.1/aeonic-temporal-wtc-v1.aeon',import.meta.url),'utf8');
 assert.match(source,/publish:boolean = false/);assert.match(source,/specSnapshotId:string = "aeonic-temporal-wtc-specs-v1-snapshot-0.1"/);
 const schema=JSON.parse(readFileSync(new URL('../resources/aeonic-operations/v1/snapshots/0.1/wtc-contract.schema.json',import.meta.url),'utf8'));
 assert.equal(schema.$id,'urn:aeonic-operations:temporal:wtc:contract:v1:snapshot-0.1');
});
