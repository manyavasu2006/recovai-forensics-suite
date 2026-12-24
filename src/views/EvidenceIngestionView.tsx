import React, { useState } from 'react';
import { CASE_METADATA } from '../data/mockData';

interface EvidenceIngestionViewProps {
  onShowToast: (msg: string) => void;
  writeBlockActive: boolean;
  onToggleWriteBlock: () => void;
}

export const EvidenceIngestionView: React.FC<EvidenceIngestionViewProps> = ({
  onShowToast,
  writeBlockActive,
  onToggleWriteBlock,
}) => {
  const [selectedFormat, setSelectedFormat] = useState('raw');
  const [carvingDepth, setCarvingDepth] = useState('Deep Multi-Pass (Full Slack Scan)');
  const [isMounting, setIsMounting] = useState(false);
  const [isVerifyingHashes, setIsVerifyingHashes] = useState(false);

  const handleMountImage = () => {
    setIsMounting(true);
    setTimeout(() => {
      setIsMounting(false);
      onShowToast('Evidence disk mounted cleanly in read-only write-block container.');
    }, 1200);
  };

  const handleVerifyHashes = () => {
    setIsVerifyingHashes(true);
    setTimeout(() => {
      setIsVerifyingHashes(false);
      onShowToast('Cryptographic pre-acquisition SHA-256 and MD5 verified without bit-flip drift.');
    }, 1400);
  };

  return (
    <div className="flex flex-col w-full pb-16 select-none">
      <div className="p-6 flex flex-col gap-6 max-w-[1720px] mx-auto w-full">
        {/* Header Command Strip */}
        <div className="bg-[#181c24] p-4 rounded-xl shadow-md border border-[#3d494c]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4cd7f6] text-xl">storage</span>
              <h1 className="font-headline-md text-xl text-[#dfe2ee] font-bold">
                Evidence Ingestion & Hardware Bus Workstation
              </h1>
              <span className="px-2 py-0.5 rounded bg-[#4edea3]/10 text-[#4edea3] font-code-sm text-xs font-semibold border border-[#4edea3]/30">
                WRITE-BLOCK ARMED
              </span>
            </div>
            <p className="font-body-sm text-xs text-[#bcc9cd] mt-0.5">
              Physical sector imaging, cryptographic acquisition verification, and storage pool mounting.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleVerifyHashes}
              disabled={isVerifyingHashes}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] font-label-md text-xs transition-colors border border-[#3d494c]/40 cursor-pointer"
            >
              <span className={`material-symbols-outlined text-sm ${isVerifyingHashes ? 'animate-spin' : ''}`}>
                {isVerifyingHashes ? 'refresh' : 'verified'}
              </span>
              <span>{isVerifyingHashes ? 'Calculating...' : 'Recalculate Digests'}</span>
            </button>

            <button
              onClick={handleMountImage}
              disabled={isMounting}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <span className={`material-symbols-outlined text-sm ${isMounting ? 'animate-spin' : ''}`}>
                {isMounting ? 'autorenew' : 'disc_full'}
              </span>
              <span>{isMounting ? 'Mounting...' : 'Mount Evidence Target'}</span>
            </button>
          </div>
        </div>

        {/* 3-Column Workstation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column: Physical Disk Geometry & Hardware Bus (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md border border-[#3d494c]/30 flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase tracking-wider">
                  Target Geometry & Physical Link
                </span>
                <span className="font-code-sm text-xs text-[#4edea3]">NVMe Gen4 x4</span>
              </div>

              <div className="flex flex-col gap-2 font-code-sm text-xs">
                <div className="flex justify-between p-2 rounded bg-[#1c2028] border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Physical Node:</span>
                  <span className="text-[#dfe2ee] font-mono">/dev/nvme0n1</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-[#1c2028] border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Reported LBA Sectors:</span>
                  <span className="text-[#dfe2ee] font-mono">1,000,215,216 (4,096 B/sec)</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-[#1c2028] border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Total Capacity:</span>
                  <span className="text-[#4cd7f6] font-bold">{CASE_METADATA.targetSize}</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-[#1c2028] border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Host Interface:</span>
                  <span className="text-[#dfe2ee]">PCIe 4.0 DMA Write-Block Bridged</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-[#1c2028] border border-[#3d494c]/20">
                  <span className="text-[#bcc9cd]">Serial Number:</span>
                  <span className="text-[#869397] font-mono">S59KNX0NB08129</span>
                </div>
              </div>

              {/* Hardware write-block toggle card */}
              <div className="p-3 rounded-lg bg-[#1c2028] border border-[#3d494c]/40 flex items-center justify-between mt-1">
                <div className="flex flex-col">
                  <span className="font-label-md text-xs text-[#dfe2ee] font-semibold">
                    Hardware Write-Block Interlock
                  </span>
                  <span className="text-[0.6875rem] text-[#869397]">
                    Prevents all OS write requests at SCSI/NVMe bus level
                  </span>
                </div>

                <button
                  onClick={onToggleWriteBlock}
                  className={`px-3 py-1 rounded font-code-sm text-xs font-bold transition-colors cursor-pointer border ${
                    writeBlockActive
                      ? 'bg-[#4edea3]/15 text-[#4edea3] border-[#4edea3]/40'
                      : 'bg-[#ffb4ab]/15 text-[#ffb4ab] border-[#ffb4ab]/40'
                  }`}
                >
                  {writeBlockActive ? 'ENGAGED' : 'DISABLED'}
                </button>
              </div>
            </div>

            {/* Cryptographic Digests Box */}
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md border border-[#3d494c]/30 flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase tracking-wider">
                  Acquisition Hashes (Triple Digest)
                </span>
                <span className="font-code-sm text-xs text-[#4edea3]">MATCH CONFIRMED</span>
              </div>

              <div className="flex flex-col gap-2 font-code-sm text-xs">
                <div className="flex flex-col gap-0.5 p-2 rounded bg-[#0a0e16] border border-[#3d494c]/20">
                  <div className="flex justify-between text-[#869397] text-[0.625rem]">
                    <span>SHA-256 (NIST FIPS 180-4)</span>
                    <span className="text-[#4edea3]">VALID</span>
                  </div>
                  <div className="text-[#dfe2ee] font-mono truncate text-[0.6875rem] select-all">
                    {CASE_METADATA.hashSha256}
                  </div>
                </div>

                <div className="flex flex-col gap-0.5 p-2 rounded bg-[#0a0e16] border border-[#3d494c]/20">
                  <div className="flex justify-between text-[#869397] text-[0.625rem]">
                    <span>MD5 (Legacy Compatibility)</span>
                    <span className="text-[#4edea3]">VALID</span>
                  </div>
                  <div className="text-[#dfe2ee] font-mono text-[0.6875rem] select-all">
                    8f9b2a10c7490fe488bbd6d841e4129b
                  </div>
                </div>

                <div className="flex flex-col gap-0.5 p-2 rounded bg-[#0a0e16] border border-[#3d494c]/20">
                  <div className="flex justify-between text-[#869397] text-[0.625rem]">
                    <span>BLAKE3 (High-Speed Stream)</span>
                    <span className="text-[#4edea3]">VALID</span>
                  </div>
                  <div className="text-[#dfe2ee] font-mono text-[0.6875rem] select-all">
                    c8942b01e74921ca847291038472019482710384720193847102938471029384
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Partition Layout & Carving Engine (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Partition Table Viewer */}
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md border border-[#3d494c]/30 flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4cd7f6] text-lg">segment</span>
                  <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase tracking-wider">
                    Partition Table Breakdown (GUID Partition Table / GPT)
                  </span>
                </div>
                <span className="font-code-sm text-xs text-[#bcc9cd]">3 Partitions Mapped</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-code-sm text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#262a33] text-[#869397] text-[0.6875rem] uppercase">
                      <th className="p-2">Index</th>
                      <th className="p-2">Filesystem</th>
                      <th className="p-2">Start LBA</th>
                      <th className="p-2">End LBA</th>
                      <th className="p-2">Allocated Size</th>
                      <th className="p-2">Slack Status</th>
                      <th className="p-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262a33] text-[#dfe2ee]">
                    <tr>
                      <td className="p-2 font-bold text-[#4cd7f6]">P1</td>
                      <td className="p-2">Linux Ext4</td>
                      <td className="p-2 font-mono">0x00000800</td>
                      <td className="p-2 font-mono">0x05E007FF</td>
                      <td className="p-2 font-semibold">48.0 GB</td>
                      <td className="p-2 text-[#4edea3]">Clean Inodes</td>
                      <td className="p-2 text-right">
                        <span className="px-2 py-0.5 rounded bg-[#4edea3]/10 text-[#4edea3] text-[0.625rem]">Mounted</span>
                      </td>
                    </tr>
                    <tr className="bg-[#0a0e16]/30">
                      <td className="p-2 font-bold text-[#4cd7f6]">P2</td>
                      <td className="p-2">Windows NTFS 3.1</td>
                      <td className="p-2 font-mono">0x05E00800</td>
                      <td className="p-2 font-mono">0x356007FF</td>
                      <td className="p-2 font-semibold text-[#4cd7f6]">420.0 GB</td>
                      <td className="p-2 text-[#ffb95f]">142.8 GB Unallocated</td>
                      <td className="p-2 text-right">
                        <span className="px-2 py-0.5 rounded bg-[#4edea3]/10 text-[#4edea3] text-[0.625rem]">Primary Target</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-[#4cd7f6]">P3</td>
                      <td className="p-2">Raw Swap Space</td>
                      <td className="p-2 font-mono">0x35600800</td>
                      <td className="p-2 font-mono">0x3B9ACFFF</td>
                      <td className="p-2 font-semibold">44.4 GB</td>
                      <td className="p-2 text-[#ffb4ab]">Volatile Residuals</td>
                      <td className="p-2 text-right">
                        <span className="px-2 py-0.5 rounded bg-[#ffb95f]/10 text-[#ffb95f] text-[0.625rem]">Deep Scanned</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Neural Carver Parameters Configuration */}
            <div className="bg-[#181c24] rounded-xl p-4 shadow-md border border-[#3d494c]/30 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#31353e]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffb95f] text-lg">tune</span>
                  <span className="font-label-md text-xs text-[#dfe2ee] font-bold uppercase tracking-wider">
                    Carving & Neural Heuristic Engine Setup
                  </span>
                </div>
                <span className="font-code-sm text-xs text-[#4cd7f6]">v2.4 Active Profile</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-body-md">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#bcc9cd] font-semibold">Forensic Container Target Format</label>
                  <select
                    value={selectedFormat}
                    onChange={(e) => setSelectedFormat(e.target.value)}
                    className="bg-[#1c2028] border border-[#3d494c]/60 rounded-lg p-2 text-[#dfe2ee] font-code-sm focus:outline-none focus:border-[#4cd7f6]"
                  >
                    <option value="raw">Raw DD Image (.raw / .dd) - Bit-by-bit</option>
                    <option value="e01">Expert Witness Compression Format (.E01)</option>
                    <option value="aff4">Advanced Forensic Format 4 (.aff4 - NextGen)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[#bcc9cd] font-semibold">Sector Scanning Depth</label>
                  <select
                    value={carvingDepth}
                    onChange={(e) => setCarvingDepth(e.target.value)}
                    className="bg-[#1c2028] border border-[#3d494c]/60 rounded-lg p-2 text-[#dfe2ee] font-code-sm focus:outline-none focus:border-[#4cd7f6]"
                  >
                    <option value="Deep Multi-Pass (Full Slack Scan)">Deep Multi-Pass (Full Slack Scan)</option>
                    <option value="Standard Carve (Allocated + Free List)">Standard Carve (Allocated + Free List)</option>
                    <option value="Targeted Document Recovery">Targeted Document & DB Recovery</option>
                  </select>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#1c2028] border border-[#3d494c]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4edea3] text-lg">check_circle</span>
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#dfe2ee]">Evidence Custody Integrity Check Passed</span>
                    <span className="text-[#869397] text-[0.6875rem]">
                      No sector anomalies or DMA transfer drops detected across 12,486 clusters
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onShowToast('Launched parallel neural carving stream with 16 worker threads.')}
                  className="px-4 py-2 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-bold transition-all shadow-md cursor-pointer whitespace-nowrap self-end md:self-auto"
                >
                  Run Neural Ingestion
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

