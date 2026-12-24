import React, { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [model, setModel] = useState('ByteLLM-Forensic-7B (fp16)');
  const [entropyThreshold, setEntropyThreshold] = useState('7.2');
  const [writeBlockMode, setWriteBlockMode] = useState('hardware_enforced');
  const [autoNotarize, setAutoNotarize] = useState(true);
  const [savedMsg, setSavedMsg] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSavedMsg(true);
    setTimeout(() => {
      setSavedMsg(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 p-4">
      <div 
        className="w-full max-w-lg bg-[#181c24] border border-[#3d494c]/60 rounded-xl shadow-2xl p-6 flex flex-col gap-4 text-[#dfe2ee]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#31353e] pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4cd7f6] text-xl">settings</span>
            <h2 className="font-headline-sm text-base font-bold">
              Forensics Engine Configuration
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-[#bcc9cd] hover:text-[#dfe2ee] hover:bg-[#262a33] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-4 text-xs font-body-md">
          {/* Neural Model Engine */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-[#bcc9cd] font-semibold">
              Neural Sequence Carver Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="bg-[#1c2028] border border-[#3d494c]/60 rounded-lg px-3 py-2 text-[#dfe2ee] font-code-sm focus:outline-none focus:border-[#4cd7f6]"
            >
              <option value="ByteLLM-Forensic-7B (fp16)">ByteLLM-Forensic-7B (fp16) - Optimized for NVMe/SATA</option>
              <option value="RecovNet-v4 (Heavy)">RecovNet-v4 (Heavy Multi-pass)</option>
              <option value="MIME-STIX-EntropyFast">MIME-STIX-EntropyFast (High-Throughput)</option>
            </select>
          </div>

          {/* Shannon Entropy Threshold */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between">
              <label className="font-label-md text-[#bcc9cd] font-semibold">
                Shannon Entropy Cutoff Threshold (bits/byte)
              </label>
              <span className="font-code-sm text-[#4cd7f6] font-bold">{entropyThreshold} H-bits</span>
            </div>
            <input
              type="range"
              min="5.0"
              max="8.0"
              step="0.1"
              value={entropyThreshold}
              onChange={(e) => setEntropyThreshold(e.target.value)}
              className="accent-[#4cd7f6] cursor-pointer"
            />
          </div>

          {/* Hardware Bus Policy */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-[#bcc9cd] font-semibold">
              Hardware Bus Ingestion Policy
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setWriteBlockMode('hardware_enforced')}
                className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                  writeBlockMode === 'hardware_enforced'
                    ? 'bg-[#4cd7f6]/10 border-[#4cd7f6] text-[#4cd7f6]'
                    : 'bg-[#1c2028] border-[#31353e] text-[#bcc9cd]'
                }`}
              >
                <div className="font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">lock</span> Hardware Enforced
                </div>
                <div className="text-[0.625rem] text-[#869397] mt-0.5">Strict ISO/IEC 27037 write-block</div>
              </button>
              <button
                type="button"
                onClick={() => setWriteBlockMode('read_write_shadow')}
                className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                  writeBlockMode === 'read_write_shadow'
                    ? 'bg-[#4cd7f6]/10 border-[#4cd7f6] text-[#4cd7f6]'
                    : 'bg-[#1c2028] border-[#31353e] text-[#bcc9cd]'
                }`}
              >
                <div className="font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">tune</span> Shadow Overlay
                </div>
                <div className="text-[0.625rem] text-[#869397] mt-0.5">Copy-on-write memory overlay</div>
              </button>
            </div>
          </div>

          {/* Auto Notary */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-[#1c2028] border border-[#31353e]">
            <div className="flex flex-col">
              <span className="font-semibold text-[#dfe2ee]">Automated RFC 3161 Timestamp Notary</span>
              <span className="text-[0.6875rem] text-[#869397]">
                Stamp all recovered artifacts to local cryptographic ledger
              </span>
            </div>
            <input
              type="checkbox"
              checked={autoNotarize}
              onChange={(e) => setAutoNotarize(e.target.checked)}
              className="accent-[#4cd7f6] h-4 w-4 rounded cursor-pointer"
            />
          </div>
        </div>

        <div className="border-t border-[#31353e] pt-3 flex items-center justify-between">
          <span className="font-code-sm text-[0.6875rem] text-[#4edea3]">
            {savedMsg ? 'Settings updated successfully' : 'Suite v2.4 Engine Active'}
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] font-label-md text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-bold cursor-pointer transition-colors shadow-md"
            >
              Save Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

