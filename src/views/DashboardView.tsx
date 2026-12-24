import React, { useState, useMemo } from 'react';
import { Artifact } from '../types';
import { downloadSample } from '../lib/download';
import { INITIAL_ARTIFACTS } from '../data/mockData';

interface DashboardViewProps {
  onInspectArtifact: (artifact: Artifact) => void;
  onNavigateToReconstruction: () => void;
  onShowToast: (msg: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onInspectArtifact,
  onNavigateToReconstruction,
  onShowToast,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Critical' | 'Reconstructed' | 'Partial'>('All');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const isExporting = false;

  // Filtered artifacts
  const filteredArtifacts = useMemo(() => {
    return INITIAL_ARTIFACTS.filter((art) => {
      const matchesSearch =
        art.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.offset.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.category.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      if (filterType === 'Critical') return art.priority === 'CRITICAL';
      if (filterType === 'Reconstructed') return art.status === 'Reconstructed';
      if (filterType === 'Partial') return art.status === 'Partial' || art.status === 'Damaged';
      return true;
    });
  }, [searchTerm, filterType]);

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      onShowToast('AI Sector Reassembly complete: +42 damaged cluster linkages mapped successfully.');
    }, 1200);
  };

  const handleQuickExport = () => {
    downloadSample('recovai-demo-summary.json', filteredArtifacts);
    onShowToast('Downloaded filtered sample artifact summary (JSON).');
  };

  return (
    <div className="flex flex-col w-full pb-12">
      {/* Investigation Header Command Bar */}
      <div className="relative bg-[#181c24] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm border-b border-[#3d494c]/20">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-headline-lg text-2xl text-[#dfe2ee] tracking-tight font-bold">
              Investigation Overview & Case Telemetry
            </h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[#4edea3] bg-[#262a33] font-code-sm text-xs font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4edea3]"></span> RUNNING
            </span>
          </div>
          <p className="font-body-md text-xs text-[#bcc9cd] flex items-center gap-2 flex-wrap">
            <span className="font-code-sm text-[#4cd7f6]">case_0427_disk.raw</span>
            <span className="text-[#3d494c]">•</span>
            <span>Real-time forensic pipeline triage</span>
            <span className="text-[#3d494c]">•</span>
            <span className="font-code-sm text-[#ffb95f]">12,486 total clusters extracted</span>
          </p>
        </div>

        {/* Main Actions */}
        <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
          <button
            onClick={handleQuickExport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] font-label-md text-xs transition-colors shadow-sm cursor-pointer border border-[#3d494c]/40"
          >
            <span className={`material-symbols-outlined text-base text-[#bcc9cd] ${isExporting ? 'animate-pulse' : ''}`}>
              {isExporting ? 'downloading' : 'file_download'}
            </span>
            <span>{isExporting ? 'Generating...' : 'Quick Export Summary'}</span>
          </button>

          <button
            onClick={handleStartAnalysis}
            disabled={isAnalyzing}
            className="relative group flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-semibold transition-all shadow-md overflow-hidden cursor-pointer"
          >
            <span className={`material-symbols-outlined text-base ${isAnalyzing ? 'animate-spin' : ''}`}>
              {isAnalyzing ? 'refresh' : 'auto_awesome'}
            </span>
            <span className="tracking-wide uppercase">
              {isAnalyzing ? 'Synthesizing...' : 'Start AI Analysis'}
            </span>
          </button>
        </div>
      </div>

      {/* Primary Workspace Content */}
      <div className="p-6 flex flex-col gap-6 max-w-[1720px] mx-auto w-full">
        {/* Top 5 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Metric 1 */}
          <div className="bg-[#181c24] rounded-xl p-3.5 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:bg-[#1c2028] transition-colors border border-[#3d494c]/20">
            <div className="flex items-center justify-between pb-1">
              <span className="font-label-sm text-[0.6875rem] text-[#bcc9cd] uppercase tracking-wider">
                Evidence Sources
              </span>
              <span className="material-symbols-outlined text-base text-[#4cd7f6]">inventory_2</span>
            </div>
            <div className="my-1 flex items-baseline gap-2">
              <span className="font-headline-lg text-2xl font-bold text-[#dfe2ee]">04</span>
              <span className="font-code-sm text-xs text-[#4edea3] font-semibold">+1 WAL</span>
            </div>
            <div className="font-body-sm text-[0.6875rem] text-[#bcc9cd]/80 truncate">
              2 Raw Dumps, 1 Memory, 1 WAL
            </div>
          </div>

          {/* Metric 2 */}
          <div className="bg-[#181c24] rounded-xl p-3.5 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:bg-[#1c2028] transition-colors border border-[#3d494c]/20">
            <div className="flex items-center justify-between pb-1">
              <span className="font-label-sm text-[0.6875rem] text-[#bcc9cd] uppercase tracking-wider">
                Fragments Analyzed
              </span>
              <span className="material-symbols-outlined text-base text-[#4cd7f6]">scatter_plot</span>
            </div>
            <div className="my-1 flex items-baseline gap-2">
              <span className="font-headline-lg text-2xl font-bold text-[#dfe2ee]">12,486</span>
              <span className="font-code-sm text-xs text-[#4cd7f6] font-semibold">Sector Grid</span>
            </div>
            <div className="font-body-sm text-[0.6875rem] text-[#bcc9cd]/80 truncate">
              +1,420 unallocated clusters
            </div>
          </div>

          {/* Metric 3 */}
          <div className="bg-[#181c24] rounded-xl p-3.5 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:bg-[#1c2028] transition-colors border border-[#3d494c]/20">
            <div className="flex items-center justify-between pb-1">
              <span className="font-label-sm text-[0.6875rem] text-[#bcc9cd] uppercase tracking-wider">
                Recoverable Files
              </span>
              <span className="material-symbols-outlined text-base text-[#4edea3]">verified</span>
            </div>
            <div className="my-1 flex items-baseline gap-2">
              <span className="font-headline-lg text-2xl font-bold text-[#4edea3]">1,284</span>
              <span className="font-code-sm text-xs text-[#4edea3]/80 font-semibold">92.4%</span>
            </div>
            <div className="font-body-sm text-[0.6875rem] text-[#bcc9cd]/80 truncate">
              842 verified intact, 315 partial
            </div>
          </div>

          {/* Metric 4 */}
          <div className="bg-[#181c24] rounded-xl p-3.5 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:bg-[#1c2028] transition-colors border border-[#3d494c]/20">
            <div className="flex items-center justify-between pb-1">
              <span className="font-label-sm text-[0.6875rem] text-[#bcc9cd] uppercase tracking-wider">
                High-Value Artifacts
              </span>
              <span className="material-symbols-outlined text-base text-[#ffb95f]">key</span>
            </div>
            <div className="my-1 flex items-baseline gap-2">
              <span className="font-headline-lg text-2xl font-bold text-[#ffb95f]">146</span>
              <span className="font-code-sm text-xs text-[#ffb95f]/80 font-semibold">PRIORITY-1</span>
            </div>
            <div className="font-body-sm text-[0.6875rem] text-[#bcc9cd]/80 truncate">
              Financials, SAM Registry, DBs
            </div>
          </div>

          {/* Metric 5 */}
          <div className="bg-[#181c24] rounded-xl p-3.5 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:bg-[#1c2028] transition-colors border border-[#3d494c]/20">
            <div className="flex items-center justify-between pb-1">
              <span className="font-label-sm text-[0.6875rem] text-[#bcc9cd] uppercase tracking-wider">
                Corrupted Fragments
              </span>
              <span className="material-symbols-outlined text-base text-[#ffb4ab]">dangerous</span>
            </div>
            <div className="my-1 flex items-baseline gap-2">
              <span className="font-headline-lg text-2xl font-bold text-[#ffb4ab]">327</span>
              <span className="font-code-sm text-xs text-[#ffb4ab]/80 font-semibold">BAD_SEC</span>
            </div>
            <div className="font-body-sm text-[0.6875rem] text-[#ffb4ab]/90 truncate">
              Unrecoverable or zeroed blocks
            </div>
          </div>
        </div>

        {/* Secondary Visual Dashboard Grid (3 Quadrants) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Section A: Recovery Progress Pipeline (5 Cols) */}
          <div className="lg:col-span-5 bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-sm border border-[#3d494c]/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6] text-lg">schema</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-semibold uppercase tracking-wider">
                  Forensic Pipeline Progress
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#1c2028] font-code-sm text-[0.6875rem] text-[#4cd7f6] border border-[#3d494c]/30 font-semibold">
                LIVE PIPELINE
              </span>
            </div>

            <div className="flex flex-col gap-3 my-1">
              {/* Step 1 */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-label-sm text-xs">
                  <span className="text-[#dfe2ee] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4edea3]"></span> 01. Raw Sector Ingestion & Carve
                  </span>
                  <span className="font-code-sm text-[0.6875rem] text-[#4edea3] font-semibold">100% (DONE)</span>
                </div>
                <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                  <div className="h-full bg-[#4edea3] rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-label-sm text-xs">
                  <span className="text-[#dfe2ee] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4cd7f6] animate-pulse"></span> 02. Header Signature & Magic Bytes
                  </span>
                  <span className="font-code-sm text-[0.6875rem] text-[#4cd7f6] font-semibold">82%</span>
                </div>
                <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                  <div className="h-full bg-[#4cd7f6] rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-label-sm text-xs">
                  <span className="text-[#dfe2ee] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ffb95f]"></span> 03. Neural Fragment Stitching
                  </span>
                  <span className="font-code-sm text-[0.6875rem] text-[#ffb95f] font-semibold">67%</span>
                </div>
                <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb95f] rounded-full" style={{ width: '67%' }}></div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-label-sm text-xs">
                  <span className="text-[#dfe2ee] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4edea3]"></span> 04. Cryptographic Hash Validation
                  </span>
                  <span className="font-code-sm text-[0.6875rem] text-[#4edea3] font-semibold">54%</span>
                </div>
                <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                  <div className="h-full bg-[#4edea3] rounded-full" style={{ width: '54%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-2 bg-[#1c2028] rounded-lg p-2.5 flex items-center justify-between text-[#bcc9cd] font-code-sm text-[0.6875rem] border border-[#3d494c]/20">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#4cd7f6]">speed</span>
                <span>418 MB/s DMA I/O</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#4edea3]">memory</span>
                <span>GPU Tensor Util: <strong className="text-[#dfe2ee]">78%</strong></span>
              </div>
            </div>
          </div>

          {/* Section B: Artifact Distribution (4 Cols) */}
          <div className="lg:col-span-4 bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-sm border border-[#3d494c]/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6] text-lg">donut_small</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-semibold uppercase tracking-wider">
                  Artifact Distribution
                </span>
              </div>
              <span className="font-code-sm text-xs text-[#bcc9cd]">1,284 Objects</span>
            </div>

            <div className="flex items-center justify-between gap-4 my-2">
              {/* Donut SVG Chart */}
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  {/* Background ring */}
                  <circle className="text-[#31353e]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeWidth="4.5" />
                  {/* Docs: 38% */}
                  <circle className="text-[#4cd7f6]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeDasharray="33.4 88" strokeDashoffset="0" strokeWidth="4.5" />
                  {/* Images: 22% */}
                  <circle className="text-[#4edea3]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeDasharray="19.3 88" strokeDashoffset="-33.4" strokeWidth="4.5" />
                  {/* Video: 14% */}
                  <circle className="text-[#ffb95f]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeDasharray="12.3 88" strokeDashoffset="-52.7" strokeWidth="4.5" />
                  {/* DB Logs: 16% */}
                  <circle className="text-[#06b6d4]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeDasharray="14.1 88" strokeDashoffset="-65.0" strokeWidth="4.5" />
                  {/* System: 7% */}
                  <circle className="text-[#ffb4ab]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeDasharray="6.1 88" strokeDashoffset="-79.1" strokeWidth="4.5" />
                  {/* Other: 3% */}
                  <circle className="text-[#869397]" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeDasharray="2.8 88" strokeDashoffset="-85.2" strokeWidth="4.5" />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="font-headline-sm text-sm font-bold text-[#dfe2ee]">1,284</span>
                  <span className="font-code-sm text-[0.5625rem] text-[#bcc9cd] uppercase tracking-wider">
                    Artifacts
                  </span>
                </div>
              </div>

              {/* Breakdown Legend */}
              <div className="flex flex-col gap-1 w-full font-body-sm text-xs">
                <div className="flex items-center justify-between text-[#bcc9cd] hover:text-[#dfe2ee]">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-[#4cd7f6]"></span> Documents</span>
                  <span className="font-code-sm text-[0.6875rem] text-[#dfe2ee] font-medium">38% (488)</span>
                </div>
                <div className="flex items-center justify-between text-[#bcc9cd] hover:text-[#dfe2ee]">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-[#4edea3]"></span> Images</span>
                  <span className="font-code-sm text-[0.6875rem] text-[#dfe2ee] font-medium">22% (282)</span>
                </div>
                <div className="flex items-center justify-between text-[#bcc9cd] hover:text-[#dfe2ee]">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-[#ffb95f]"></span> Videos</span>
                  <span className="font-code-sm text-[0.6875rem] text-[#dfe2ee] font-medium">14% (180)</span>
                </div>
                <div className="flex items-center justify-between text-[#bcc9cd] hover:text-[#dfe2ee]">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-[#06b6d4]"></span> DB Logs</span>
                  <span className="font-code-sm text-[0.6875rem] text-[#dfe2ee] font-medium">16% (205)</span>
                </div>
                <div className="flex items-center justify-between text-[#bcc9cd] hover:text-[#dfe2ee]">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-[#ffb4ab]"></span> System</span>
                  <span className="font-code-sm text-[0.6875rem] text-[#dfe2ee] font-medium">7% (90)</span>
                </div>
                <div className="flex items-center justify-between text-[#bcc9cd] hover:text-[#dfe2ee]">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-[#869397]"></span> Binaries</span>
                  <span className="font-code-sm text-[0.6875rem] text-[#dfe2ee] font-medium">3% (39)</span>
                </div>
              </div>
            </div>

            <div className="pt-1 font-code-sm text-[0.625rem] text-[#869397] flex items-center gap-1 justify-end">
              <span className="material-symbols-outlined text-xs">info</span> MIME type cluster classification
            </div>
          </div>

          {/* Section C: Integrity Overview (3 Cols) */}
          <div className="lg:col-span-3 bg-[#181c24] rounded-xl p-4 flex flex-col justify-between shadow-sm border border-[#3d494c]/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4edea3] text-lg">health_and_safety</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-semibold uppercase tracking-wider">
                  Integrity Index
                </span>
              </div>
              <span className="font-code-sm text-xs text-[#4edea3] font-bold">54% VERIFIED</span>
            </div>

            {/* Multi-segment visual bar */}
            <div className="flex flex-col gap-2 my-1">
              <div className="h-3 w-full bg-[#31353e] rounded-full overflow-hidden flex">
                <div className="bg-[#4edea3] h-full" style={{ width: '68%' }} title="Intact: 68%"></div>
                <div className="bg-[#ffb95f] h-full" style={{ width: '21%' }} title="Partially Damaged: 21%"></div>
                <div className="bg-[#ffb4ab] h-full" style={{ width: '11%' }} title="Corrupted: 11%"></div>
              </div>

              <div className="flex flex-col gap-1.5 mt-1">
                <div className="flex items-center justify-between p-1.5 rounded bg-[#1c2028] font-body-sm text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#4edea3]"></span>
                    <span className="text-[#dfe2ee] font-medium">Intact Sectors</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded font-code-sm text-xs text-[#4edea3] bg-[#4edea3]/10 font-bold">
                    68%
                  </span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded bg-[#1c2028] font-body-sm text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ffb95f]"></span>
                    <span className="text-[#dfe2ee] font-medium">Partially Damaged</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded font-code-sm text-xs text-[#ffb95f] bg-[#ffb95f]/10 font-bold">
                    21%
                  </span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded bg-[#1c2028] font-body-sm text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ffb4ab]"></span>
                    <span className="text-[#dfe2ee] font-medium">Zeroed / Corrupted</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded font-code-sm text-xs text-[#ffb4ab] bg-[#ffb4ab]/10 font-bold">
                    11%
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-1 font-body-sm text-[0.6875rem] text-[#bcc9cd]/70 leading-tight">
              Shannon Entropy: <span className="font-code-sm text-[#4cd7f6]">7.84 bits/byte</span> (High cryptographic & compressed volume)
            </div>
          </div>
        </div>

        {/* Priority Evidence Artifacts Table Section */}
        <div className="bg-[#181c24] rounded-xl shadow-sm overflow-hidden flex flex-col border border-[#3d494c]/20">
          {/* Table Header & Controls Bar */}
          <div className="p-3 bg-[#1c2028] flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#3d494c]/30">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6] text-xl">folder_managed</span>
                <h2 className="font-headline-sm text-base font-bold text-[#dfe2ee]">
                  Priority Evidence Artifacts
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#4cd7f6]/10 text-[#4cd7f6] font-code-sm text-xs font-semibold">
                {filteredArtifacts.length} Flags Queued
              </span>
            </div>

            {/* Filter Badges & Search */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-2 text-[#869397] text-base">search</span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by offset, name, hash..."
                  className="bg-[#0a0e16] text-[#dfe2ee] font-code-sm text-xs rounded-lg pl-7 pr-3 py-1.5 focus:outline-none focus:bg-[#262a33] w-56 border border-[#3d494c]/40"
                />
              </div>

              <div className="flex items-center gap-1 bg-[#262a33] p-0.5 rounded-lg text-[#bcc9cd] font-label-sm text-xs">
                {(['All', 'Critical', 'Reconstructed', 'Partial'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilterType(tab)}
                    className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                      filterType === tab
                        ? 'bg-[#1c2028] text-[#4cd7f6] font-bold shadow-sm'
                        : 'hover:text-[#dfe2ee]'
                    }`}
                  >
                    {tab} {tab === 'All' && `(6)`}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('All');
                }}
                className="p-1.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#bcc9cd] hover:text-[#dfe2ee] transition-colors cursor-pointer"
                title="Reset filters"
              >
                <span className="material-symbols-outlined text-base">filter_list</span>
              </button>
            </div>
          </div>

          {/* High Density Forensic Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#31353e] text-[#869397] font-label-sm text-xs uppercase tracking-wider h-8">
                  <th className="px-4 py-1.5 font-semibold">Artifact Name</th>
                  <th className="px-4 py-1.5 font-semibold">Type</th>
                  <th className="px-4 py-1.5 font-semibold">Physical Offset</th>
                  <th className="px-4 py-1.5 font-semibold">Integrity</th>
                  <th className="px-4 py-1.5 font-semibold">Priority</th>
                  <th className="px-4 py-1.5 font-semibold">Recovery Confidence</th>
                  <th className="px-4 py-1.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262a33] font-body-sm text-xs">
                {filteredArtifacts.slice(0, 6).map((art, idx) => {
                  return (
                    <tr
                      key={art.id}
                      onClick={() => onInspectArtifact(art)}
                      className={`hover:bg-[#1c2028]/80 transition-colors group cursor-pointer ${
                        idx % 2 === 1 ? 'bg-[#0a0e16]/30' : ''
                      }`}
                    >
                      <td className="px-4 py-2 flex items-center gap-2">
                        <span
                          className={`material-symbols-outlined text-base ${
                            art.category === 'Document'
                              ? 'text-[#4cd7f6]'
                              : art.category === 'Database'
                              ? 'text-[#ffb95f]'
                              : art.category === 'Image'
                              ? 'text-[#4edea3]'
                              : art.category === 'System Trace'
                              ? 'text-[#ffb4ab]'
                              : 'text-[#e79400]'
                          }`}
                        >
                          {art.category === 'Document'
                            ? 'description'
                            : art.category === 'Database'
                            ? 'database'
                            : art.category === 'Image'
                            ? 'image'
                            : art.category === 'System Trace'
                            ? 'admin_panel_settings'
                            : 'table_chart'}
                        </span>
                        <span className="font-code-md text-xs font-semibold text-[#dfe2ee]">
                          {art.name}
                        </span>
                        <span className="text-[0.625rem] px-1 py-0.2 rounded bg-[#31353e] text-[#bcc9cd] font-code-sm">
                          {art.size}
                        </span>
                      </td>

                      <td className="px-4 py-2">
                        <span className="text-[#bcc9cd]">{art.category}</span>
                      </td>

                      <td className="px-4 py-2 font-code-sm text-xs text-[#4cd7f6]">
                        {art.offset}
                      </td>

                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-code-sm text-xs font-bold ${
                              art.integrity >= 85
                                ? 'text-[#4edea3]'
                                : art.integrity >= 60
                                ? 'text-[#ffb95f]'
                                : 'text-[#ffb4ab]'
                            }`}
                          >
                            {art.integrity}%
                          </span>
                          <div className="w-16 h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                art.integrity >= 85
                                  ? 'bg-[#4edea3]'
                                  : art.integrity >= 60
                                  ? 'bg-[#ffb95f]'
                                  : 'bg-[#ffb4ab]'
                              }`}
                              style={{ width: `${art.integrity}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-2">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded font-label-sm text-[0.6875rem] font-semibold ${
                            art.priority === 'CRITICAL'
                              ? 'bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/30'
                              : art.priority === 'HIGH'
                              ? 'bg-[#ffb95f]/10 text-[#ffb95f]'
                              : 'bg-[#4cd7f6]/10 text-[#4cd7f6]'
                          }`}
                        >
                          {art.priority}
                        </span>
                      </td>

                      <td className="px-4 py-2">
                        <span
                          className={`font-code-sm text-xs flex items-center gap-1 ${
                            art.confidence >= 85
                              ? 'text-[#4edea3]'
                              : art.confidence >= 60
                              ? 'text-[#ffb95f]'
                              : 'text-[#ffb4ab]'
                          }`}
                        >
                          <span className="material-symbols-outlined text-xs">
                            {art.confidence >= 85 ? 'check_circle' : art.confidence >= 60 ? 'cached' : 'warning'}
                          </span>
                          {art.confidence}% {art.confidence < 60 ? '(Uncertain)' : 'Confidence'}
                        </span>
                      </td>

                      <td className="px-4 py-2 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectArtifact(art);
                          }}
                          className="px-2.5 py-1 rounded bg-[#1c2028] hover:bg-[#4cd7f6] hover:text-[#003640] font-label-sm text-xs text-[#dfe2ee] transition-colors cursor-pointer border border-[#3d494c]/30"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Telemetry Footer */}
          <div className="px-4 py-2 bg-[#181c24] flex flex-col sm:flex-row items-center justify-between gap-2 text-[#bcc9cd] font-code-sm text-[0.6875rem] border-t border-[#3d494c]/20">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-[#dfe2ee]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4edea3]"></span>
                Write-Block Active: /dev/nvme0n1p2
              </span>
              <span className="hidden md:inline text-[#869397]">
                SHA256: 7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span>Showing {filteredArtifacts.length} of 1,284 targets</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onShowToast('First page')}
                  className="p-1 rounded bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xs">chevron_left</span>
                </button>
                <button
                  onClick={() => onShowToast('Page 2')}
                  className="p-1 rounded bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xs">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

