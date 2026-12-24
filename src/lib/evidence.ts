/** Browser-only evidence helpers. No network, disk writes, or model inference. */
export const MAX_FILE_BYTES = 32 * 1024 * 1024;

export interface EvidenceManifest {
  schemaVersion: 1;
  mode: 'local-file';
  name: string;
  sizeBytes: number;
  mimeType: string;
  lastModified: string;
  analyzedAt: string;
  sha256: string;
  signature: string;
  entropyBitsPerByte: number;
  expectedSha256: string | null;
  verification: 'not-compared' | 'match' | 'mismatch';
}

export function normalizeDigest(value: string): string {
  const digest = value.trim().toLowerCase();
  if (digest && !/^[a-f0-9]{64}$/.test(digest)) throw new Error('Enter a 64-character hexadecimal SHA-256 digest.');
  return digest;
}

export async function sha256(bytes: ArrayBuffer): Promise<string> {
  if (!globalThis.crypto?.subtle) throw new Error('SHA-256 requires a secure browser context (HTTPS or localhost).');
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

export function detectSignature(bytes: Uint8Array): string {
  const starts = (...prefix: number[]) => prefix.every((b, i) => bytes[i] === b);
  if (starts(0x25,0x50,0x44,0x46,0x2d)) return 'PDF';
  if (starts(0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a)) return 'PNG';
  if (starts(0xff,0xd8,0xff)) return 'JPEG';
  if (starts(0x50,0x4b,0x03,0x04) || starts(0x50,0x4b,0x05,0x06) || starts(0x50,0x4b,0x07,0x08)) return 'ZIP container';
  if (starts(0x53,0x51,0x4c,0x69,0x74,0x65,0x20,0x66,0x6f,0x72,0x6d,0x61,0x74,0x20,0x33,0x00)) return 'SQLite 3';
  if (starts(0x7f,0x45,0x4c,0x46)) return 'ELF';
  if (starts(0x47,0x49,0x46,0x38,0x37,0x61) || starts(0x47,0x49,0x46,0x38,0x39,0x61)) return 'GIF';
  if (starts(0x1f,0x8b,0x08)) return 'GZIP';
  if (starts(0x37,0x7a,0xbc,0xaf,0x27,0x1c)) return '7-Zip';
  if (starts(0x52,0x61,0x72,0x21,0x1a,0x07,0x00) || starts(0x52,0x61,0x72,0x21,0x1a,0x07,0x01,0x00)) return 'RAR';
  if (starts(0x4d,0x5a)) return 'MZ executable signature';
  if (starts(0x52,0x49,0x46,0x46) && bytes.length >= 12) {
    const form = String.fromCharCode(...bytes.subarray(8,12));
    if (form === 'WEBP') return 'WebP';
    if (form === 'WAVE') return 'WAV';
    if (form === 'AVI ') return 'AVI';
    return 'RIFF container';
  }

  if (!bytes.length) return 'Empty file';
  return 'Unknown signature';
}

export function entropy(bytes: Uint8Array): number {
  if (!bytes.length) return 0;
  const counts = new Uint32Array(256);
  for (const byte of bytes) counts[byte]++;
  let result = 0;
  for (const count of counts) if (count) {
    const probability = count / bytes.length;
    result -= probability * Math.log2(probability);
  }
  return result;
}

export function hexPreview(bytes: Uint8Array, limit = 128): string[] {
  const preview = bytes.slice(0, limit);
  const lines: string[] = [];
  for (let offset = 0; offset < preview.length; offset += 16) {
    const row = Array.from(preview.slice(offset, offset + 16));
    const hex = row.map(b => b.toString(16).padStart(2, '0')).join(' ').padEnd(47, ' ');
    const ascii = row.map(b => b >= 32 && b <= 126 ? String.fromCharCode(b) : '.').join('');
    lines.push(offset.toString(16).padStart(8, '0') + '  ' + hex + '  |' + ascii + '|');
  }
  return lines;
}

export async function inspectFile(file: File, expected = ''): Promise<{ manifest: EvidenceManifest; preview: string[] }> {
  if (file.size > MAX_FILE_BYTES) throw new Error('File exceeds the 32 MiB browser inspection limit.');
  const expectedDigest = normalizeDigest(expected);
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const digest = await sha256(buffer);
  return {
    manifest: {
      schemaVersion: 1, mode: 'local-file', name: file.name, sizeBytes: file.size,
      mimeType: file.type || 'application/octet-stream',
      lastModified: new Date(file.lastModified).toISOString(), analyzedAt: new Date().toISOString(),
      sha256: digest, signature: detectSignature(bytes), entropyBitsPerByte: Number(entropy(bytes).toFixed(4)),
      expectedSha256: expectedDigest || null,
      verification: !expectedDigest ? 'not-compared' : expectedDigest === digest ? 'match' : 'mismatch'
    },
    preview: hexPreview(bytes)
  };
}
