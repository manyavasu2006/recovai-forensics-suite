import { useEffect, useRef, useState } from 'react';
import { compareCase, duplicateGroups, inspectCase, MAX_CASE_BYTES, MAX_CASE_FILES, MAX_REFERENCE_BYTES, parseReference, validateFiles, type CaseManifest, type ReferenceEntry } from '../lib/case';
import { entropyProfile, extractStrings, hexAt, HEX_PAGE_BYTES, STRING_SCAN_BYTES } from '../lib/byteAnalysis';
import { downloadJson } from '../lib/download';

const panel = 'rounded-2xl border border-[#33414d] bg-[#151c27] p-4 sm:p-6';
const button = 'rounded-lg border border-[#455565] px-3 py-2 text-sm font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#293744]';
const primary = 'rounded-lg bg-[#4cd7f6] text-[#003640] px-4 py-2 text-sm font-semibold cursor-pointer hover:bg-[#acedff] disabled:opacity-40 disabled:cursor-not-allowed';
const field = 'rounded-lg border border-[#455565] bg-[#0b111b] px-3 py-2 text-sm w-full';
const muted = 'text-sm text-[#aab9c6]';
const formatSize = (n: number) => n >= 1024*1024 ? (n/(1024*1024)).toFixed(2)+' MiB' : n.toLocaleString()+' B';

