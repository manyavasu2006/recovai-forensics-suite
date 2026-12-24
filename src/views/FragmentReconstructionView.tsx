import React, { useState } from 'react';
import { downloadSample } from '../lib/download';
import { FRAGMENT_NODES } from '../data/mockData';
import { FragmentNode } from '../types';

interface FragmentReconstructionViewProps {
  onShowToast: (msg: string) => void;
}

export const FragmentReconstructionView: React.FC<FragmentReconstructionViewProps> = ({
  onShowToast,
}) => {
  const [selectedFrag, setSelectedFrag] = useState<FragmentNode>(FRAGMENT_NODES[0]);
  const [activeGraphMode, setActiveGraphMode] = useState<'byte' | 'logical'>('byte');
  const [searchFilter, setSearchFilter] = useState('0x07B');
  const [isReconstructing, setIsReconstructing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleReconstruct = () => {
    setIsReconstructing(true);
    setTimeout(() => {
      setIsReconstructing(false);
      onShowToast('File Reassembly Complete: financial_report_q3.pdf successfully rendered to buffer.');
    }, 1500);
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onShowToast('Cryptographic hash matches root MFT inode. NIST SP 800-86 verified.');
    }, 900);
  };

  const handleExportEvidence = () => {
    downloadSample('recovai-demo-fragments.json', FRAGMENT_NODES);
    onShowToast('Downloaded sample fragment manifest (JSON).');
  };

  return (
    <div className="flex flex-col w-full pb-12 select-none">
      {/* Top Forensic Breadcrumb & Session Bar */}
      <div className="px-6 py-2.5 bg-[#0a0e16] border-b border-[#3d494c]/30 flex flex-wrap items-center justify-between gap-3 text-[#dfe2ee]">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 font-code-sm text-xs">
            <span className="text-[#bcc9cd]">WORKBENCH:</span>
            <span className="text-[#4cd7f6] font-bold">RECON_ENGINE_V4</span>
            <span className="text-[#869397]">/</span>
            <span className="text-[#dfe2ee] font-semibold">SESSION_894B</span>
            <span className="text-[#869397]">/</span>
            <span className="text-[#ffb95f]">STREAM_SYNTHESIS</span>
          </div>

          <div className="h-3 w-px bg-[#31353e]"></div>

          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#1c2028] font-code-sm text-xs text-[#bcc9cd] border border-[#3d494c]/20">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4edea3]"></span>
            Neural Model: ByteLLM-Forensic-7B (fp16)
          </div>
        </div>

        <div className="flex items-center gap-5 font-code-sm text-xs flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-[#bcc9cd]">TARGET OFFSET:</span>
            <span className="px-1.5 py-0.5 rounded bg-[#262a33] text-[#dfe2ee] font-semibold border border-[#3d494c]/30">
              0x07B4A000 → 0x0A11B000
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#bcc9cd]">SPAN:</span>
            <span className="text-[#4cd7f6] font-semibold">39.4 MB Total Range</span>
          </div>

          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#00a572]/20 text-[#4edea3] border border-[#4edea3]/30">
            <span className="material-symbols-outlined text-xs">verified</span>
            <span>SHA-256 Validated</span>
          </div>
        </div>
      </div>

      {/* Primary 3-Column Inspection Workspace */}
      <div className="grid grid-cols-12 gap-2 p-2 bg-[#0a0e16]">
        {/* LEFT PANEL: Evidence Hierarchy & Fragment Stream (Col 1-3) */}
        <div className="col-span-12 xl:col-span-3 flex flex-col gap-2">
          {/* Source Target Card */}
          <div className="bg-[#181c24] rounded-lg p-3 shadow-sm border border-[#3d494c]/30">
            <div className="flex items-center justify-between pb-2 mb-2 bg-[#262a33]/40 -mx-3 -mt-3 px-3 pt-2 rounded-t-lg border-b border-[#3d494c]/20">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#4cd7f6]">hard_drive</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-bold">Physical Image Target</span>
              </div>
              <span className="px-1.5 py-0.5 rounded bg-[#4edea3]/15 text-[#4edea3] font-code-sm text-[0.625rem] font-bold border border-[#4edea3]/30">
                READ-ONLY
              </span>
            </div>

            <div className="flex flex-col gap-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-code-md text-xs font-bold text-[#dfe2ee]">case_0427_disk.raw</span>
                <span className="font-code-sm text-[0.6875rem] text-[#bcc9cd]">512.4 GB</span>
              </div>
              <div className="text-[#bcc9cd] font-code-sm text-[0.6875rem] truncate">
                MD5: 8f9b2a10c7490fe488bbd6d841e
              </div>
              <div className="flex items-center justify-between mt-1 pt-1 bg-[#1c2028]/60 -mx-3 px-3 pb-1 rounded-b">
                <span className="font-body-sm text-[0.6875rem] text-[#bcc9cd] flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs text-[#4edea3]">folder_open</span>
                  Partition 2 [NTFS 3.1]
                </span>
                <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">420.0 GB</span>
              </div>
            </div>
          </div>

          {/* Fragment Distribution Counters */}
          <div className="grid grid-cols-3 gap-1.5">
            <div className="bg-[#181c24] p-2 rounded-lg flex flex-col border border-[#3d494c]/20">
              <span className="font-label-sm text-[0.625rem] text-[#bcc9cd] uppercase">Dangling</span>
              <span className="font-code-lg text-sm font-bold text-[#4cd7f6] mt-0.5">1,420</span>
              <span className="font-code-sm text-[0.625rem] text-[#869397]">clusters</span>
            </div>
            <div className="bg-[#181c24] p-2 rounded-lg flex flex-col border border-[#3d494c]/20">
              <span className="font-label-sm text-[0.625rem] text-[#bcc9cd] uppercase">Orphan</span>
              <span className="font-code-lg text-sm font-bold text-[#ffb95f] mt-0.5">48</span>
              <span className="font-code-sm text-[0.625rem] text-[#869397]">header-less</span>
            </div>
            <div className="bg-[#181c24] p-2 rounded-lg flex flex-col border border-[#3d494c]/20">
              <span className="font-label-sm text-[0.625rem] text-[#bcc9cd] uppercase">Magic B.</span>
              <span className="font-code-lg text-sm font-bold text-[#4edea3] mt-0.5">84</span>
              <span className="font-code-sm text-[0.625rem] text-[#869397]">verified</span>
            </div>
          </div>

          {/* Fragment Queue / Sector Selector */}
          <div className="bg-[#181c24] rounded-lg p-3 flex-1 flex flex-col shadow-sm border border-[#3d494c]/30">
            <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#3d494c]/20">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#ffb95f]">hub</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase">Carved Candidates</span>
              </div>
              <span className="font-code-sm text-[0.6875rem] text-[#bcc9cd] font-medium">5 active nodes</span>
            </div>

            {/* Filter search bar */}
            <div className="relative mb-2">
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search byte offset 0x..."
                className="w-full bg-[#31353e]/70 text-[#dfe2ee] font-code-sm text-xs px-3 py-1.5 pl-7 rounded focus:outline-none focus:bg-[#31353e] transition-colors border border-[#3d494c]/40"
              />
              <span className="material-symbols-outlined text-[#869397] text-sm absolute left-1.5 top-2">search</span>
            </div>

            {/* Interactive Fragment List */}
            <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[360px] pr-0.5">
              {FRAGMENT_NODES.map((frag) => {
                const isSelected = selectedFrag.id === frag.id;
                return (
                  <div
                    key={frag.id}
                    onClick={() => {
                      setSelectedFrag(frag);
                      onShowToast(`Selected node ${frag.id} (${frag.matchType})`);
                    }}
                    className={`p-2 rounded cursor-pointer relative pl-3 transition-colors ${
                      isSelected
                        ? 'bg-[#31353e] shadow-sm'
                        : 'bg-[#1c2028]/70 hover:bg-[#262a33]'
                    }`}
                  >
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 rounded-l ${
                        frag.confidenceTier === 'high'
                          ? 'bg-[#4edea3]'
                          : frag.confidenceTier === 'uncertain'
                          ? 'bg-[#ffb95f]'
                          : 'bg-[#4cd7f6]'
                      }`}
                    ></div>

                    <div className="flex items-center justify-between">
                      <span className="font-code-md text-xs font-bold text-[#dfe2ee]">{frag.id}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded text-[0.625rem] font-code-sm font-semibold ${
                          frag.confidence >= 90
                            ? 'bg-[#4edea3]/20 text-[#4edea3]'
                            : frag.confidence >= 75
                            ? 'bg-[#4cd7f6]/20 text-[#4cd7f6]'
                            : 'bg-[#ffb95f]/20 text-[#ffb95f]'
                        }`}
                      >
                        {frag.confidence}% {frag.confidence >= 90 ? 'Match' : frag.confidence >= 75 ? 'Probable' : 'Uncertain'}
                      </span>
                    </div>

                    <div className="font-code-sm text-[0.6875rem] text-[#dfe2ee] mt-0.5">
                      {frag.offset} • {frag.size}
                    </div>

                    <div className="flex items-center justify-between text-[#869397] font-code-sm text-[0.625rem] mt-1">
                      <span className="text-[#bcc9cd] font-medium">{frag.matchType}</span>
                      <span>{frag.cluster}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto pt-2 flex items-center justify-between text-[#869397] font-code-sm text-xs border-t border-[#3d494c]/20">
              <span>Buffer: 20,480 Bytes</span>
              <button
                onClick={() => onShowToast('Slack space analysis: 128 trailing padding bytes verified clean.')}
                className="text-[#4cd7f6] hover:underline font-semibold cursor-pointer"
              >
                Inspect Slack Space
              </button>
            </div>
          </div>
        </div>

        {/* CENTER PANEL: Visual Fragment Assembly Map (Col 4-8) */}
        <div className="col-span-12 xl:col-span-6 flex flex-col gap-2">
          <div className="bg-[#181c24] rounded-lg p-3 flex flex-col flex-1 shadow-md border border-[#3d494c]/30">
            {/* Controls & Mode Selector Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 bg-[#262a33]/40 -mx-3 -mt-3 px-3 pt-2 rounded-t-lg border-b border-[#3d494c]/20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6] text-base">account_tree</span>
                <h2 className="font-headline-sm text-sm text-[#dfe2ee] font-bold">
                  Neural Sequence Assembly Map
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="flex bg-[#31353e] p-0.5 rounded">
                  <button
                    onClick={() => setActiveGraphMode('byte')}
                    className={`px-2 py-0.5 rounded font-code-sm text-xs transition-colors cursor-pointer ${
                      activeGraphMode === 'byte'
                        ? 'bg-[#181c24] text-[#4cd7f6] font-bold shadow-sm'
                        : 'text-[#bcc9cd] hover:text-[#dfe2ee]'
                    }`}
                  >
                    Byte Graph
                  </button>
                  <button
                    onClick={() => setActiveGraphMode('logical')}
                    className={`px-2 py-0.5 rounded font-code-sm text-xs transition-colors cursor-pointer ${
                      activeGraphMode === 'logical'
                        ? 'bg-[#181c24] text-[#4cd7f6] font-bold shadow-sm'
                        : 'text-[#bcc9cd] hover:text-[#dfe2ee]'
                    }`}
                  >
                    Logical Node
                  </button>
                </div>

                <div className="h-4 w-px bg-[#31353e]"></div>

                <button
                  onClick={() => onShowToast('Auto-align applied: Fragment order locked via cosine similarity.')}
                  className="p-1 rounded bg-[#31353e] hover:bg-[#1c2028] text-[#dfe2ee] transition-colors cursor-pointer"
                  title="Auto Align"
                >
                  <span className="material-symbols-outlined text-sm">auto_fix_high</span>
                </button>
                <button
                  onClick={() => onShowToast('Stitching path: 001 → 007 → 013 → [021] → 034 confirmed.')}
                  className="p-1 rounded bg-[#31353e] hover:bg-[#1c2028] text-[#dfe2ee] transition-colors cursor-pointer"
                  title="Re-stitch Path"
                >
                  <span className="material-symbols-outlined text-sm">route</span>
                </button>
                <button
                  onClick={() => onShowToast('Zoom reset to 1:1 view.')}
                  className="p-1 rounded bg-[#31353e] hover:bg-[#1c2028] text-[#dfe2ee] transition-colors cursor-pointer"
                  title="Zoom Extents"
                >
                  <span className="material-symbols-outlined text-sm">fit_screen</span>
                </button>
              </div>
            </div>

            {/* Assembly Canvas Visualization */}
            <div className="relative w-full flex-1 min-h-[380px] bg-[#0a0e16]/90 rounded-lg my-2 p-3 overflow-hidden flex flex-col justify-between border border-[#3d494c]/30">
              {/* Subtle Grid / Canvas Guide Overlay */}
              <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#4cd7f6_1px,transparent_1px)] [background-size:16px_16px]"></div>

              {/* Top Telemetry Strip */}
              <div className="relative z-10 flex items-center justify-between text-[0.6875rem] font-code-sm text-[#bcc9cd]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-[#dfe2ee]">
                    <span className="h-2 w-2 rounded-full bg-[#4edea3] animate-pulse"></span>
                    Neural Continuity: ACTIVE
                  </span>
                  <span>Iterations: 4,120 cycles</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#869397]">Scale:</span>
                  <span className="text-[#dfe2ee] font-mono">1:1 Clustered</span>
                </div>
              </div>

              {/* Hero Node-Link Graph Visualization */}
              <div className="relative z-10 my-auto py-6 flex flex-col gap-6 w-full">
                {/* Nodes Track */}
                <div className="flex items-center justify-between w-full px-4 relative">
                  {/* Connection SVG Wire */}
                  <svg className="absolute top-1/2 left-8 right-8 -translate-y-1/2 w-[calc(100%-4rem)] h-12 pointer-events-none overflow-visible">
                    <defs>
                      <linearGradient id="link-grad-1" x1="0%" x2="100%" y1="0%" y2="0%">
                        <stop offset="0%" stopColor="#4edea3" />
                        <stop offset="100%" stopColor="#4edea3" />
                      </linearGradient>
                      <linearGradient id="link-grad-2" x1="0%" x2="100%" y1="0%" y2="0%">
                        <stop offset="0%" stopColor="#4edea3" />
                        <stop offset="100%" stopColor="#4cd7f6" />
                      </linearGradient>
                      <linearGradient id="link-grad-3" x1="0%" x2="100%" y1="0%" y2="0%">
                        <stop offset="0%" stopColor="#4cd7f6" />
                        <stop offset="100%" stopColor="#ffb95f" />
                      </linearGradient>
                      <linearGradient id="link-grad-4" x1="0%" x2="100%" y1="0%" y2="0%">
                        <stop offset="0%" stopColor="#ffb95f" />
                        <stop offset="100%" stopColor="#4edea3" />
                      </linearGradient>
                    </defs>

                    <line x1="0" y1="24" x2="25%" y2="24" stroke="url(#link-grad-1)" strokeDasharray="4 2" strokeWidth="2.5" />
                    <line x1="25%" y1="24" x2="50%" y2="24" stroke="url(#link-grad-2)" strokeDasharray="4 2" strokeWidth="2.5" />
                    <line x1="50%" y1="24" x2="75%" y2="24" stroke="url(#link-grad-3)" strokeDasharray="2 3" strokeWidth="2.5" />
                    <line x1="75%" y1="24" x2="100%" y2="24" stroke="url(#link-grad-4)" strokeDasharray="4 2" strokeWidth="2.5" />
                  </svg>

                  {FRAGMENT_NODES.map((node) => {
                    const isSelected = selectedFrag.id === node.id;
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelectedFrag(node)}
                        className="relative group cursor-pointer z-10 flex flex-col items-center"
                      >
                        <div
                          className={`w-12 h-12 rounded bg-[#262a33] flex flex-col items-center justify-center p-1 shadow-md hover:scale-105 transition-transform border ${
                            isSelected
                              ? 'border-[#4cd7f6] ring-2 ring-[#4cd7f6]/40'
                              : 'border-[#3d494c]/60'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-sm ${
                              node.confidenceTier === 'high'
                                ? 'text-[#4edea3]'
                                : node.confidenceTier === 'uncertain'
                                ? 'text-[#ffb95f]'
                                : 'text-[#4cd7f6]'
                            }`}
                          >
                            {node.icon}
                          </span>
                          <span className="font-code-sm text-[0.625rem] font-bold text-[#dfe2ee]">
                            {node.nodeNumber}
                          </span>
                        </div>

                        <div className="absolute -bottom-8 flex flex-col items-center whitespace-nowrap">
                          <span
                            className={`font-code-sm text-[0.6875rem] font-bold ${
                              node.confidenceTier === 'high'
                                ? 'text-[#4edea3]'
                                : node.confidenceTier === 'uncertain'
                                ? 'text-[#ffb95f]'
                                : 'text-[#4cd7f6]'
                            }`}
                          >
                            {node.confidence}% CONF
                          </span>
                          <span className="font-code-sm text-[0.625rem] text-[#869397]">
                            {node.matchType.split(' ')[0]} (4KB)
                          </span>
                        </div>

                        {/* Mini Tag on top */}
                        <div
                          className={`absolute -top-5 px-1 py-0.2 rounded text-[0.5625rem] font-code-sm font-semibold ${
                            node.confidenceTier === 'high'
                              ? 'bg-[#4edea3]/20 text-[#4edea3]'
                              : node.confidenceTier === 'uncertain'
                              ? 'bg-[#ffb95f]/20 text-[#ffb95f]'
                              : 'bg-[#4cd7f6]/20 text-[#4cd7f6]'
                          }`}
                        >
                          {node.tag}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Inter-node Bridge Delta badges */}
                <div className="grid grid-cols-4 px-8 pt-6 text-center text-code-sm font-code-sm pointer-events-none">
                  <div className="flex flex-col items-center">
                    <span className="px-1.5 py-0.5 rounded bg-[#262a33] text-[#dfe2ee] text-[0.625rem] font-mono border border-[#3d494c]/30">
                      Δ +0x14000
                    </span>
                    <span className="text-[0.5625rem] text-[#4edea3] mt-0.5">Cosine: 0.942</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="px-1.5 py-0.5 rounded bg-[#262a33] text-[#dfe2ee] text-[0.625rem] font-mono border border-[#3d494c]/30">
                      Δ +0x13B4000
                    </span>
                    <span className="text-[0.5625rem] text-[#4cd7f6] mt-0.5">Cosine: 0.884</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="px-1.5 py-0.5 rounded bg-[#262a33] text-[#dfe2ee] text-[0.625rem] font-mono border border-[#3d494c]/30">
                      Δ +0xB32000
                    </span>
                    <span className="text-[0.5625rem] text-[#ffb95f] mt-0.5">Cosine: 0.641</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="px-1.5 py-0.5 rounded bg-[#262a33] text-[#dfe2ee] text-[0.625rem] font-mono border border-[#3d494c]/30">
                      Δ +0x6D7000
                    </span>
                    <span className="text-[0.5625rem] text-[#4edea3] mt-0.5">Cosine: 0.971</span>
                  </div>
                </div>
              </div>

              {/* Color Coding Legend & Quick Status Footer */}
              <div className="relative z-10 flex flex-wrap items-center justify-between pt-1.5 mt-2 bg-[#262a33]/40 -mx-3 -mb-3 px-3 pb-1.5 rounded-b border-t border-[#3d494c]/20">
                <div className="flex items-center gap-3 font-code-sm text-[0.6875rem] flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#4edea3]"></span>
                    <span className="text-[#dfe2ee]">Verified (90-100%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#4cd7f6]"></span>
                    <span className="text-[#dfe2ee]">Probable Match (75-89%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ffb95f]"></span>
                    <span className="text-[#dfe2ee]">Uncertain (50-74%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ffb4ab]"></span>
                    <span className="text-[#dfe2ee]">Corrupted (&lt;50%)</span>
                  </div>
                </div>

                <div className="font-code-sm text-[0.6875rem] text-[#869397]">
                  Chain Integrity: <span className="text-[#4edea3] font-bold">PASS [J-STD-021]</span>
                </div>
              </div>
            </div>

            {/* Assembly Sequence Summary Bar */}
            <div className="flex items-center justify-between p-2 bg-[#262a33]/40 rounded text-code-sm text-xs font-code-sm border border-[#3d494c]/20">
              <div className="flex items-center gap-2 text-[#bcc9cd]">
                <span>SYNTHESIS PATH:</span>
                <span className="text-[#dfe2ee] font-semibold">001 → 007 → 013 → [021?] → 034</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#869397]">Total Sectors: 5 (20,480 B)</span>
                <span className="text-[#4cd7f6] font-bold">Cross-Link Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: AI Reconstruction Analysis & Reasoning (Col 9-12) */}
        <div className="col-span-12 xl:col-span-3 flex flex-col gap-2">
          {/* Telemetry Card */}
          <div className="bg-[#181c24] rounded-lg p-3 shadow-sm border border-[#3d494c]/30">
            <div className="flex items-center justify-between pb-2 mb-2 bg-[#262a33]/40 -mx-3 -mt-3 px-3 pt-2 rounded-t-lg border-b border-[#3d494c]/20">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#4cd7f6]">psychology</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-bold">Neural Inference Metrics</span>
              </div>
              <div className="px-2 py-0.5 rounded bg-[#4cd7f6]/20 text-[#4cd7f6] font-code-sm text-xs font-bold">
                94.2% Overall
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#bcc9cd]">Predicted MIME</span>
                <span className="font-code-sm text-xs text-[#4cd7f6] font-semibold">application/pdf</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#bcc9cd]">Header Match</span>
                <span className="font-code-sm text-xs text-[#4edea3] font-semibold">VALID (%PDF-1.7)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#bcc9cd]">Metadata Consistency</span>
                <span className="font-code-sm text-xs text-[#4edea3] font-semibold">HIGH (XMP Synced)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#bcc9cd]">Sequence Confidence</span>
                <span className="font-code-sm text-xs text-[#4cd7f6] font-semibold">91% (Smooth Entropy)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#bcc9cd]">Slack Anomalies</span>
                <span className="font-code-sm text-xs text-[#ffb95f] font-semibold">2 Chunks Zero-Padded</span>
              </div>
            </div>
          </div>

          {/* AI Forensic Explanation Card */}
          <div className="bg-[#181c24] rounded-lg p-3 shadow-sm border border-[#3d494c]/30">
            <div className="flex items-center gap-1.5 pb-2 mb-2 bg-[#262a33]/40 -mx-3 -mt-3 px-3 pt-2 rounded-t-lg border-b border-[#3d494c]/20">
              <span className="material-symbols-outlined text-sm text-[#4edea3]">verified_user</span>
              <span className="font-label-md text-xs text-[#dfe2ee] font-bold">Automated Forensic Audit</span>
            </div>

            <div className="p-2 bg-[#0a0e16]/90 rounded text-[#dfe2ee] font-body-sm text-xs leading-relaxed mb-2 border border-[#3d494c]/20">
              “AI detected matching binary signatures and metadata patterns between fragments. Fragment ordering was reconstructed with{' '}
              <span className="text-[#4cd7f6] font-semibold">94.2% confidence</span>{' '}
              using ByteLLM neural sequence continuity. Cluster gaps across FAT/MFT tables were successfully stitched via cosine alignment.”
            </div>

            <div className="flex items-center gap-2 font-code-sm text-[0.6875rem] text-[#869397]">
              <span className="material-symbols-outlined text-xs text-[#4cd7f6]">security</span>
              <span>NIST SP 800-86 Methodological Compliance</span>
            </div>
          </div>

          {/* Cross-Fragment Entropy Analysis Visualization */}
          <div className="bg-[#181c24] rounded-lg p-3 flex-1 flex flex-col shadow-sm border border-[#3d494c]/30">
            <div className="flex items-center justify-between pb-1 mb-1">
              <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase">
                Cross-Fragment Shannon Entropy
              </span>
              <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">7.82 / 8.0</span>
            </div>

            <p className="font-body-sm text-xs text-[#bcc9cd] mb-2">
              Entropy curve demonstrates uniform compression without unmapped voids.
            </p>

            {/* Inline SVG Sparkline / Byte Gap Graph */}
            <div className="w-full bg-[#0a0e16] rounded p-2 flex flex-col justify-end border border-[#3d494c]/30">
              <div className="flex justify-between text-[#869397] font-code-sm text-[0.625rem] mb-1">
                <span>0x07B40</span>
                <span>0x08F10</span>
                <span>0x09A40</span>
                <span>0x0A110</span>
              </div>

              <svg className="w-full h-16 overflow-visible" viewBox="0 0 240 60">
                <line x1="0" y1="15" x2="240" y2="15" stroke="#262a33" strokeDasharray="2 2" strokeWidth="1" />
                <line x1="0" y1="35" x2="240" y2="35" stroke="#262a33" strokeDasharray="2 2" strokeWidth="1" />

                <polygon
                  fill="#4cd7f6"
                  fillOpacity="0.12"
                  points="0,50 15,25 45,22 80,18 115,20 150,38 180,24 210,16 240,14 240,55 0,55"
                />

                <polyline
                  fill="none"
                  points="0,50 15,25 45,22 80,18 115,20 150,38 180,24 210,16 240,14"
                  stroke="#4cd7f6"
                  strokeWidth="2"
                />

                {/* Anomaly Spike Indicator at Frag 021 (x=150) */}
                <circle cx="150" cy="38" r="3.5" fill="#ffb95f" />
                <line x1="150" y1="38" x2="150" y2="5" stroke="#ffb95f" strokeDasharray="1 1" strokeWidth="1" />
                <text x="153" y="10" fill="#ffb95f" fontSize="9" fontFamily="monospace">Slack Dip</text>
              </svg>

              <div className="flex items-center justify-between text-[#869397] font-code-sm text-[0.625rem] mt-2 pt-1 bg-[#1c2028]/40 -mx-2 -mb-2 px-2 rounded-b">
                <span>Normal Range: 7.2 - 7.9</span>
                <span className="text-[#ffb95f]">1 Anomaly Resolved</span>
              </div>
            </div>

            <div className="mt-auto pt-2 flex items-center justify-between font-code-sm text-xs text-[#bcc9cd]">
              <span>Target Hash:</span>
              <span className="font-mono text-[#dfe2ee]">e3b0c44298fc1c1...</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM PANEL: Reconstructed File Preview & Forensic Verification */}
      <div className="p-2 bg-[#0a0e16]">
        <div className="bg-[#181c24] rounded-lg p-3 shadow-md flex flex-col gap-2 border border-[#3d494c]/30">
          {/* Panel Header Bar */}
          <div className="flex items-center justify-between pb-1.5 bg-[#262a33]/40 -mx-3 -mt-3 px-3 pt-2 rounded-t-lg border-b border-[#3d494c]/20">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#4edea3]">preview</span>
                <span className="font-label-md text-xs text-[#dfe2ee] font-bold">
                  Reconstructed Artifact Preview & Forensic Verification
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#1c2028] text-[#dfe2ee] font-code-sm text-xs font-semibold border border-[#3d494c]/40">
                financial_report_q3.pdf
              </span>
              <span className="font-code-sm text-xs text-[#869397]">Target Size: 18.2 KB</span>
            </div>

            <div className="flex items-center gap-3 font-code-sm text-xs">
              <span className="flex items-center gap-1 text-[#4edea3]">
                <span className="h-2 w-2 rounded-full bg-[#4edea3]"></span>Ready for Export
              </span>
              <span className="text-[#869397]">|</span>
              <span className="text-[#bcc9cd]">Rendering Engine: PyMuPDF-Forensic-Renderer</span>
            </div>
          </div>

          {/* Main Split View: Left Document Preview vs Right Verification Card */}
          <div className="grid grid-cols-12 gap-3">
            {/* Left: Rendered Document Inspection View (Col 1-7) */}
            <div className="col-span-12 lg:col-span-7 bg-[#0a0e16] rounded-lg p-3 flex flex-col gap-2 border border-[#3d494c]/30">
              <div className="flex items-center justify-between font-code-sm text-xs text-[#869397] pb-1.5 bg-[#1c2028]/40 -mx-3 -mt-3 px-3 pt-1.5 rounded-t-lg border-b border-[#3d494c]/20">
                <div className="flex items-center gap-3">
                  <span className="text-[#dfe2ee] font-semibold">Page 1 of 3</span>
                  <span>• Zoom 100%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-[#ffb95f] rounded-sm"></span>
                    <span>Restored Infill</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-[#4edea3] rounded-sm"></span>
                    <span>Intact Stream</span>
                  </span>
                </div>
              </div>

              {/* Simulated High-Fidelity PDF Document Body */}
              <div className="bg-[#262a33]/40 rounded p-4 font-body-md text-[#dfe2ee] flex flex-col gap-3 shadow-inner text-xs border border-[#3d494c]/20">
                <div className="flex justify-between items-start pb-1">
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-sm text-[#dfe2ee] font-bold tracking-tight">
                      GLOBAL HOLDINGS LLC — CONFIDENTIAL
                    </span>
                    <span className="font-code-sm text-[0.6875rem] text-[#bcc9cd]">
                      Q3 CONSOLIDATED FORENSIC DISCLOSURE
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#1c2028] text-[#bcc9cd] font-code-sm text-xs border border-[#3d494c]/30">
                    RECORD #9482-A
                  </span>
                </div>

                <p className="leading-normal text-[#bcc9cd]">
                  This executive summary contains complete operational reconciliations for offshore entities during the fiscal quarters Q1–Q3.
                  Transaction flows have been verified against corresponding banking wire settlement clusters.
                </p>

                {/* Restored Paragraph Block */}
                <div className="bg-[#e79400]/20 p-2.5 rounded flex flex-col gap-1 border border-[#ffb95f]/40">
                  <div className="flex items-center justify-between text-[#ffb95f] font-code-sm text-[0.625rem] font-bold">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">auto_awesome</span>
                      [AI RESTORED PARAGRAPH — 91.4% NEURAL PREDICTION]
                    </span>
                    <span>ORIGIN: FRAG-021</span>
                  </div>
                  <p className="text-[#dfe2ee] font-mono text-xs leading-relaxed">
                    Wire Ledger Destination: 0x489b... Acct #448-9921 Cayman Trust Ltd.
                    Adjusted Net Ledger Balance: $4,821,900.00 USD cleared through Frankfurt clearing node 09.
                  </p>
                </div>

                {/* Tabular Data in PDF */}
                <div className="bg-[#0a0e16]/90 rounded overflow-hidden border border-[#3d494c]/30">
                  <table className="w-full text-left font-code-sm text-xs">
                    <thead className="bg-[#31353e]/60 text-[#bcc9cd] uppercase text-[0.625rem]">
                      <tr>
                        <th className="p-1.5">Fiscal Period</th>
                        <th className="p-1.5">Asset Delta</th>
                        <th className="p-1.5">Cross-Verification</th>
                        <th className="p-1.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#dfe2ee] divide-y divide-[#262a33]">
                      <tr>
                        <td className="p-1.5">Q1-2024</td>
                        <td className="p-1.5 text-[#4edea3]">+$1,240,000</td>
                        <td className="p-1.5">SWIFT-MT103</td>
                        <td className="p-1.5 text-[#4edea3] font-semibold">RECONCILED</td>
                      </tr>
                      <tr>
                        <td className="p-1.5">Q2-2024</td>
                        <td className="p-1.5 text-[#4edea3]">+$3,190,000</td>
                        <td className="p-1.5">CHIPS-DIRECT</td>
                        <td className="p-1.5 text-[#4edea3] font-semibold">RECONCILED</td>
                      </tr>
                      <tr className="bg-[#e79400]/10">
                        <td className="p-1.5">Q3-2024</td>
                        <td className="p-1.5 text-[#ffb95f]">+$4,821,900</td>
                        <td className="p-1.5">SEPA-INTERNAT</td>
                        <td className="p-1.5 text-[#ffb95f] font-semibold">NEURAL-SYNTH</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-1 rounded bg-[#31353e]/60 flex items-center justify-between text-[#869397] font-code-sm text-[0.625rem]">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-xs text-[#ffb95f]">report_problem</span>
                    Trailing slack space (128 bytes) zero-filled to preserve valid PDF EOF offset.
                  </span>
                  <span className="text-[#4edea3] font-bold">%%EOF [VALID]</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Verification & Legal Admissibility Card (Col 8-12) */}
            <div className="col-span-12 lg:col-span-5 flex flex-col justify-between bg-[#181c24] rounded-lg p-3 border border-[#3d494c]/30">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1.5 bg-[#262a33]/40 -mx-3 -mt-3 px-3 pt-2 rounded-t-lg border-b border-[#3d494c]/20">
                  <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase tracking-wider">
                    Verification Metrics
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#4edea3]/20 text-[#4edea3] font-code-sm text-xs font-bold border border-[#4edea3]/30">
                    HIGH ADMISSIBILITY
                  </span>
                </div>

                {/* Big Stat Grid */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-[#0a0e16] p-2 rounded border border-[#3d494c]/20">
                    <span className="font-label-sm text-[0.625rem] text-[#869397] uppercase">Reconstruction Status</span>
                    <div className="font-code-md text-xs font-bold text-[#4edea3] mt-0.5">REASSEMBLED</div>
                    <span className="font-code-sm text-[0.625rem] text-[#bcc9cd]">84.2% structurally sound</span>
                  </div>

                  <div className="bg-[#0a0e16] p-2 rounded border border-[#3d494c]/20">
                    <span className="font-label-sm text-[0.625rem] text-[#869397] uppercase">Integrity Score</span>
                    <div className="font-headline-sm text-sm font-bold text-[#4cd7f6] mt-0.5">94.2%</div>
                    <span className="font-code-sm text-[0.625rem] text-[#4edea3]">NIST Admissible</span>
                  </div>

                  <div className="bg-[#0a0e16] p-2 rounded border border-[#3d494c]/20">
                    <span className="font-label-sm text-[0.625rem] text-[#869397] uppercase">Missing Cross-Refs</span>
                    <div className="font-code-md text-xs font-bold text-[#dfe2ee] mt-0.5">1 Minor Fix</div>
                    <span className="font-code-sm text-[0.625rem] text-[#869397]">Synthetic xref rebuilt</span>
                  </div>

                  <div className="bg-[#0a0e16] p-2 rounded border border-[#3d494c]/20">
                    <span className="font-label-sm text-[0.625rem] text-[#869397] uppercase">Target Validity</span>
                    <div className="font-code-md text-xs font-bold text-[#4edea3] mt-0.5">NO MALWARE</div>
                    <span className="font-code-sm text-[0.625rem] text-[#869397]">0 exploit tags detected</span>
                  </div>
                </div>

                {/* Custody & Cryptographic Seal */}
                <div className="bg-[#0a0e16] p-2 rounded flex flex-col gap-1 font-code-sm text-xs border border-[#3d494c]/20">
                  <div className="flex items-center justify-between text-[#869397]">
                    <span>CHAIN OF CUSTODY:</span>
                    <span className="text-[#4edea3] font-bold">LOCKED & RECORDED</span>
                  </div>
                  <div className="text-[#bcc9cd] truncate text-[0.6875rem]">
                    Artifact Hash: 4e9f7a93b0b02dc87e6fa12c98421bfa6892e039
                  </div>
                  <div className="text-[#869397] text-[0.625rem]">
                    Investigator Signature: Spec. D. Vance [KeyID: #0427-DV]
                  </div>
                </div>
              </div>

                {/* Bottom Action Buttons / Toolbar */}
                <div className="pt-3 mt-3 flex flex-wrap items-center justify-end gap-2 bg-[#262a33]/40 -mx-3 -mb-3 px-3 pb-2 rounded-b border-t border-[#3d494c]/20">
                  <button
                    onClick={handleExportEvidence}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] font-code-sm text-xs font-semibold transition-colors shadow-sm cursor-pointer border border-[#3d494c]/40"
                  >
                    <span className="material-symbols-outlined text-sm">download</span>
                    <span>Export Evidence</span>
                  </button>

                  <button
                    onClick={handleVerify}
                    disabled={isVerifying}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#4edea3]/15 hover:bg-[#4edea3]/25 text-[#4edea3] font-code-sm text-xs font-semibold transition-colors cursor-pointer border border-[#4edea3]/30"
                  >
                    <span className={`material-symbols-outlined text-sm ${isVerifying ? 'animate-spin' : ''}`}>
                      {isVerifying ? 'refresh' : 'fact_check'}
                    </span>
                    <span>{isVerifying ? 'Verifying...' : 'Verify Integrity'}</span>
                  </button>

                  <button
                    onClick={handleReconstruct}
                    disabled={isReconstructing}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded bg-[#06b6d4] text-[#00424f] hover:brightness-110 font-code-sm text-xs font-bold shadow-md transition-all cursor-pointer"
                  >
                    <span className={`material-symbols-outlined text-sm ${isReconstructing ? 'animate-spin' : ''}`}>
                      {isReconstructing ? 'autorenew' : 'construction'}
                    </span>
                    <span>{isReconstructing ? 'Reconstructing...' : 'Reconstruct File'}</span>
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

