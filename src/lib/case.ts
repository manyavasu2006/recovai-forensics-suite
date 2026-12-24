import { inspectFile, MAX_FILE_BYTES, type EvidenceManifest } from './evidence.ts';

export const MAX_CASE_FILES = 16;
export const MAX_CASE_BYTES = 128 * 1024 * 1024;
export const MAX_REFERENCE_BYTES = 1024 * 1024;

export interface CaseManifest {
  schemaVersion: 1;
  mode: 'local-case';
  label: string;
  createdAt: string;
  evidence: EvidenceManifest[];
}
export type ReferenceEntry = Pick<EvidenceManifest, 'name' | 'sizeBytes' | 'sha256'>;
export type ComparisonStatus = 'match' | 'changed' | 'added' | 'missing' | 'ambiguous';
export interface ComparisonRow { name: string; status: ComparisonStatus; current?: ReferenceEntry; reference?: ReferenceEntry }

export function validateFiles(files: readonly Pick<File, 'size'>[]): void {
  if (!files.length || files.length > MAX_CASE_FILES) throw new Error('Select between 1 and 16 files.');
  if (files.some(f => !Number.isSafeInteger(f.size) || f.size < 0 || f.size > MAX_FILE_BYTES)) throw new Error('Every file must be 32 MiB or less.');
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_CASE_BYTES) throw new Error('Combined size must be 128 MiB or less.');
}

export async function inspectCase(files: readonly File[], label: string, onProgress = (_completed: number) => {}, signal?: AbortSignal): Promise<CaseManifest> {
  validateFiles(files);
  const evidence: EvidenceManifest[] = [];
  for (const file of files) {
    signal?.throwIfAborted();
    const { manifest } = await inspectFile(file);
    signal?.throwIfAborted();
    evidence.push(manifest);
    onProgress(evidence.length);
  }
  return { schemaVersion: 1, mode: 'local-case', label: label.trim().slice(0, 100) || 'Untitled case', createdAt: new Date().toISOString(), evidence };
}

export function duplicateGroups<T extends ReferenceEntry>(entries: readonly T[]): T[][] {
  const groups = new Map<string, T[]>();
  entries.forEach(entry => { const key = entry.sha256 + ':' + entry.sizeBytes; groups.set(key, [...(groups.get(key) || []), entry]); });
  return [...groups.values()].filter(group => group.length > 1);
}

/** Accept only bounded, versioned exports; ignore untrusted labels and extraneous fields. */
export function parseReference(raw: string): ReferenceEntry[] {
  if (new TextEncoder().encode(raw).length > MAX_REFERENCE_BYTES) throw new Error('Reference exceeds the 1 MiB limit.');
  let value: unknown;
  try { value = JSON.parse(raw); } catch { throw new Error('Reference must be valid JSON.'); }
  if (!value || typeof value !== 'object') throw new Error('Unsupported manifest.');
  const doc = value as Record<string, unknown>;
  if (doc.schemaVersion !== 1 || !['local-case', 'local-file'].includes(String(doc.mode))) throw new Error('Choose a supported RecovAI local manifest, not a sample report.');
  const rows = doc.mode === 'local-file' ? [doc] : doc.evidence;
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > MAX_CASE_FILES) throw new Error('Reference must contain 1–16 evidence entries.');
  return rows.map(item => {
    if (!item || typeof item !== 'object' || typeof item.name !== 'string' || !item.name || item.name.length > 1024 || !Number.isSafeInteger(item.sizeBytes) || item.sizeBytes < 0 || item.sizeBytes > MAX_FILE_BYTES || typeof item.sha256 !== 'string' || !/^[a-fA-F0-9]{64}$/.test(item.sha256)) throw new Error('Reference contains invalid file metadata or SHA-256.');
    return { name: item.name, sizeBytes: item.sizeBytes, sha256: item.sha256.toLowerCase() };
  });
}

/** Compare exact, case-sensitive names. Repeated names are ambiguous rather than guessed. */
export function compareCase(current: readonly ReferenceEntry[], reference: readonly ReferenceEntry[]): ComparisonRow[] {
  const names = new Set([...current, ...reference].map(item => item.name));
  return [...names].map(name => {
    const a = current.filter(item => item.name === name);
    const b = reference.filter(item => item.name === name);
    if (a.length > 1 || b.length > 1) return { name, status: 'ambiguous' };
    if (!a.length) return { name, status: 'missing', reference: b[0] };
    if (!b.length) return { name, status: 'added', current: a[0] };
    return { name, status: a[0].sha256 === b[0].sha256 && a[0].sizeBytes === b[0].sizeBytes ? 'match' : 'changed', current: a[0], reference: b[0] };
  });
}
