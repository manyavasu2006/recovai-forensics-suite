import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspectCase, validateFiles, compareCase, duplicateGroups, parseReference, MAX_CASE_BYTES } from '../src/lib/case.ts';
import { entropyProfile, hexAt, extractStrings, MAX_STRINGS } from '../src/lib/byteAnalysis.ts';

const entry = (name, sha256 = 'a'.repeat(64), sizeBytes = 2) => ({ name, sha256, sizeBytes });

test('case rejects empty, excessive count, oversize file and aggregate size', () => {
  assert.throws(() => validateFiles([]), /between/);
  assert.throws(() => validateFiles(Array(17).fill({size:1})), /between/);
  assert.throws(() => validateFiles([{size: 33*1024*1024}]), /32 MiB/);
  assert.throws(() => validateFiles(Array(5).fill({size:MAX_CASE_BYTES/4})), /Combined/);
});
test('batch inspection emits progress and detects equal-content files', async () => {
  const counts = [];
  const result = await inspectCase([new File(['ab'],'a.txt'), new File(['ab'],'b.txt')], ' Case A ', n => counts.push(n));
  assert.equal(result.label, 'Case A');
  assert.deepEqual(counts, [1,2]);
  assert.equal(duplicateGroups(result.evidence).length, 1);
  assert.deepEqual(parseReference(JSON.stringify(result)).map(e=>e.name), ['a.txt','b.txt']);
});
test('cancel prevents processing remaining files', async () => {
  const controller = new AbortController();
  await assert.rejects(inspectCase([new File(['a'],'a'),new File(['b'],'b')],'case', () => controller.abort(), controller.signal), {name:'AbortError'});
});
test('reference rejects fictional and malformed manifests', () => {
  assert.throws(() => parseReference('oops'), /valid JSON/);
  assert.throws(() => parseReference(JSON.stringify({schemaVersion:1,mode:'SIMULATED'})), /supported/);
  assert.throws(() => parseReference(JSON.stringify({schemaVersion:1,mode:'local-file',...entry('x','bad')})), /invalid/);
  assert.throws(() => parseReference(JSON.stringify({schemaVersion:1,mode:'local-case',evidence:[]})), /1–16/);
});
test('reference comparison distinguishes changed, added, missing and ambiguous names', () => {
  const current = [entry('same'),entry('changed','b'.repeat(64)),entry('new'),entry('duplicate'),entry('duplicate')];
  const previous = [entry('same'),entry('changed'),entry('old'),entry('duplicate')];
  assert.deepEqual(Object.fromEntries(compareCase(current,previous).map(row=>[row.name,row.status])), {same:'match',changed:'changed',new:'added',duplicate:'ambiguous',old:'missing'});
});
test('entropy profile covers all bytes including final partial block', () => {
  const profile = entropyProfile(Uint8Array.from([0,0,0,0,1,2,3,4,5]), 3);
  assert.equal(profile.reduce((sum,b)=>sum+b.length,0),9);
  assert.equal(profile[0].entropy,0);
  assert.equal(profile[2].offset,6);
  assert.deepEqual(entropyProfile(new Uint8Array()),[]);
});
test('hex inspector uses actual offsets and bounded output', () => {
  assert.match(hexAt(Uint8Array.of(65,0),256)[0], /^00000100.*41 00.*\|A\.\|/);
  assert.equal(hexAt(new Uint8Array(999),0).length,16);
  assert.throws(() => hexAt(new Uint8Array(),-1), /Invalid/);
});
test('ASCII strings preserve offsets and cap length/count', () => {
  const encoded = new TextEncoder().encode('\0hello world\0short\0'+'A'.repeat(200));
  const strings = extractStrings(encoded);
  assert.equal(strings[0].offset,1);
  assert.equal(strings[0].text,'hello world');
  assert.equal(strings[1].text.length,160);
  assert.equal(strings[1].truncated,true);
  assert.equal(extractStrings(new TextEncoder().encode(('abcdef\0').repeat(200))).length,MAX_STRINGS);
});
