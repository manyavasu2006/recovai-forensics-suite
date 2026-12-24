import React, { useState, useMemo } from 'react';
import { downloadSample } from '../lib/download';
import { INITIAL_ARTIFACTS } from '../data/mockData';
import { Artifact } from '../types';

interface EvidenceIntelligenceViewProps {
  onInspectArtifact: (artifact: Artifact) => void;
  onShowToast: (msg: string) => void;
}

export const EvidenceIntelligenceView: React.FC<EvidenceIntelligenceViewProps> = ({
  onInspectArtifact,
  onShowToast,
}) => {
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact>(INITIAL_ARTIFACTS[0]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(['EV-001', 'EV-014', 'EV-052', 'EV-079'])
  );
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'priority-desc' | 'integrity-desc' | 'confidence-desc'>('priority-desc');
  const [isBatchScoring, setIsBatchScoring] = useState(false);

  // Filtered artifacts
  const filteredList = useMemo(() => {
    return INITIAL_ARTIFACTS.filter((art) => {
      const matchesSearch =
        art.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.offset.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeFilter === 'Documents') return art.category === 'Document';
      if (activeFilter === 'Images') return art.category === 'Image';
      if (activeFilter === 'Databases') return art.category === 'Database';
      if (activeFilter === 'System Logs') return art.category === 'System Trace';
      if (activeFilter === 'Network Traces') return art.category === 'Network Trace';
      if (activeFilter === 'High Priority') return art.priority === 'CRITICAL' || art.priority === 'HIGH';
      if (activeFilter === 'Corrupted') return art.status === 'Corrupted' || art.status === 'Damaged';
      return true;
    }).sort((a, b) => {
      if (sortOrder === 'priority-desc') {
        const priorityWeight = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      if (sortOrder === 'integrity-desc') {
        return b.integrity - a.integrity;
      }
      return b.confidence - a.confidence;
    });
  }, [searchQuery, activeFilter, sortOrder]);

  const toggleSelectRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  const allVisibleSelected = filteredList.length > 0 && filteredList.every(a => selectedIds.has(a.id));
  const toggleSelectAll = () => {
    setSelectedIds(previous => {
      const next = new Set(previous);
      for (const artifact of filteredList) {
        if (allVisibleSelected) next.delete(artifact.id);
        else next.add(artifact.id);
      }
      return next;
    });
  };

  const handleBatchScore = () => {
    setIsBatchScoring(true);
    setTimeout(() => {
      setIsBatchScoring(false);
      onShowToast('Batch Heuristic Re-scoring Finished: 1,284 artifacts calibrated.');
    }, 1200);
  };

  const handleSelectCarved = () => {
    const carved = new Set(
      INITIAL_ARTIFACTS.filter((a) => a.status === 'Recoverable' || a.status === 'Reconstructed').map((a) => a.id)
    );
    setSelectedIds(carved);
    onShowToast(`Selected ${carved.size} carved artifacts.`);
  };

  const handleBatchTag = () => {
    onShowToast(`Applied tag [EVIDENTIARY-HOLD] to ${selectedIds.size} artifacts.`);
  };

  return (
    <div className="flex flex-col w-full pb-12 select-none">
      <div className="p-6 flex flex-col gap-4 w-full max-w-[1720px] mx-auto">
        {/* Top Forensic Control Bar */}
        <div className="flex flex-col gap-3 bg-[#181c24] p-4 rounded-xl shadow-md border border-[#3d494c]/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6] text-xl">auto_awesome</span>
                <h1 className="font-headline-md text-xl text-[#dfe2ee] tracking-tight font-bold">
                  Evidence Intelligence & Prioritized Triage
                </h1>
                <span className="px-2 py-0.5 rounded bg-[#4cd7f6]/10 text-[#4cd7f6] font-code-sm text-xs uppercase tracking-wider font-semibold">
                  Automated Heuristics
                </span>
              </div>
              <p className="font-body-sm text-xs text-[#bcc9cd] mt-0.5">
                Automated heuristic classification across 1,284 recoverable artifacts • Case #CASE-0427 (Disk Node Alpha)
              </p>
            </div>

            {/* Global Action Stats */}
            <div className="flex items-center gap-3 self-start lg:self-auto flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#262a33] border border-[#3d494c]/30">
                <span className="material-symbols-outlined text-[#4edea3] text-sm">verified_user</span>
                <span className="font-code-sm text-xs text-[#bcc9cd]">Validated Queue:</span>
                <span className="font-code-sm text-xs text-[#dfe2ee] font-bold">982 / {INITIAL_ARTIFACTS.length}</span>
              </div>

              <button
                onClick={handleBatchScore}
                disabled={isBatchScoring}
                className="px-3.5 py-1.5 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <span className={`material-symbols-outlined text-base ${isBatchScoring ? 'animate-spin' : ''}`}>
                  {isBatchScoring ? 'refresh' : 'batch_prediction'}
                </span>
                <span>{isBatchScoring ? 'Scoring...' : 'Run Batch Scoring'}</span>
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {[
              { id: 'All', label: 'All (1,284)' },
              { id: 'Documents', label: 'Documents (488)' },
              { id: 'Images', label: 'Images (282)' },
              { id: 'Databases', label: 'Databases (205)' },
              { id: 'System Logs', label: 'System Logs (90)' },
              { id: 'Network Traces', label: 'Network Traces (112)' },
              { id: 'High Priority', label: 'High Priority (146)', icon: 'star', color: 'error' },
              { id: 'Corrupted', label: 'Corrupted (327)', icon: 'warning', color: 'tertiary' },
            ].map((pill) => {
              const isActive = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setActiveFilter(pill.id)}
                  className={`px-3 py-1 rounded-full font-code-sm text-xs whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer ${
                    isActive
                      ? 'bg-[#4cd7f6] text-[#003640] font-bold shadow-sm'
                      : pill.color === 'error'
                      ? 'bg-[#93000a]/20 text-[#ffb4ab] hover:bg-[#93000a]/40 border border-[#ffb4ab]/20'
                      : pill.color === 'tertiary'
                      ? 'bg-[#1c2028] text-[#ffb95f] hover:bg-[#262a33] border border-[#ffb95f]/20'
                      : 'bg-[#1c2028] text-[#bcc9cd] hover:text-[#dfe2ee] hover:bg-[#262a33] border border-[#3d494c]/20'
                  }`}
                >
                  {pill.icon && <span className="material-symbols-outlined text-xs">{pill.icon}</span>}
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#869397] text-lg">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artifact, hash, string, or sector (e.g., employee, .db, 0x07B...)"
                className="w-full pl-9 pr-4 py-2 bg-[#1c2028] rounded-lg font-code-sm text-xs text-[#dfe2ee] placeholder:text-[#869397] focus:outline-none focus:bg-[#262a33] transition-colors border border-[#3d494c]/40"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1c2028] rounded-lg font-label-md text-xs text-[#bcc9cd] border border-[#3d494c]/40">
                <span className="text-[#869397] uppercase text-[0.625rem] tracking-wider">Sort by:</span>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as any)}
                  className="bg-transparent text-[#dfe2ee] font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="priority-desc">Priority (Desc)</option>
                  <option value="integrity-desc">Integrity (Desc)</option>
                  <option value="confidence-desc">AI Confidence (Desc)</option>
                </select>
              </div>

              <button
                onClick={() => onShowToast('Table density toggled.')}
                className="p-2 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#bcc9cd] hover:text-[#dfe2ee] transition-colors cursor-pointer border border-[#3d494c]/40"
                title="Toggle Density"
              >
                <span className="material-symbols-outlined text-lg">density_small</span>
              </button>

              <button
                onClick={() => { downloadSample('recovai-demo-artifacts.json', filteredList); onShowToast('Downloaded visible sample artifacts (JSON).'); }}
                className="p-2 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#bcc9cd] hover:text-[#dfe2ee] transition-colors cursor-pointer border border-[#3d494c]/40"
                title="Export Table View"
              >
                <span className="material-symbols-outlined text-lg">file_download</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Workspace Split */}
        <div className="grid grid-cols-1 xl:grid-cols-10 gap-4 items-start">
          {/* Left 70% Evidence Classification Table */}
          <div className="xl:col-span-7 flex flex-col bg-[#181c24] rounded-xl overflow-hidden shadow-md border border-[#3d494c]/30">
            {/* Table Control Strip */}
            <div className="px-4 py-2.5 bg-[#1c2028] flex items-center justify-between border-b border-[#3d494c]/30">
              <div className="flex items-center gap-3 font-code-sm text-xs">
                <span className="text-[#bcc9cd]">
                  Selected: <strong className="text-[#4cd7f6] font-bold">{selectedIds.size}</strong> artifacts
                </span>
                <span className="text-[#3d494c]">•</span>
                <span className="text-[#bcc9cd]">
                  Visible: <strong className="text-[#dfe2ee]">{filteredList.length}</strong> / {INITIAL_ARTIFACTS.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSelectCarved}
                  className="px-2.5 py-1 rounded bg-[#262a33] hover:bg-[#31353e] text-[#dfe2ee] font-code-sm text-xs flex items-center gap-1 transition-colors cursor-pointer border border-[#3d494c]/40"
                >
                  <span className="material-symbols-outlined text-sm">select_all</span> Select Carved
                </button>
                <button
                  onClick={handleBatchTag}
                  className="px-2.5 py-1 rounded bg-[#262a33] hover:bg-[#31353e] text-[#dfe2ee] font-code-sm text-xs flex items-center gap-1 transition-colors cursor-pointer border border-[#3d494c]/40"
                >
                  <span className="material-symbols-outlined text-sm">bookmark</span> Batch Tag
                </button>
              </div>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse select-none">
                <thead>
                  <tr className="bg-[#262a33] text-[#869397] uppercase font-label-sm text-xs tracking-wider">
                    <th className="py-2.5 px-3 w-8 text-center">
                      <input
                        type="checkbox"
                        aria-label="Select all visible sample artifacts"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        className="rounded bg-[#1c2028] border-0 accent-[#4cd7f6] cursor-pointer"
                      />
                    </th>
                    <th className="py-2.5 px-2">ID</th>
                    <th className="py-2.5 px-3">Artifact Identifier</th>
                    <th className="py-2.5 px-2">Category</th>
                    <th className="py-2.5 px-2">Source</th>
                    <th className="py-2.5 px-3 w-32">Integrity</th>
                    <th className="py-2.5 px-2">AI Conf.</th>
                    <th className="py-2.5 px-2">Priority</th>
                    <th className="py-2.5 px-2">Status</th>
                    <th className="py-2.5 px-2 text-right">Inspect</th>
                  </tr>
                </thead>

                <tbody className="font-code-sm text-xs divide-y-0">
                  {filteredList.map((art, idx) => {
                    const isRowSelected = selectedArtifact.id === art.id;
                    const isChecked = selectedIds.has(art.id);
                    return (
                      <tr
                        key={art.id}
                        onClick={() => setSelectedArtifact(art)}
                        className={`transition-colors cursor-pointer group ${
                          isRowSelected
                            ? 'bg-[#4cd7f6]/10 hover:bg-[#4cd7f6]/15'
                            : idx % 2 === 1
                            ? 'bg-[#0a0e16]/30 hover:bg-[#1c2028]'
                            : 'bg-[#181c24] hover:bg-[#1c2028]'
                        }`}
                      >
                        <td className="py-2 px-3 text-center">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => toggleSelectRow(art.id, e as any)}
                            className="rounded bg-[#1c2028] border-0 accent-[#4cd7f6] cursor-pointer"
                          />
                        </td>

                        <td
                          className={`py-2 px-2 font-bold ${
                            art.priority === 'CRITICAL'
                              ? 'text-[#ffb4ab]'
                              : isRowSelected
                              ? 'text-[#4cd7f6]'
                              : 'text-[#bcc9cd]'
                          }`}
                        >
                          {art.id}
                        </td>

                        <td className="py-2 px-3 font-body-md text-xs text-[#dfe2ee] font-medium">
                          <div className="flex items-center gap-2">
                            <span
                              className={`material-symbols-outlined text-base ${
                                art.category === 'Database'
                                  ? 'text-[#4cd7f6]'
                                  : art.category === 'Document'
                                  ? 'text-[#ffb4ab]'
                                  : art.category === 'Image'
                                  ? 'text-[#4edea3]'
                                  : art.category === 'Memory Artifact'
                                  ? 'text-[#ffb4ab]'
                                  : 'text-[#ffb95f]'
                              }`}
                            >
                              {art.category === 'Database'
                                ? 'database'
                                : art.category === 'Document'
                                ? 'picture_as_pdf'
                                : art.category === 'Image'
                                ? 'image'
                                : art.category === 'Memory Artifact'
                                ? 'memory'
                                : art.category === 'Network Trace'
                                ? 'wifi_tethering'
                                : 'description'}
                            </span>
                            <span className="truncate max-w-[170px]" title={art.name}>
                              {art.name}
                            </span>
                          </div>
                        </td>

                        <td className="py-2 px-2">
                          <span className="px-2 py-0.5 rounded bg-[#262a33] text-[#bcc9cd] font-code-sm text-[0.625rem]">
                            {art.category}
                          </span>
                        </td>

                        <td className="py-2 px-2 text-[#bcc9cd]">{art.source}</td>

                        <td className="py-2 px-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  art.integrity >= 85
                                    ? 'bg-[#4edea3]'
                                    : art.integrity >= 60
                                    ? 'bg-[#ffb95f]'
                                    : 'bg-[#ffb4ab]'
                                }`}
                                style={{ width: `${art.integrity}%` }}
                              ></div>
                            </div>
                            <span
                              className={`font-bold ${
                                art.integrity >= 85
                                  ? 'text-[#4edea3]'
                                  : art.integrity >= 60
                                  ? 'text-[#ffb95f]'
                                  : 'text-[#ffb4ab]'
                              }`}
                            >
                              {art.integrity}%
                            </span>
                          </div>
                        </td>

                        <td className="py-2 px-2 font-bold text-[#dfe2ee]">{art.confidence}%</td>

                        <td className="py-2 px-2">
                          <span
                            className={`px-2 py-0.5 rounded font-bold uppercase text-[0.625rem] tracking-wider ${
                              art.priority === 'CRITICAL'
                                ? 'bg-[#93000a] text-[#ffb4ab]'
                                : art.priority === 'HIGH'
                                ? 'bg-[#e79400]/30 text-[#ffb95f]'
                                : 'bg-[#31353e] text-[#4cd7f6]'
                            }`}
                          >
                            {art.priority}
                          </span>
                        </td>

                        <td className="py-2 px-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[0.625rem] font-semibold ${
                              art.status === 'Recoverable'
                                ? 'bg-[#4edea3]/10 text-[#4edea3]'
                                : art.status === 'Reconstructed'
                                ? 'bg-[#4cd7f6]/10 text-[#4cd7f6]'
                                : art.status === 'Partial'
                                ? 'bg-[#ffb95f]/10 text-[#ffb95f]'
                                : 'bg-[#93000a]/40 text-[#ffb4ab]'
                            }`}
                          >
                            {art.status}
                          </span>
                        </td>

                        <td className="py-2 px-2 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onInspectArtifact(art);
                            }}
                            className="p-1 rounded hover:bg-[#31353e] text-[#4cd7f6] transition-colors cursor-pointer"
                            title="Inspect Raw Bytes"
                          >
                            <span className="material-symbols-outlined text-base">visibility</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Footer / Pagination */}
            <div className="px-4 py-2.5 bg-[#262a33] flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#3d494c]/30">
              <span className="font-code-sm text-xs text-[#bcc9cd]">
                Showing <span className="text-[#dfe2ee] font-semibold">1–{filteredList.length}</span> of{' '}
                <span className="text-[#dfe2ee] font-semibold">1,284</span> artifacts •{' '}
                <span className="text-[#4cd7f6] font-semibold">{selectedIds.size} selected</span>
              </span>

              <div className="flex items-center gap-1 font-code-sm text-xs">
                <button
                  disabled
                  className="px-2 py-1 rounded bg-[#1c2028] text-[#869397] opacity-60"
                >
                  <span className="material-symbols-outlined text-xs">first_page</span>
                </button>
                <button
                  disabled
                  className="px-2 py-1 rounded bg-[#1c2028] text-[#869397] opacity-60"
                >
                  <span className="material-symbols-outlined text-xs">chevron_left</span>
                </button>
                <span className="px-2.5 py-1 rounded bg-[#4cd7f6] text-[#003640] font-bold">1</span>
                <button
                  onClick={() => onShowToast('Navigated to page 2')}
                  className="px-2.5 py-1 rounded bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] cursor-pointer"
                >
                  2
                </button>
                <button
                  onClick={() => onShowToast('Navigated to page 3')}
                  className="px-2.5 py-1 rounded bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] cursor-pointer"
                >
                  3
                </button>
                <span className="text-[#869397]">...</span>
                <button
                  onClick={() => onShowToast('Navigated to page 161')}
                  className="px-2.5 py-1 rounded bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] cursor-pointer"
                >
                  161
                </button>
                <button
                  onClick={() => onShowToast('Navigated to next page')}
                  className="px-2 py-1 rounded bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xs">chevron_right</span>
                </button>
                <button
                  onClick={() => onShowToast('Navigated to last page')}
                  className="px-2 py-1 rounded bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xs">last_page</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 30% AI Priority Intelligence Panel */}
          <div className="xl:col-span-3 flex flex-col gap-4">
            {/* Card 1: High-Value Evidence Summary */}
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md flex flex-col gap-3 border border-[#3d494c]/30">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffb95f] text-lg">priority_high</span>
                  <h2 className="font-headline-sm text-sm text-[#dfe2ee] font-semibold">
                    High-Value Evidence
                  </h2>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#ffb95f]/10 text-[#ffb95f] font-code-sm text-xs font-semibold border border-[#ffb95f]/20">
                  41 Flags
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <div className="p-2.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] transition-colors flex items-start gap-3 border border-[#3d494c]/20">
                  <div className="p-2 rounded bg-[#4cd7f6]/10 text-[#4cd7f6] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-base">article</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-xs font-semibold text-[#dfe2ee]">
                        12 Legal Documents
                      </span>
                      <span className="font-code-sm text-xs text-[#4edea3] font-bold">100% Carved</span>
                    </div>
                    <span className="font-body-sm text-[0.6875rem] text-[#bcc9cd] truncate">
                      Contracts, NDAs, Wire transfer instructions
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] transition-colors flex items-start gap-3 border border-[#3d494c]/20">
                  <div className="p-2 rounded bg-[#ffb95f]/10 text-[#ffb95f] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-base">dataset</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-xs font-semibold text-[#dfe2ee]">
                        7 Database Stores
                      </span>
                      <span className="font-code-sm text-xs text-[#ffb95f] font-bold">PII Alert</span>
                    </div>
                    <span className="font-body-sm text-[0.6875rem] text-[#bcc9cd] truncate">
                      Customer PII, SQLite tables, Auth hashes
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] transition-colors flex items-start gap-3 border border-[#3d494c]/20">
                  <div className="p-2 rounded bg-[#4edea3]/10 text-[#4edea3] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-base">terminal</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-xs font-semibold text-[#dfe2ee]">
                        18 System Traces
                      </span>
                      <span className="font-code-sm text-xs text-[#4cd7f6] font-bold">Timeline Valid</span>
                    </div>
                    <span className="font-body-sm text-[0.6875rem] text-[#bcc9cd] truncate">
                      Event logs, PowerShell history, Registry keys
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] transition-colors flex items-start gap-3 border border-[#3d494c]/20">
                  <div className="p-2 rounded bg-[#93000a] text-[#ffb4ab] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-base">healing</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-xs font-semibold text-[#dfe2ee]">
                        4 Partial Artifacts
                      </span>
                      <span className="font-code-sm text-xs text-[#ffb4ab] font-bold">Neural Infill Req.</span>
                    </div>
                    <span className="font-body-sm text-[0.6875rem] text-[#bcc9cd] truncate">
                      Critical metadata headers intact, body stripped
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Priority Scoring Model */}
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md flex flex-col gap-3 border border-[#3d494c]/30">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4cd7f6] text-lg">schema</span>
                  <h2 className="font-headline-sm text-sm text-[#dfe2ee] font-semibold">
                    Priority Scoring Model
                  </h2>
                </div>
                <span className="font-code-sm text-xs text-[#869397]">v4.1 Neural</span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#1c2028] text-[#bcc9cd] font-body-sm text-xs leading-relaxed border border-[#3d494c]/20">
                Priority is calculated algorithmically using artifact semantic class, hex sector integrity, metadata relevance score, and reconstruction confidence.
              </div>

              {/* Weight Breakdown Bars */}
              <div className="flex flex-col gap-2 pt-1 font-code-sm text-xs">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#dfe2ee]">Forensic Evidentiary Value</span>
                    <span className="text-[#4cd7f6] font-bold">40%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                    <div className="h-full bg-[#4cd7f6] rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#dfe2ee]">Integrity & Completeness</span>
                    <span className="text-[#4edea3] font-bold">30%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                    <div className="h-full bg-[#4edea3] rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#dfe2ee]">Recency / Timestamp Relevance</span>
                    <span className="text-[#ffb95f] font-bold">20%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                    <div className="h-full bg-[#ffb95f] rounded-full" style={{ width: '20%' }}></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#dfe2ee]">Reconstruction Feasibility</span>
                    <span className="text-[#869397] font-bold">10%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
                    <div className="h-full bg-[#869397] rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Selected Artifact Deep-Dive */}
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md flex flex-col gap-3 border border-[#3d494c]/30">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-[#4cd7f6] text-[#003640] font-code-sm text-xs font-bold">
                      {selectedArtifact.id}
                    </span>
                    <span className="font-headline-sm text-sm text-[#dfe2ee] font-semibold truncate max-w-[150px]">
                      {selectedArtifact.name}
                    </span>
                  </div>
                  <span className="font-code-sm text-xs text-[#869397] mt-0.5">
                    SHA-256: {selectedArtifact.sha256?.substring(0, 12)}...
                  </span>
                </div>

                <span
                  className={`px-2 py-0.5 rounded font-code-sm text-xs font-bold uppercase ${
                    selectedArtifact.priority === 'CRITICAL'
                      ? 'bg-[#93000a] text-[#ffb4ab]'
                      : 'bg-[#ffb95f]/20 text-[#ffb95f]'
                  }`}
                >
                  {selectedArtifact.priority}
                </span>
              </div>

              {/* Deep-dive Telemetry */}
              <div className="flex flex-col gap-2 font-code-sm text-xs">
                <div className="p-2 rounded bg-[#1c2028] flex items-center justify-between border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Schema Structure:</span>
                  <span className="text-[#dfe2ee] font-bold">
                    {selectedArtifact.tables ? `${selectedArtifact.tables.length} Tables Identified` : 'Normalized Binary'}
                  </span>
                </div>

                {selectedArtifact.tables && (
                  <div className="p-2 rounded bg-[#1c2028] flex flex-col gap-1 border border-[#3d494c]/20">
                    <span className="text-[#bcc9cd]">Tables Located:</span>
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {selectedArtifact.tables.map((t, idx) => (
                        <span
                          key={t}
                          className={`px-1.5 py-0.5 rounded text-[0.6875rem] ${
                            idx === selectedArtifact.tables!.length - 1
                              ? 'bg-[#31353e] text-[#4edea3]'
                              : 'bg-[#31353e] text-[#4cd7f6]'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-2 rounded bg-[#1c2028] flex flex-col gap-1 border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Integrity Assessment:</span>
                  <span className="text-[#dfe2ee] font-body-sm text-xs leading-normal">
                    {selectedArtifact.notes || 'Structural integrity verified through neural parity checks.'}
                  </span>
                </div>

                <div className="p-2 rounded bg-[#1c2028] flex items-center justify-between border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Legal Admissibility:</span>
                  <span className="text-[#4edea3] font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">verified</span> High (SHA-256 Match)
                  </span>
                </div>
              </div>

              {/* Action Buttons Cluster */}
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={() => onInspectArtifact(selectedArtifact)}
                  className="w-full py-2 px-3 rounded-lg bg-[#4cd7f6] text-[#003640] font-label-md text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#acedff] shadow-sm transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">troubleshoot</span>
                  <span>Investigate Artifact</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onShowToast(`Reconstructing ${selectedArtifact.name} in buffer...`)}
                    className="py-1.5 px-2 rounded-lg bg-[#262a33] hover:bg-[#31353e] text-[#dfe2ee] font-label-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-[#3d494c]/40"
                  >
                    <span className="material-symbols-outlined text-base">hub</span>
                    <span>Reconstruct</span>
                  </button>

                  <button
                    onClick={() => { downloadSample("recovai-demo-artifact.json", selectedArtifact); onShowToast("Downloaded sample artifact metadata."); }}
                    className="py-1.5 px-2 rounded-lg bg-[#4edea3]/15 hover:bg-[#4edea3]/25 text-[#4edea3] font-label-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-[#4edea3]/30"
                  >
                    <span className="material-symbols-outlined text-base">gavel</span>
                    <span>Export Report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

