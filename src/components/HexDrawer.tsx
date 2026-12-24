import React, { useState } from 'react';
import { Artifact } from '../types';

interface HexDrawerProps {
  artifact: Artifact | null;
  onClose: () => void;
  onDeepCarve: (artifact: Artifact) => void;
  onExportSector: (artifact: Artifact) => void;
}

export const HexDrawer: React.FC<HexDrawerProps> = ({
  artifact,
  onClose,
  onDeepCarve,
  onExportSector,
}) => {
  const [copied, setCopied] = useState(false);

  if (!artifact) return null;

  const hexLines = [
    { offset: '00000000', hex: '25 50 44 46  2d 31 2e 37  0a 25 e2 e3  cf d3 0a 31', ascii: '|%PDF-1.7.%....1|', highlight: 'primary' },
    { offset: '00000010', hex: '30 20 30 20  6f 62 6a 0a  3c 3c 2f 4c  69 6e 65 61', ascii: '|0 0 obj.<< /Linea|' },
    { offset: '00000020', hex: '72 69 7a 65  64 20 31 2f  4c 20 31 30  34 38 35 37', ascii: '|rized 1/L 104857|' },
    { offset: '00000030', hex: '36 2f 4f 20  31 32 2f 45  20 31 30 32  34 30 30 2f', ascii: '|6/O 12/E 102400/|', highlight: 'tertiary' },
    { offset: '00000040', hex: '73 74 72 65  61 6d 0d 0a  78 9c 5d 8f  cd 6e 1c 37', ascii: '|stream..x.]..n.7|' },
    { offset: '00000050', hex: '14 c7 7f 45  08 19 d2 21  90 28 a1 10  0b c4 58 19', ascii: '|...E...!.(....X.|', highlight: 'secondary' },
  ];

  const handleCopyHex = () => {
    const text = hexLines.map(l => `${l.offset}  ${l.hex}  ${l.ascii}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-4 right-4 w-[min(420px,calc(100vw-2rem))] bg-[#262a33] rounded-xl shadow-2xl border border-[#3d494c]/50 p-4 flex flex-col gap-3 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-[#31353e] pb-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="material-symbols-outlined text-[#4cd7f6] text-sm">terminal</span>
          <span className="font-code-sm text-xs font-bold text-[#dfe2ee] truncate" title={artifact.name}>
            {artifact.name}
          </span>
        </div>
        <button
          aria-label="Close sample hex inspector" onClick={onClose}
          className="p-1 hover:bg-[#1c2028] text-[#bcc9cd] hover:text-[#dfe2ee] rounded transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>
      </div>

      {/* Meta info */}
      <div className="flex items-center justify-between text-[0.6875rem] font-code-sm">
        <span className="text-[#bcc9cd]">
          Offset: <strong className="text-[#4cd7f6] font-mono">{artifact.offset}</strong>
        </span>
        <span className="text-[#4edea3] flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">verified</span> Sample bytes
        </span>
      </div>

      {/* Raw Hex Snippet View */}
      <div className="relative bg-[#0a0e16] p-2.5 rounded font-mono text-[0.625rem] text-[#bcc9cd] leading-relaxed select-all border border-[#31353e]/60">
        <button
          onClick={handleCopyHex}
          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-[#1c2028] hover:bg-[#262a33] text-[0.5625rem] text-[#dfe2ee] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[10px]">{copied ? 'check' : 'content_copy'}</span>
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>

        {hexLines.map((line, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="text-[#869397]">{line.offset}</span>
            <span
              className={
                line.highlight === 'primary'
                  ? 'text-[#4cd7f6] font-semibold'
                  : line.highlight === 'tertiary'
                  ? 'text-[#ffb95f]'
                  : line.highlight === 'secondary'
                  ? 'text-[#4edea3]'
                  : 'text-[#bcc9cd]'
              }
            >
              {line.hex}
            </span>
            <span className="text-[#869397]">{line.ascii}</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          onClick={() => onExportSector(artifact)}
          className="px-2.5 py-1.5 rounded bg-[#1c2028] hover:bg-[#31353e] text-[#dfe2ee] font-label-md text-xs transition-colors cursor-pointer"
        >
          Export Sector
        </button>
        <button
          onClick={() => onDeepCarve(artifact)}
          className="px-3 py-1.5 rounded bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-bold transition-colors cursor-pointer shadow-md"
        >
          Deep Carve
        </button>
      </div>
    </div>
  );
};

