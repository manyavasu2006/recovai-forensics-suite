import { useState, useRef } from 'react';
import { inspectFile, MAX_FILE_BYTES } from '../lib/evidence';
import { downloadJson } from '../lib/download';
import type { EvidenceManifest } from '../lib/evidence';

const panel = 'rounded-2xl border border-[#33414d] bg-[#151c27] p-5 sm:p-6';
const btn = 'rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';
const secondary = btn + ' border border-[#455565] text-[#dfe2ee] hover:bg-[#262f3c]';

export function LocalEvidenceView({ onDemo }: { onDemo: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [expected, setExpected] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ manifest: EvidenceManifest; preview: string[] } | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const picker = useRef<HTMLInputElement>(null);

  function selectFile(next: File | null) {
    setFile(next); setResult(null); setError(''); setCopied(false);
    if (next && next.size > MAX_FILE_BYTES) setError('Choose a file of 32 MiB or less.');
  }
  async function calculate() {
    if (!file || busy) return;
    setBusy(true); setError(''); setResult(null); setCopied(false);
    try { setResult(await inspectFile(file, expected)); }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to inspect file.'); }
    finally { setBusy(false); }
  }
  const m = result?.manifest;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[#4cd7f6] uppercase tracking-[0.18em] text-xs font-semibold mb-3">Local evidence workspace</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Inspect evidence files</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#bcc9cd]">Calculate a real SHA-256 fingerprint, inspect leading bytes, and compare an independently acquired digest. File contents remain in this browser.</p>
        </div>
        <button className={secondary} onClick={onDemo}>Explore sample case <span aria-hidden="true">↗</span></button>
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className={panel} aria-labelledby="source-title">
          <h2 id="source-title" className="text-lg font-semibold mb-2">Evidence source</h2>
          <p className="text-sm text-[#aab9c6] mb-5">Choose one authorized file. Maximum 32 MiB; original file is not modified.</p>
          <div className="rounded-xl border border-dashed border-[#547084] bg-[#0d1721] p-5 text-center"
            onDragOver={e => e.preventDefault()}
            onDrop={e => { e.preventDefault(); if (!busy) selectFile(e.dataTransfer.files[0] || null); }}>
            <span aria-hidden="true" className="material-symbols-outlined text-4xl text-[#4cd7f6]">upload_file</span>
            <p className="mt-3 font-medium break-all">{file ? file.name : 'Drop a file here'}</p>
            <p className="text-xs text-[#aab9c6] mt-1">{file ? file.size.toLocaleString() + ' bytes' : 'or select one from your device'}</p>
            <input type="file" ref={picker} className="sr-only" aria-label="Choose evidence file" disabled={busy} onChange={e => selectFile(e.target.files?.[0] || null)} />
            <button className={secondary + ' mt-4'} onClick={() => picker.current?.click()} disabled={busy}>Choose file</button>
          </div>
          <label htmlFor="expected-digest" className="block text-sm font-medium mt-5 mb-2">Expected SHA-256 <span className="text-[#aab9c6] font-normal">(optional)</span></label>
          <input id="expected-digest" value={expected} disabled={busy} onChange={e => { setExpected(e.target.value); setResult(null); setError(''); }} autoComplete="off" spellCheck={false} placeholder="64 hexadecimal characters" className="w-full rounded-lg bg-[#0b111b] border border-[#455565] p-3 text-sm font-mono" />
          {error && <p role="alert" className="mt-3 text-sm text-[#ffb4ab]">{error}</p>}
          <div className="flex gap-3 flex-wrap mt-5">
            <button disabled={!file || busy || file.size > MAX_FILE_BYTES} onClick={calculate} className={btn + ' bg-[#4cd7f6] text-[#003640] hover:bg-[#acedff]'}>{busy ? 'Calculating…' : 'Inspect file'}</button>
            <button disabled={busy} className={secondary} onClick={() => { selectFile(null); setExpected(''); if (picker.current) picker.current.value = ''; }}>Clear</button>
          </div>
        </section>
        <section className={panel} aria-labelledby="results-title" aria-live="polite">
          <h2 id="results-title" className="text-lg font-semibold mb-2">Analysis result</h2>
          {!m ? <div className="py-14 text-center text-[#aab9c6]"><p className="text-sm">{busy ? 'Processing file locally…' : 'Select a file and run inspection to see results.'}</p></div> : <>
            <div className="flex items-center gap-2 mt-4 text-sm font-semibold" style={{color:m.verification === 'mismatch' ? '#ffb4ab' : m.verification === 'match' ? '#4edea3' : '#4cd7f6'}}>{m.verification === 'match' ? 'Digest matches expected value' : m.verification === 'mismatch' ? 'Digest does not match' : 'Digest computed · not independently verified'}</div>
            <dl className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-[#0d1721] rounded-lg p-3"><dt className="text-xs text-[#aab9c6]">File signature</dt><dd className="font-semibold mt-1">{m.signature}</dd></div>
              <div className="bg-[#0d1721] rounded-lg p-3"><dt className="text-xs text-[#aab9c6]">Byte entropy</dt><dd className="font-semibold mt-1">{m.entropyBitsPerByte.toFixed(4)} <span className="text-xs font-normal">bits/byte</span></dd></div>
            </dl>
            <div className="mt-4"><p className="text-xs text-[#aab9c6] mb-2">SHA-256</p><code className="block break-all rounded-lg bg-[#0b111b] border border-[#33414d] p-3 text-xs text-[#4cd7f6] select-all">{m.sha256}</code></div>
            <div className="flex gap-3 flex-wrap mt-4">
              <button className={secondary} onClick={async () => { try { await navigator.clipboard.writeText(m.sha256); setCopied(true); } catch { setError('Clipboard unavailable. Select and copy the displayed digest.'); } }}>{copied ? 'Copied' : 'Copy digest'}</button>
              <button className={btn + ' bg-[#4cd7f6] text-[#003640] hover:bg-[#acedff]'} onClick={() => downloadJson('recovai-evidence-manifest.json', m)}>Download manifest</button>
            </div>
          </>}
        </section>
      </div>
      {result && <section className={panel}><h2 className="text-lg font-semibold">Hex preview</h2><p className="text-sm text-[#aab9c6] mt-1 mb-4">First 128 bytes, or fewer for smaller files. Manifest excludes raw file contents.</p><pre className="overflow-auto rounded-xl bg-[#0b111b] border border-[#33414d] p-4 font-mono text-xs leading-6 text-[#a8d9e8]">{result.preview.join('\n') || 'Empty file'}</pre></section>}
      <p className="text-xs leading-relaxed text-[#aab9c6]">Signature detection is heuristic, not full format validation. Entropy does not establish encryption or corruption. A hash comparison does not establish chain of custody; this is a portfolio prototype, not a certified forensic product.</p>
    </div>
  );
}
