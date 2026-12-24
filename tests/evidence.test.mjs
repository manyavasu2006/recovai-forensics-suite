import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectSignature, entropy, hexPreview, inspectFile, normalizeDigest, sha256, MAX_FILE_BYTES } from '../src/lib/evidence.ts';

test('matches SHA-256 known vectors', async () => {
  assert.equal(await sha256(new TextEncoder().encode('abc').buffer), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(await sha256(new ArrayBuffer(0)), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
});
test('identifies leading signatures without claiming format validation', () => {
  assert.equal(detectSignature(new TextEncoder().encode('%PDF-1.7')), 'PDF');
  assert.equal(detectSignature(Uint8Array.of(0x89,0x50)), 'Unknown signature');
  assert.equal(detectSignature(new Uint8Array()), 'Empty file');
});
test('entropy supports empty, repeated and uniform bytes', () => {
  assert.equal(entropy(new Uint8Array()), 0);
  assert.equal(entropy(new Uint8Array(128)), 0);
  assert.equal(entropy(Uint8Array.from({ length: 256 }, (_, i) => i)), 8);
});
test('hex preview caps its output and escapes nonprintable bytes', () => {
  assert.match(hexPreview(Uint8Array.of(0x41,0x00))[0], /41 00.*\|A\.\|/);
  assert.equal(hexPreview(new Uint8Array(200)).length, 8);
});
test('digest normalization rejects malformed input', () => {
  assert.equal(normalizeDigest('  ' + 'A'.repeat(64) + ' '), 'a'.repeat(64));
  assert.throws(() => normalizeDigest('abcd'), /64-character/);
});
test('local file comparison distinguishes match, mismatch and no comparison', async () => {
  const file = new File(['abc'], 'test.txt', { type: 'text/plain' });
  const known = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
  assert.equal((await inspectFile(file, known)).manifest.verification, 'match');
  assert.equal((await inspectFile(file, '0'.repeat(64))).manifest.verification, 'mismatch');
  assert.equal((await inspectFile(file)).manifest.verification, 'not-compared');
  await assert.rejects(inspectFile({size: MAX_FILE_BYTES + 1}), /inspection limit/);
});
test('recognizes additional file signatures and differentiates RIFF containers', () => {
  const encode = str => new TextEncoder().encode(str);
  assert.equal(detectSignature(encode('GIF89a')), 'GIF');
  assert.equal(detectSignature(Uint8Array.of(0x1f,0x8b,8)), 'GZIP');
  assert.equal(detectSignature(encode('RIFF0000WEBP')), 'WebP');
  assert.equal(detectSignature(encode('RIFF0000WAVE')), 'WAV');
  assert.equal(detectSignature(encode('RIFF')), 'Unknown signature');
  assert.equal(detectSignature(encode('MZ')), 'MZ executable signature');
});
