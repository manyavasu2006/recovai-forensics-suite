import { entropy } from './evidence.ts';

export const HEX_PAGE_BYTES = 256;
export const STRING_SCAN_BYTES = 1024 * 1024;
export const MAX_STRINGS = 100;

export function entropyProfile(bytes: Uint8Array, partitions = 32): { offset: number; length: number; entropy: number }[] {
  if (!Number.isInteger(partitions) || partitions < 1 || partitions > 128) throw new Error('Choose 1–128 partitions.');
  if (!bytes.length) return [];
  const size = Math.ceil(bytes.length / partitions);
  const blocks = [];
  for (let offset = 0; offset < bytes.length; offset += size) {
    const slice = bytes.subarray(offset, Math.min(offset + size, bytes.length));
    blocks.push({ offset, length: slice.length, entropy: Number(entropy(slice).toFixed(4)) });
  }
  return blocks;
}

export function hexAt(bytes: Uint8Array, startOffset: number): string[] {
  if (!Number.isSafeInteger(startOffset) || startOffset < 0) throw new Error('Invalid byte offset.');
  const lines: string[] = [];
  for (let offset = 0; offset < Math.min(bytes.length, HEX_PAGE_BYTES); offset += 16) {
    const row = Array.from(bytes.subarray(offset, Math.min(offset + 16, HEX_PAGE_BYTES)));
    const hex = row.map(b => b.toString(16).padStart(2, '0')).join(' ').padEnd(47, ' ');
    const ascii = row.map(b => b >= 32 && b <= 126 ? String.fromCharCode(b) : '.').join('');
    lines.push((startOffset + offset).toString(16).padStart(8, '0') + '  ' + hex + '  |' + ascii + '|');
  }
  return lines;
}

/** Bounded ASCII-only preview. Never execute extracted text or interpret it as HTML. */
export function extractStrings(bytes: Uint8Array): { offset: number; length: number; text: string; truncated: boolean }[] {
  const limit = Math.min(bytes.length, STRING_SCAN_BYTES);
  const results = [];
  let i = 0;
  while (i < limit && results.length < MAX_STRINGS) {
    if (bytes[i] < 32 || bytes[i] > 126) { i++; continue; }
    const start = i;
    while (i < limit && bytes[i] >= 32 && bytes[i] <= 126) i++;
    if (i - start >= 6) {
      const length = i - start;
      const text = String.fromCharCode(...bytes.subarray(start, start + Math.min(length, 160)));
      results.push({ offset: start, length, text, truncated: length > 160 || (i === limit && bytes.length >= STRING_SCAN_BYTES) });
    }
  }
  return results;
}