function ByteExplorer({ file }: { file: File }) {
  const [page, setPage] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const [profile, setProfile] = useState<ReturnType<typeof entropyProfile>>([]);
  const [strings, setStrings] = useState<ReturnType<typeof extractStrings> | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [stringsBusy, setStringsBusy] = useState(false);
  const [offsetInput, setOffsetInput] = useState('0');
  const maxPage = Math.max(0, Math.ceil(file.size / HEX_PAGE_BYTES) - 1);
  useEffect(() => {
    let valid = true;
    const offset = page * HEX_PAGE_BYTES;
    file.slice(offset, offset + HEX_PAGE_BYTES).arrayBuffer().then(buffer => {
      if(valid) setLines(hexAt(new Uint8Array(buffer), offset));
    }).catch(() => { if(valid) setError('Could not read the requested bytes.'); });
    return () => { valid = false; };
  }, [file, page]);
  useEffect(() => {
    let valid = true;
    setBusy(true);
    file.arrayBuffer().then(buffer => {
      if (valid) setProfile(entropyProfile(new Uint8Array(buffer)));
    }).catch(() => { if (valid) setError('Could not calculate the entropy profile.'); })
    .finally(() => { if (valid) setBusy(false); });
    return () => { valid = false; };
  }, [file]);
  function goTo() {
    const trimmed = offsetInput.trim();
    const n = /^0x[0-9a-f]+$/i.test(trimmed) ? Number.parseInt(trimmed.slice(2),16) : /^\d+$/.test(trimmed) ? Number(trimmed) : NaN;
    if (!Number.isSafeInteger(n) || n < 0 || n >= Math.max(1,file.size)) { setError('Enter a valid decimal or hexadecimal offset within this file.'); return; }
    setError(''); setPage(Math.floor(n/HEX_PAGE_BYTES));
  }
  async function scan() {
    setStringsBusy(true); setError('');
    try { setStrings(extractStrings(new Uint8Array(await file.slice(0, STRING_SCAN_BYTES).arrayBuffer()))); }
    catch { setError('Could not scan strings.'); }
    finally { setStringsBusy(false); }
  }
  return <div className="space-y-5">
    <div className={panel}>
      <h3 className="font-semibold break-all">Byte explorer · {file.name}</h3>
      <p className={muted + ' my-2'}>Read-only 256-byte pages · jump to a decimal or hexadecimal offset.</p>
      <div className="flex flex-wrap gap-2 items-center mb-3">
        <button className={button} disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button>
        <span className="text-xs font-mono">Page {page+1} / {maxPage+1}</span>
        <button className={button} disabled={page>=maxPage} onClick={()=>setPage(p=>p+1)}>Next</button>
        <form className="flex gap-2 items-center" onSubmit={e=>{e.preventDefault();goTo();}}>
          <input aria-label="Byte offset" className={field+' max-w-28'} value={offsetInput} onChange={e=>setOffsetInput(e.target.value)} placeholder="0x100" />
          <button className={button} type="submit">Go</button>
        </form>
      </div>
      <pre className="overflow-auto rounded-lg bg-[#0b111b] p-4 text-xs font-mono leading-6 text-[#a8d9e8]">{lines.join('\n') || 'Empty file'}</pre>
      <h4 className="font-semibold mt-6">Entropy across file</h4>
      <p className={muted+' mt-1'}>Up to 32 contiguous blocks, 0–8 bits per byte. High entropy is not evidence of encryption by itself.</p>
      {busy ? <p className={muted+' mt-3'}>Calculating profile…</p> : profile.length ? <>
        <div className="mt-4 flex h-28 gap-1 items-end border-b border-[#455565]" role="img" aria-label="Entropy by byte block; range zero to eight bits per byte">
          {profile.map(block=><div key={block.offset} className="flex-1 min-w-0 flex items-end h-full" title={`Offset ${block.offset.toLocaleString()}, ${block.entropy} bits/byte`}><div className="w-full rounded-t-sm bg-[#4cd7f6]" style={{height:`${Math.max(1,block.entropy/8*100)}%`}} /></div>)}
        </div>
        <details className="mt-3 text-xs text-[#aab9c6]"><summary className="cursor-pointer">Show exact block values</summary><div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">{profile.map(b=><div key={b.offset} className="bg-[#0b111b] rounded p-2">0x{b.offset.toString(16)} · {b.entropy}</div>)}</div></details>
      </> : <p className={muted+' mt-3'}>No bytes to analyze.</p>}
    </div>
    <div className={panel}>
      <h3 className="font-semibold">Printable ASCII strings</h3>
      <p className={muted+' my-2'}>Scan the first 1 MiB for strings of at least six printable bytes; display up to 100 results. Strings may contain sensitive data and are never included in exported manifests.</p>
      {strings===null ? <button className={button} disabled={stringsBusy} onClick={scan}>{stringsBusy?'Scanning…':'Scan strings locally'}</button> : <><p className={muted}>{strings.length} result(s){strings.length===100?' · display limit reached':''}</p><div className="max-h-72 overflow-auto mt-3 space-y-1 font-mono text-xs">{strings.map(s=><div className="flex gap-3 break-all bg-[#0b111b] p-2 rounded" key={s.offset}><span className="shrink-0 text-[#4cd7f6]">0x{s.offset.toString(16)}</span><span>{s.text}{s.truncated?'…':''}</span></div>)}</div><button className={button+' mt-3'} onClick={()=>setStrings(null)}>Hide strings</button></>}
      {error&&<p role="alert" className="mt-3 text-sm text-[#ffb4ab]">{error}</p>}
    </div>
  </div>;
}

export function CaseWorkspace() {
  const [files,setFiles]=useState<File[]>([]);
  const [label,setLabel]=useState('');
  const [manifest,setManifest]=useState<CaseManifest|null>(null);
  const [reference,setReference]=useState<ReferenceEntry[]|null>(null);
  const [referenceName,setReferenceName]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [referenceBusy,setReferenceBusy]=useState(false);
  const [progress,setProgress]=useState(0);
  const [selected,setSelected]=useState<number|null>(null);
  const controller=useRef<AbortController|null>(null);
  const filePicker=useRef<HTMLInputElement>(null);
  const refPicker=useRef<HTMLInputElement>(null);
  const total=files.reduce((sum,f)=>sum+f.size,0);
  const comparison=manifest&&reference?compareCase(manifest.evidence,reference):[];
  const duplicates=manifest?duplicateGroups(manifest.evidence):[];
  function changeFiles(next:File[]) {
    setError('');
    if(next.length) {try{validateFiles(next);}catch(e){setError((e as Error).message + ' Previous selection retained.');return;}}
    setManifest(null); setSelected(null); setProgress(0);
    setFiles(next);
  }
  async function run() {
    const abort=new AbortController();controller.current=abort;setBusy(true);setManifest(null);setSelected(null);setError('');setProgress(0);
    try {setManifest(await inspectCase(files,label,setProgress,abort.signal));}catch(e){setError(abort.signal.aborted?'Inspection cancelled. No partial manifest was retained.':(e as Error).message);}finally{setBusy(false);controller.current=null;}
  }
  async function importReference(file:File) {
    setReference(null);setReferenceName('');setError('');setReferenceBusy(true);
    try{if(file.size>MAX_REFERENCE_BYTES)throw new Error('Reference is larger than 1 MiB.');setReference(parseReference(await file.text()));setReferenceName(file.name);}catch(e){setError((e as Error).message);}
    finally{setReferenceBusy(false);if(refPicker.current)refPicker.current.value='';}
  }
  function clear() {
    changeFiles([]);setLabel('');setReference(null);setReferenceName('');if(filePicker.current)filePicker.current.value='';if(refPicker.current)refPicker.current.value='';
  }
  return <div className="mx-auto max-w-6xl p-4 sm:p-8 space-y-5">
    <div><h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Case workbench</h1><p className={muted+' mt-2'}>Inspect multiple files, compare an independent manifest, and export a metadata-only case inventory. All analysis remains in this browser.</p></div>
    <div className="grid xl:grid-cols-2 gap-5">
      <section className={panel}>
        <h2 className="font-semibold text-lg mb-4">Evidence inventory</h2>
        <label className="text-sm block mb-2" htmlFor="case-label">Case label (optional)</label>
        <input id="case-label" className={field} maxLength={100} value={label} disabled={busy} onChange={e=>{setLabel(e.target.value);setManifest(null);setSelected(null);}} placeholder="e.g. Incident 001" />
        <div className="mt-4 border border-dashed border-[#547084] bg-[#0d1721] p-5 rounded-xl text-center" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(!busy)changeFiles(Array.from(e.dataTransfer.files));}}>
          <span className="material-symbols-outlined text-3xl text-[#4cd7f6]" aria-hidden="true">folder_open</span>
          <p className="mt-2 font-semibold">Select or drop evidence files</p><p className={muted+' mt-1'}>Up to {MAX_CASE_FILES} files · 32 MiB each · {MAX_CASE_BYTES/1024/1024} MiB total</p>
          <input type="file" multiple className="sr-only" ref={filePicker} aria-label="Choose case files" disabled={busy} onChange={e=>{changeFiles(Array.from(e.target.files||[]));e.target.value='';}}/>
          <button className={button+' mt-3'} disabled={busy} onClick={()=>filePicker.current?.click()}>Choose files</button>
        </div>
        {files.length>0&&<><div className="mt-4 flex justify-between text-sm"><span>{files.length} files</span><span>{formatSize(total)}</span></div><ul className="mt-2 max-h-48 overflow-auto space-y-1">{files.map((file,i)=><li className="rounded bg-[#0b111b] p-2 flex gap-2 items-center" key={i}><span className="text-xs break-all flex-1">{file.name}</span><span className="text-xs">{formatSize(file.size)}</span><button className="text-xs text-[#ffb4ab] cursor-pointer" disabled={busy} aria-label={'Remove '+file.name} onClick={()=>changeFiles(files.filter((_,index)=>index!==i))}>Remove</button></li>)}</ul></>}
        <div className="flex flex-wrap gap-2 mt-4"><button className={primary} disabled={!files.length||busy} onClick={run}>{busy?'Inspecting…':'Inspect case'}</button>{busy?<button className={button} onClick={()=>controller.current?.abort()}>Cancel</button>:<button className={button} disabled={referenceBusy} onClick={clear}>Clear case</button>}</div>
        {busy&&<div className="mt-4" role="status"><progress className="w-full accent-[#4cd7f6]" value={progress} max={files.length}/><p className={muted}>{progress} of {files.length} processed</p></div>}
      </section>
      <section className={panel}>
        <h2 className="font-semibold text-lg">Independent reference</h2>
        <p className={muted+' my-3'}>Import an earlier RecovAI local-file or local-case JSON manifest. Compare by exact file name and SHA-256; repeated names are marked ambiguous.</p>
        <input type="file" className="sr-only" ref={refPicker} aria-label="Import reference manifest" accept=".json,application/json" disabled={busy||referenceBusy} onChange={e=>{const f=e.target.files?.[0];if(f)void importReference(f);}}/>
        <button className={button} disabled={busy||referenceBusy} onClick={()=>refPicker.current?.click()}>{referenceBusy?'Reading…':'Import reference'}</button>
        {reference&&<div className="mt-4 rounded-lg bg-[#0b111b] p-3"><p className="font-medium break-all">{referenceName}</p><p className={muted}>{reference.length} entries loaded · reference is not authenticated</p><button className={button+' mt-2'} disabled={busy} onClick={()=>{setReference(null);setReferenceName('');}}>Remove reference</button></div>}
        {error&&<p className="mt-4 text-sm text-[#ffb4ab]" role="alert">{error}</p>}
        <p className="mt-5 text-xs leading-relaxed text-[#aab9c6]">Matching verifies equality to the supplied digest only. It does not prove provenance, acquisition integrity, or chain of custody.</p>
      </section>
    </div>
    {manifest&&<section className={panel}>
      <div className="flex flex-wrap gap-3 justify-between items-center"><div><h2 className="text-xl font-semibold">{manifest.label}</h2><p className={muted}>{manifest.evidence.length} inspected · {duplicates.length} identical-content group(s)</p></div><div className="flex flex-wrap gap-2"><button className={primary} onClick={()=>downloadJson('recovai-case-manifest.json',manifest)}>Export case manifest</button>{reference&&<button className={button} onClick={()=>downloadJson('recovai-integrity-comparison.json',{schemaVersion:1,mode:'local-comparison',comparedAt:new Date().toISOString(),caseLabel:manifest.label,results:comparison})}>Export comparison</button>}</div></div>
      <div className="overflow-x-auto mt-4"><table className="w-full text-left text-sm"><thead className="text-xs text-[#aab9c6]"><tr><th className="p-2">Name</th><th className="p-2">Signature</th><th className="p-2">Size</th><th className="p-2">Entropy</th><th className="p-2">SHA-256</th><th className="p-2">Details</th></tr></thead><tbody>{manifest.evidence.map((m,i)=><tr key={i} className="border-t border-[#33414d]"><td className="p-2 max-w-44 break-all">{m.name}</td><td className="p-2">{m.signature}</td><td className="p-2 whitespace-nowrap">{formatSize(m.sizeBytes)}</td><td className="p-2">{m.entropyBitsPerByte.toFixed(3)}</td><td className="p-2 max-w-48 break-all text-xs font-mono text-[#4cd7f6]">{m.sha256}</td><td className="p-2"><button className={button} onClick={()=>setSelected(selected===i?null:i)}>{selected===i?'Close':'Inspect'}</button></td></tr>)}</tbody></table></div>
      {duplicates.length>0&&<div className="mt-5"><h3 className="font-semibold">Identical-content groups</h3>{duplicates.map((group,i)=><p key={i} className={muted+' break-all mt-2'}>{group.map(m=>m.name).join(' · ')}</p>)}</div>}
      {reference&&<div className="mt-5"><h3 className="font-semibold mb-2">Reference comparison</h3><div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-3">{(['match','changed','added','missing','ambiguous'] as const).map(status=><div key={status} className="bg-[#0b111b] p-3 rounded-lg"><div className="capitalize text-xs text-[#aab9c6]">{status}</div><p className="text-xl font-semibold">{comparison.filter(r=>r.status===status).length}</p></div>)}</div><ul className="space-y-1">{comparison.map(row=><li key={row.name} className="flex justify-between gap-2 p-2 bg-[#0b111b] rounded text-sm"><span className="break-all">{row.name}</span><span className={row.status==='match'?'text-[#4edea3]':'text-[#ffcf85]'}>{row.status}</span></li>)}</ul></div>}
    </section>}
    {selected!==null && manifest && files[selected] && <ByteExplorer key={selected} file={files[selected]}/>}
    <p className="text-xs text-[#aab9c6]">Session-only workspace; refreshing clears the case. Exports contain file names and metadata, not raw bytes or extracted strings. Review them before sharing.</p>
  </div>;
}
