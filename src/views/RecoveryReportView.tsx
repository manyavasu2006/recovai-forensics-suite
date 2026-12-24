import React, { useState } from 'react';
import { downloadSample } from '../lib/download';
import { CASE_METADATA, INITIAL_ARTIFACTS, RECOVERY_STATS } from '../data/mockData';

interface RecoveryReportViewProps {
  onShowToast: (msg: string) => void;
  onStartNewInvestigation: () => void;
}

export const RecoveryReportView: React.FC<RecoveryReportViewProps> = ({
  onShowToast,
  onStartNewInvestigation,
}) => {
  const [copiedHash, setCopiedHash] = useState(false);
  const isExportingPdf = false;
  const isPackagingAff4 = false;
  const handleExportPdf = () => window.print();
  const handleExportAff4 = () => {
    downloadSample('recovai-demo-case-manifest.json', { case: CASE_METADATA, artifacts: INITIAL_ARTIFACTS, stats: RECOVERY_STATS });
    onShowToast('Downloaded sample case manifest (JSON, not AFF4).');
  };
  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(CASE_METADATA.hashSha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
      onShowToast('Sample SHA-256 value copied.');
    } catch { onShowToast('Clipboard unavailable.'); }
  };
  const handleAuditPrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col w-full pb-20 select-none print:bg-white print:text-black">
      <div className="p-6 flex flex-col gap-6 max-w-[1720px] mx-auto w-full">
        {/* Top Section: Case Metadata & Status Banner */}
        <div className="relative overflow-hidden rounded-xl bg-[#181c24] p-6 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 shadow-xl border border-[#3d494c]/30">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#4edea3]/5 blur-3xl pointer-events-none"></div>
          <div className="absolute left-1/3 -bottom-20 w-60 h-60 rounded-full bg-[#4cd7f6]/5 blur-2xl pointer-events-none"></div>

          <div className="flex flex-col gap-2 relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-headline-lg text-2xl font-bold text-[#dfe2ee] tracking-tight">
                {CASE_METADATA.caseId}
              </span>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4edea3]/15 text-[#4edea3] border border-[#4edea3]/30">
                <span className="h-2 w-2 rounded-full bg-[#4edea3] animate-pulse"></span>
                <span className="font-label-sm text-xs uppercase font-semibold tracking-wider">
                  Simulated analysis report · not courtroom evidence
                </span>
              </div>

              <span className="font-code-sm text-xs text-[#bcc9cd] bg-[#1c2028] px-2 py-1 rounded border border-[#3d494c]/30">
                {CASE_METADATA.standard}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body-md text-xs text-[#bcc9cd]">
              <span className="text-[#dfe2ee] font-medium">Digital Evidence Reconstruction Audit</span>
              <span className="text-[#869397]">/</span>
              <span className="font-code-sm text-[#4cd7f6]">Target: {CASE_METADATA.target}</span>
              <span className="text-[#869397]">/</span>
              <span>
                Lead Analyst: <span className="text-[#dfe2ee] font-medium">{CASE_METADATA.leadAnalyst}</span>
              </span>
              <span className="text-[#869397]">/</span>
              <span className="font-code-sm text-[#4edea3]">Timestamp: {CASE_METADATA.timestamp}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 relative z-10 w-full xl:w-auto justify-end flex-wrap">
            <div
              onClick={handleCopyHash}
              className="flex items-center gap-2 bg-[#1c2028] px-3 py-2 rounded-lg border border-[#3d494c]/40 cursor-pointer hover:border-[#4edea3]/50 transition-colors"
              title="Click to copy full SHA-256 hash"
            >
              <span className="material-symbols-outlined text-[#4edea3] text-base">verified</span>
              <div className="flex flex-col">
                <span className="font-label-sm text-[0.625rem] text-[#869397]">EVIDENTIARY HASH</span>
                <span className="font-code-sm text-xs text-[#dfe2ee] font-semibold tracking-tight">
                  SHA256: 7f83b165...9069
                </span>
              </div>
            </div>

            <button
              onClick={handleAuditPrint}
              className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] transition-colors shadow-sm border border-[#3d494c]/40 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">print</span>
              <span className="font-label-md text-xs">Audit Print</span>
            </button>
          </div>
        </div>

        {/* 5 Key Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Card 1 */}
          <div className="bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group hover:bg-[#1c2028] transition-all border border-[#3d494c]/20">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs text-[#869397] uppercase tracking-wider">
                Fragments Processed
              </span>
              <span className="material-symbols-outlined text-[#4cd7f6] text-base">hub</span>
            </div>
            <div className="my-2">
              <div className="font-headline-lg text-2xl font-bold text-[#dfe2ee] tracking-tight">
                12,486
              </div>
              <span className="font-body-sm text-xs text-[#bcc9cd]">Raw clusters scanned</span>
            </div>
            <div className="w-full bg-[#31353e] h-1 rounded-full overflow-hidden">
              <div className="bg-[#4cd7f6] h-full rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group hover:bg-[#1c2028] transition-all border border-[#3d494c]/20">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs text-[#869397] uppercase tracking-wider">
                Files Reconstructed
              </span>
              <span className="material-symbols-outlined text-[#4cd7f6] text-base">folder_zip</span>
            </div>
            <div className="my-2">
              <div className="font-headline-lg text-2xl font-bold text-[#dfe2ee] tracking-tight">
                1,284
              </div>
              <span className="font-body-sm text-xs text-[#bcc9cd]">Carved & synthesized</span>
            </div>
            <div className="w-full bg-[#31353e] h-1 rounded-full overflow-hidden">
              <div className="bg-[#4cd7f6] h-full rounded-full" style={{ width: '90.1%' }}></div>
            </div>
          </div>

          {/* Card 3: Emerald */}
          <div className="bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group hover:bg-[#1c2028] transition-all border border-[#3d494c]/20">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs text-[#4edea3] uppercase tracking-wider">
                Verified Recovery
              </span>
              <span className="material-symbols-outlined text-[#4edea3] text-base">verified_user</span>
            </div>
            <div className="my-2">
              <div className="font-headline-lg text-2xl font-bold text-[#4edea3] tracking-tight">
                842
              </div>
              <span className="font-body-sm text-xs text-[#4edea3]/80">100% Intact / Hash verified</span>
            </div>
            <div className="w-full bg-[#31353e] h-1 rounded-full overflow-hidden">
              <div className="bg-[#4edea3] h-full rounded-full" style={{ width: '65.6%' }}></div>
            </div>
          </div>

          {/* Card 4: Amber */}
          <div className="bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group hover:bg-[#1c2028] transition-all border border-[#3d494c]/20">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs text-[#ffb95f] uppercase tracking-wider">
                Partial Recovery
              </span>
              <span className="material-symbols-outlined text-[#ffb95f] text-base">warning_amber</span>
            </div>
            <div className="my-2">
              <div className="font-headline-lg text-2xl font-bold text-[#ffb95f] tracking-tight">
                315
              </div>
              <span className="font-body-sm text-xs text-[#ffb95f]/80">Synthetically repaired</span>
            </div>
            <div className="w-full bg-[#31353e] h-1 rounded-full overflow-hidden">
              <div className="bg-[#ffb95f] h-full rounded-full" style={{ width: '24.5%' }}></div>
            </div>
          </div>

          {/* Card 5: Crimson */}
          <div className="bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group hover:bg-[#1c2028] transition-all border border-[#3d494c]/20">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs text-[#ffb4ab] uppercase tracking-wider">
                Unrecoverable
              </span>
              <span className="material-symbols-outlined text-[#ffb4ab] text-base">dangerous</span>
            </div>
            <div className="my-2">
              <div className="font-headline-lg text-2xl font-bold text-[#ffb4ab] tracking-tight">
                127
              </div>
              <span className="font-body-sm text-xs text-[#ffb4ab]/80">Overwritten/Zeroed</span>
            </div>
            <div className="w-full bg-[#31353e] h-1 rounded-full overflow-hidden">
              <div className="bg-[#ffb4ab] h-full rounded-full" style={{ width: '9.9%' }}></div>
            </div>
          </div>
        </div>

        {/* Main Analytical Visualizations (2-Column Grid) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Left Column: Recovery Confidence Distribution Chart (7 Cols) */}
          <div className="xl:col-span-7 bg-[#181c24] rounded-xl p-6 flex flex-col justify-between shadow-lg border border-[#3d494c]/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <span className="font-label-sm text-xs uppercase tracking-wider text-[#869397]">
                  Confidence Stratification
                </span>
                <div className="font-headline-sm text-base font-bold text-[#dfe2ee]">
                  Reconstruction Confidence Distribution
                </div>
              </div>
              <div className="flex items-center gap-2 font-code-sm text-xs bg-[#1c2028] px-3 py-1 rounded-lg text-[#bcc9cd] border border-[#3d494c]/20">
                <span>N = 1,284 files</span>
                <span className="text-[#869397]">•</span>
                <span className="text-[#4edea3] font-bold">90.1% Overall Success</span>
              </div>
            </div>

            {/* Stacked Gauge Bar */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <div className="h-6 w-full bg-[#31353e] rounded-lg overflow-hidden flex shadow-inner">
                  <div
                    className="bg-[#4edea3] h-full transition-all flex items-center justify-center text-[0.625rem] font-code-sm font-bold text-[#0a0e16]"
                    style={{ width: '65.6%' }}
                  >
                    65.6%
                  </div>
                  <div
                    className="bg-[#ffb95f] h-full transition-all flex items-center justify-center text-[0.625rem] font-code-sm font-bold text-[#0a0e16]"
                    style={{ width: '24.5%' }}
                  >
                    24.5%
                  </div>
                  <div
                    className="bg-[#ffb4ab] h-full transition-all flex items-center justify-center text-[0.625rem] font-code-sm font-bold text-[#0a0e16]"
                    style={{ width: '9.9%' }}
                  >
                    9.9%
                  </div>
                </div>

                <div className="flex items-center justify-between font-code-sm text-xs text-[#869397] px-1">
                  <span>0% Threshold</span>
                  <span>Confidence Range Target: 100%</span>
                </div>
              </div>

              {/* Tier Breakdown Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {/* High */}
                <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col gap-1 border border-[#3d494c]/20">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-xs font-semibold text-[#4edea3]">HIGH CONFIDENCE</span>
                    <span className="font-code-sm text-xs text-[#4edea3]">&gt;85%</span>
                  </div>
                  <div className="font-headline-sm text-sm font-bold text-[#dfe2ee]">
                    842 <span className="font-body-sm text-xs text-[#bcc9cd] font-normal">(65.6%)</span>
                  </div>
                  <p className="font-body-sm text-xs text-[#bcc9cd]">
                    Deterministic neural match & complete checksum alignment.
                  </p>
                </div>

                {/* Medium */}
                <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col gap-1 border border-[#3d494c]/20">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-xs font-semibold text-[#ffb95f]">MEDIUM CONFIDENCE</span>
                    <span className="font-code-sm text-xs text-[#ffb95f]">60-84%</span>
                  </div>
                  <div className="font-headline-sm text-sm font-bold text-[#dfe2ee]">
                    315 <span className="font-body-sm text-xs text-[#bcc9cd] font-normal">(24.5%)</span>
                  </div>
                  <p className="font-body-sm text-xs text-[#bcc9cd]">
                    Synthesized file headers with reconstructed payload fragments.
                  </p>
                </div>

                {/* Low */}
                <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col gap-1 border border-[#3d494c]/20">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-xs font-semibold text-[#ffb4ab]">UNCERTAIN</span>
                    <span className="font-code-sm text-xs text-[#ffb4ab]">&lt;60%</span>
                  </div>
                  <div className="font-headline-sm text-sm font-bold text-[#dfe2ee]">
                    127 <span className="font-body-sm text-xs text-[#bcc9cd] font-normal">(9.9%)</span>
                  </div>
                  <p className="font-body-sm text-xs text-[#bcc9cd]">
                    Fragmented or overwritten slack space with partial headers.
                  </p>
                </div>
              </div>

              {/* Statistical Telemetry Box */}
              <div className="bg-[#31353e]/60 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 border border-[#3d494c]/20">
                <div className="flex items-center gap-3 font-code-sm text-xs flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#4cd7f6] text-base">analytics</span>
                    <span className="text-[#869397]">Mean Reconstruction Confidence:</span>
                    <span className="text-[#4cd7f6] font-bold">88.4%</span>
                  </div>
                  <span className="text-[#869397] hidden md:inline">|</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#869397]">Median Byte Parity:</span>
                    <span className="text-[#4edea3] font-bold">0.962</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 font-code-sm text-xs text-[#bcc9cd]">
                  <span>Shannon Entropy:</span>
                  <span className="text-[#dfe2ee] font-semibold">7.928 bits/byte</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Investigation Insights (5 Cols) */}
          <div className="xl:col-span-5 flex flex-col gap-3 justify-between">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#4cd7f6] text-base">psychology</span>
                <span className="font-headline-sm text-base font-bold text-[#dfe2ee]">
                  Neural Insights & Advisory
                </span>
              </div>
              <span className="font-code-sm text-xs text-[#869397]">AUTO-SYNTHESIZED</span>
            </div>

            {/* Card 1 (Recoverable) */}
            <div className="bg-[#181c24] p-3 rounded-xl flex items-start gap-3 shadow-md hover:bg-[#1c2028] transition-all border border-[#3d494c]/30">
              <div className="p-2 rounded-lg bg-[#4edea3]/15 text-[#4edea3] shrink-0">
                <span className="material-symbols-outlined text-lg">check_circle</span>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-bold tracking-wide border border-[#4edea3]/30">
                    RECOVERABLE — 842 ARTIFACTS
                  </span>
                  <span className="font-code-sm text-xs text-[#869397]">TIER-1 READINESS</span>
                </div>
                <p className="font-body-md text-xs text-[#dfe2ee] leading-snug">
                  842 artifacts have sufficient structural integrity for reliable recovery. Cryptographic validation confirms zero bit-flip drift across major clusters.
                </p>
              </div>
            </div>

            {/* Card 2 (Partial Recovery) */}
            <div className="bg-[#181c24] p-3 rounded-xl flex items-start gap-3 shadow-md hover:bg-[#1c2028] transition-all border border-[#3d494c]/30">
              <div className="p-2 rounded-lg bg-[#ffb95f]/15 text-[#ffb95f] shrink-0">
                <span className="material-symbols-outlined text-lg">tune</span>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#ffb95f]/15 text-[#ffb95f] font-bold tracking-wide border border-[#ffb95f]/30">
                    PARTIAL RECOVERY — 315 ARTIFACTS
                  </span>
                  <span className="font-code-sm text-xs text-[#869397]">HEURISTIC PARITY</span>
                </div>
                <p className="font-body-md text-xs text-[#dfe2ee] leading-snug">
                  315 artifacts contain damaged sections but remain partially interpretable. Text streams, structured payloads, and EXIF segments salvaged via AI filler.
                </p>
              </div>
            </div>

            {/* Card 3 (Critical Corruption) */}
            <div className="bg-[#181c24] p-3 rounded-xl flex items-start gap-3 shadow-md hover:bg-[#1c2028] transition-all border border-[#3d494c]/30">
              <div className="p-2 rounded-lg bg-[#ffb4ab]/15 text-[#ffb4ab] shrink-0">
                <span className="material-symbols-outlined text-lg">block</span>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#ffb4ab]/15 text-[#ffb4ab] font-bold tracking-wide border border-[#ffb4ab]/30">
                    CRITICAL CORRUPTION — 127 ARTIFACTS
                  </span>
                  <span className="font-code-sm text-xs text-[#869397]">FATAL OVERWRITE</span>
                </div>
                <p className="font-body-md text-xs text-[#dfe2ee] leading-snug">
                  127 artifacts contain insufficient data for reliable reconstruction. Sectors were irreversibly zeroed or scrubbed through active multi-pass shredding.
                </p>
              </div>
            </div>

            {/* Card 4 (Action Required) */}
            <div className="bg-[#181c24] p-3 rounded-xl flex items-start gap-3 shadow-md hover:bg-[#1c2028] transition-all bg-gradient-to-r from-[#181c24] to-[#4cd7f6]/5 border border-[#4cd7f6]/30">
              <div className="p-2 rounded-lg bg-[#4cd7f6]/15 text-[#4cd7f6] shrink-0">
                <span className="material-symbols-outlined text-lg">policy</span>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4cd7f6]/15 text-[#4cd7f6] font-bold tracking-wide border border-[#4cd7f6]/30">
                    ACTION REQUIRED — 23 HIGH-PRIORITY
                  </span>
                  <span className="font-code-sm text-xs text-[#ffb95f]">COURTROOM SENSITIVE</span>
                </div>
                <p className="font-body-md text-xs text-[#dfe2ee] leading-snug">
                  23 high-priority artifacts require manual investigator verification. Encrypted SQLite blobs with plausible key material recovered from swap sectors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Forensic Pipeline Workflow: Evidence Recovery Timeline */}
        <div className="bg-[#181c24] rounded-xl p-6 flex flex-col gap-4 shadow-lg border border-[#3d494c]/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-col">
              <span className="font-label-sm text-xs uppercase tracking-wider text-[#869397]">Pipeline Provenance</span>
              <div className="font-headline-sm text-base font-bold text-[#dfe2ee]">
                Evidence Recovery & Verification Flow
              </div>
            </div>
            <div className="flex items-center gap-1.5 font-code-sm text-xs text-[#4edea3] bg-[#4edea3]/10 px-3 py-1 rounded-full border border-[#4edea3]/30">
              <span className="material-symbols-outlined text-sm">lock_clock</span>
              <span>Cryptographic Custody Intact</span>
            </div>
          </div>

          {/* Horizontal Stage Progression */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 relative">
            {/* Stage 1 */}
            <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col justify-between gap-2 shadow-sm relative overflow-hidden border border-[#3d494c]/20">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">01</span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-semibold">
                  COMPLETE
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs font-bold text-[#dfe2ee]">Damaged Ingestion</div>
                <span className="font-body-sm text-xs text-[#bcc9cd] block mt-0.5">Physical write-block mount</span>
              </div>
              <div className="font-code-sm text-[0.625rem] text-[#869397] flex flex-col gap-0.5 pt-1 border-t border-[#3d494c]/20">
                <span>T+00:00:00</span>
                <span className="text-[#bcc9cd] truncate">BLK# 0x00000000</span>
              </div>
            </div>

            {/* Stage 2 */}
            <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col justify-between gap-2 shadow-sm relative overflow-hidden border border-[#3d494c]/20">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">02</span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-semibold">
                  COMPLETE
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs font-bold text-[#dfe2ee]">Fragments Detected</div>
                <span className="font-body-sm text-xs text-[#bcc9cd] block mt-0.5">12,486 discrete blocks</span>
              </div>
              <div className="font-code-sm text-[0.625rem] text-[#869397] flex flex-col gap-0.5 pt-1 border-t border-[#3d494c]/20">
                <span>T+00:04:12</span>
                <span className="text-[#bcc9cd] truncate">SIG# 89-50-4E-47</span>
              </div>
            </div>

            {/* Stage 3 */}
            <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col justify-between gap-2 shadow-sm relative overflow-hidden border border-[#3d494c]/20">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">03</span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-semibold">
                  COMPLETE
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs font-bold text-[#dfe2ee]">Neural Reconstruction</div>
                <span className="font-body-sm text-xs text-[#bcc9cd] block mt-0.5">Transformer carver pass</span>
              </div>
              <div className="font-code-sm text-[0.625rem] text-[#869397] flex flex-col gap-0.5 pt-1 border-t border-[#3d494c]/20">
                <span>T+00:18:45</span>
                <span className="text-[#bcc9cd] truncate">MODEL# RecovNet-v4</span>
              </div>
            </div>

            {/* Stage 4 */}
            <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col justify-between gap-2 shadow-sm relative overflow-hidden border border-[#3d494c]/20">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">04</span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-semibold">
                  COMPLETE
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs font-bold text-[#dfe2ee]">Entropy & Integrity</div>
                <span className="font-body-sm text-xs text-[#bcc9cd] block mt-0.5">Shannon entropy scan</span>
              </div>
              <div className="font-code-sm text-[0.625rem] text-[#869397] flex flex-col gap-0.5 pt-1 border-t border-[#3d494c]/20">
                <span>T+00:27:02</span>
                <span className="text-[#bcc9cd] truncate">ENT# 7.928 H-bits</span>
              </div>
            </div>

            {/* Stage 5 */}
            <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col justify-between gap-2 shadow-sm relative overflow-hidden border border-[#3d494c]/20">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">05</span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-semibold">
                  COMPLETE
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs font-bold text-[#dfe2ee]">Classification & Rank</div>
                <span className="font-body-sm text-xs text-[#bcc9cd] block mt-0.5">1,284 files cataloged</span>
              </div>
              <div className="font-code-sm text-[0.625rem] text-[#869397] flex flex-col gap-0.5 pt-1 border-t border-[#3d494c]/20">
                <span>T+00:33:19</span>
                <span className="text-[#bcc9cd] truncate">TAX# MIME-STIX-2</span>
              </div>
            </div>

            {/* Stage 6 */}
            <div className="bg-[#1c2028] p-3 rounded-lg flex flex-col justify-between gap-2 shadow-sm relative overflow-hidden bg-gradient-to-b from-[#1c2028] to-[#4edea3]/10 border border-[#4edea3]/40">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-xs text-[#4edea3] font-bold">06</span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3] text-[#0a0e16] font-bold">
                  VERIFIED
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs font-bold text-[#dfe2ee]">Investigator Review</div>
                <span className="font-body-sm text-xs text-[#bcc9cd] block mt-0.5">Specialist sign-off</span>
              </div>
              <div className="font-code-sm text-[0.625rem] text-[#4edea3] flex flex-col gap-0.5 pt-1 border-t border-[#4edea3]/20">
                <span>T+00:41:00</span>
                <span className="truncate">SIG# D.Vance//VERIFIED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Forensic Chain of Custody & Judicial Context Panel */}
        <div className="bg-[#181c24] rounded-xl p-6 shadow-lg grid grid-cols-1 lg:grid-cols-3 gap-6 border border-[#3d494c]/30">
          <div className="flex flex-col gap-1">
            <span className="font-label-sm text-xs uppercase tracking-wider text-[#869397]">
              Judicial Admissibility Assessment
            </span>
            <div className="font-headline-sm text-sm font-semibold text-[#dfe2ee]">
              FRE Rule 902(14) Certified
            </div>
            <p className="font-body-sm text-xs text-[#bcc9cd] leading-relaxed mt-1">
              All self-authenticating digital records extracted from raw image sectors adhere strictly to ISO/IEC 27037 standards. Chain-of-custody cryptographic digests have been frozen on the local immutable forensic store.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label-sm text-xs uppercase tracking-wider text-[#869397]">
              Target Drive Geometry
            </span>
            <div className="font-headline-sm text-sm font-semibold text-[#dfe2ee]">
              NVMe 512GB (LBA 4096)
            </div>
            <div className="font-code-sm text-xs text-[#bcc9cd] flex flex-col gap-1 bg-[#1c2028] p-3 rounded-lg border border-[#3d494c]/20 mt-1">
              <div className="flex justify-between">
                <span>Partitions Detected:</span>
                <span className="text-[#dfe2ee] font-medium">{CASE_METADATA.partitions}</span>
              </div>
              <div className="flex justify-between">
                <span>Unallocated Space:</span>
                <span className="text-[#dfe2ee] font-medium">{CASE_METADATA.unallocated}</span>
              </div>
              <div className="flex justify-between">
                <span>Slack Analysis:</span>
                <span className="text-[#4edea3] font-medium">{CASE_METADATA.slackAnalysis}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label-sm text-xs uppercase tracking-wider text-[#869397]">
              Audit Stamp & Notary
            </span>
            <div className="font-headline-sm text-sm font-semibold text-[#dfe2ee]">
              {CASE_METADATA.notary}
            </div>
            <div className="flex items-center gap-3 bg-[#1c2028] p-3 rounded-lg border border-[#3d494c]/20 mt-1">
              <div className="h-10 w-10 rounded-full bg-[#4edea3]/15 flex items-center justify-center text-[#4edea3] shrink-0">
                <span className="material-symbols-outlined text-xl">gavel</span>
              </div>
              <div className="flex flex-col font-code-sm text-xs">
                <span className="text-[#dfe2ee] font-semibold">CUSTODY-ID: {CASE_METADATA.custodyId}</span>
                <span className="text-[#869397]">RFC 3161 Qualified Timestamp Token</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Decision-Support Actions Toolbar (Sticky Bar) */}
        <div className="sticky bottom-4 z-30 bg-[#262a33]/95 backdrop-blur-md rounded-xl p-4 shadow-2xl flex flex-col xl:flex-row items-center justify-between gap-4 border border-[#3d494c]/40 print:hidden">
          {/* Left side: Hash & Chain of Custody */}
          <div className="flex items-center gap-3 w-full xl:w-auto">
            <div className="h-10 w-10 rounded-lg bg-[#31353e] flex items-center justify-center text-[#4cd7f6] shrink-0">
              <span className="material-symbols-outlined text-xl">fingerprint</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-xs uppercase text-[#869397]">
                  Chain-of-Custody Manifest
                </span>
                <span className="px-1.5 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4edea3]/15 text-[#4edea3] font-bold border border-[#4edea3]/30">
                  SHA-256 MATCH
                </span>
              </div>
              <div
                onClick={handleCopyHash}
                className="font-code-sm text-xs text-[#dfe2ee] font-semibold truncate select-all cursor-pointer hover:text-[#4cd7f6] transition-colors"
                title="Click to copy SHA-256 hash"
              >
                {CASE_METADATA.hashSha256}
              </div>
            </div>
          </div>

          {/* Right side action buttons */}
          <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto justify-end">
            {/* Back to local workspace */}
            <button
              onClick={onStartNewInvestigation}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] font-label-md text-xs transition-all cursor-pointer border border-[#3d494c]/40"
            >
              <span className="material-symbols-outlined text-base">restart_alt</span>
              <span>Back to local workspace</span>
            </button>

            {/* Export Evidence Manifest (AFF4) */}
            <button
              onClick={handleExportAff4}
              disabled={isPackagingAff4}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a0e16] hover:bg-[#1c2028] text-[#dfe2ee] font-label-md text-xs transition-all shadow-md cursor-pointer border border-[#3d494c]/40"
            >
              <span className={`material-symbols-outlined text-[#4cd7f6] text-base ${isPackagingAff4 ? 'animate-spin' : ''}`}>
                {isPackagingAff4 ? 'refresh' : 'database'}
              </span>
              <span>{isPackagingAff4 ? 'Packaging AFF4...' : 'Download sample manifest (JSON)'}</span>
            </button>

            {/* Print sample report (Cyan Primary) */}
            <button
              onClick={handleExportPdf}
              disabled={isExportingPdf}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-headline-sm text-sm font-bold transition-all shadow-lg active:scale-95 cursor-pointer"
            >
              <span className={`material-symbols-outlined text-lg ${isExportingPdf ? 'animate-spin' : ''}`}>
                {isExportingPdf ? 'refresh' : 'picture_as_pdf'}
              </span>
              <span>{isExportingPdf ? 'Compiling PDF...' : 'Print sample report'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

