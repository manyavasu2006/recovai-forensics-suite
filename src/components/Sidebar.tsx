import React from 'react';
import { NavigationTab } from '../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  writeBlockActive: boolean;
  onToggleWriteBlock: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabChange,
  writeBlockActive,
  onToggleWriteBlock,
}) => {
  const navItems: { id: NavigationTab; label: string; icon: string }[] = [
    { id: 'local-evidence', label: 'Local Evidence', icon: 'fingerprint' },
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'evidence-ingestion', label: 'Evidence Ingestion', icon: 'storage' },
    { id: 'fragment-reconstruction', label: 'Fragment Reconstruction', icon: 'hub' },
    { id: 'evidence-intelligence', label: 'Evidence Intelligence', icon: 'auto_awesome' },
    { id: 'recovery-report', label: 'Recovery Report', icon: 'assignment' },
  ];

  return (
    <aside className="fixed left-0 top-16 lg:top-0 h-12 lg:h-screen w-full lg:w-72 bg-[#0a0e16] z-50 flex flex-col justify-between border-r border-[#3d494c]/30 select-none">
      <div className="flex flex-col">
        {/* Brand Header */}
        <div className="hidden lg:flex h-16 px-4 items-center gap-2 border-b border-[#3d494c]/20 bg-[#181c24]/40">
          <div aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#4cd7f6]/40 bg-[#4cd7f6]/10 text-[#4cd7f6]"><span className="material-symbols-outlined text-2xl">fingerprint</span></div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-headline-sm text-base text-[#dfe2ee] tracking-tight font-bold">
                RecovAI
              </span>
              <span className="px-1 py-0.5 rounded text-[0.625rem] font-code-sm bg-[#4cd7f6]/10 text-[#4cd7f6] border border-[#4cd7f6]/30 font-bold">
                LAB
              </span>
            </div>
            <span className="font-code-sm text-[0.6875rem] text-[#bcc9cd]/70 tracking-wider uppercase">
              Forensics Suite v1.1
            </span>
          </div>
        </div>

        {/* Section Header */}
        <div className="hidden lg:block px-3 py-2">
          <span className="font-label-sm text-[0.6875rem] text-[#869397] uppercase tracking-wider px-1">
            Workspace
          </span>
        </div>

        {/* Navigation items */}
        <nav aria-label="Workspace" className="flex lg:flex-col gap-0.5 px-2 overflow-x-auto h-12 lg:h-auto items-center lg:items-stretch">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
                className={`flex shrink-0 whitespace-nowrap items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-all ${
                  isActive
                    ? 'bg-[#262a33] text-[#4cd7f6] border-l-2 border-[#4cd7f6] font-bold shadow-sm'
                    : 'text-[#bcc9cd] hover:bg-[#1c2028] hover:text-[#dfe2ee]'
                }`}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-lg">{item.icon}</span>
                <span className="font-label-md text-xs">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sample hardware bus Footer Panel */}
      {currentTab !== "local-evidence" && (
      <div className="hidden lg:flex p-3 m-3 rounded-xl bg-[#181c24] border border-[#3d494c]/30 flex-col gap-2 shadow-inner">
        <div className="flex items-center justify-between border-b border-[#3d494c]/20 pb-1.5">
          <span className="font-label-sm text-[0.6875rem] uppercase tracking-wider text-[#869397]">
            Sample hardware bus
          </span>
          <button
            onClick={onToggleWriteBlock}
            title={writeBlockActive ? 'Write-Block Engaged (Read-Only Target)' : 'Write-Block Disengaged'}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded border transition-colors cursor-pointer ${
              writeBlockActive
                ? 'bg-[#4edea3]/10 border-[#4edea3]/30 text-[#4edea3]'
                : 'bg-[#ffb4ab]/10 border-[#ffb4ab]/30 text-[#ffb4ab]'
            }`}
          >
            <span className="material-symbols-outlined text-xs">
              {writeBlockActive ? 'lock' : 'lock_open'}
            </span>
            <span className="font-code-sm text-[0.6875rem] font-medium uppercase">
              {writeBlockActive ? 'Write-Block' : 'Unlocked'}
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="font-body-sm text-xs text-[#bcc9cd] flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4edea3] animate-pulse"></span>
              Host Node
            </span>
            <span className="font-code-sm text-[0.6875rem] text-[#4edea3] font-medium">DEMO</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body-sm text-xs text-[#bcc9cd] flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4cd7f6]"></span>
              Simulated carver
            </span>
            <span className="font-code-sm text-[0.6875rem] text-[#4cd7f6] font-medium">DEMO</span>
          </div>
        </div>

        <div className="flex flex-col gap-1 pt-1">
          <div className="flex items-center justify-between font-code-sm text-[0.6875rem]">
            <span className="text-[#bcc9cd]">SATA/NVMe Pool</span>
            <span className="text-[#dfe2ee] font-semibold">68%</span>
          </div>
          <div className="w-full h-1.5 bg-[#31353e] rounded-full overflow-hidden">
            <div className="h-full bg-[#4cd7f6] rounded-full" style={{ width: '68%' }}></div>
          </div>
        </div>
      </div>
      )}
    </aside>
  );
};

