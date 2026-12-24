import React from 'react';

interface HeaderProps {
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  unreadCount: number;
  isDemo: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenNotifications,
  onOpenSettings,
  unreadCount,
  isDemo,
}) => {
  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-[#0f131c]/85 backdrop-blur-xl border-b border-[#3d494c]/30 z-40 flex items-center justify-between px-3 sm:px-6">
      {/* Left items: Case identifier & status */}
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-2 font-code-md text-xs">
          <span className="px-2 py-0.5 rounded bg-[#262a33] border border-[#3d494c]/40 text-[#dfe2ee] font-bold tracking-wide">
            RecovAI
          </span>
          <span className="hidden xl:inline text-[#bcc9cd] text-[0.6875rem] bg-[#181c24] px-2 py-0.5 rounded border border-[#3d494c]/20">
            {isDemo ? "SAMPLE CASE · CASE-0427" : "LOCAL INSPECTION"}
          </span>
        </div>

        <div className="h-4 w-px bg-[#3d494c]/40"></div>

        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#4edea3] animate-ping"></span>
          <span className="px-2 py-0.5 rounded bg-[#4edea3]/10 border border-[#4edea3]/30 font-code-sm text-[0.6875rem] text-[#4edea3] font-medium tracking-wide uppercase">
            {isDemo ? "Simulated case" : "Local workspace"}
          </span>
        </div>
      </div>

      {/* Right items: Integrity, Notifications, Settings, Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        <div className={isDemo ? "hidden 2xl:flex items-center gap-4 text-[0.6875rem] font-code-sm border-r border-[#3d494c]/30 pr-4" : "hidden"}>
          <div className="flex items-center gap-1.5">
            <span className="text-[#869397]">INTEGRITY:</span>
            <span className="text-[#ffb95f] font-bold">SAMPLE DATA</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#869397]">CUSTODY:</span>
            <span className="text-[#4edea3] font-bold">SIMULATED</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative p-2 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#bcc9cd] hover:text-[#dfe2ee] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-[#ffb4ab] text-[#690005] rounded-full font-code-sm text-[0.625rem] flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {/* System Settings Button */}
          <button
            onClick={onOpenSettings}
            aria-label="System Settings"
            className="p-2 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#bcc9cd] hover:text-[#dfe2ee] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">settings</span>
          </button>
        </div>

        <div className="h-6 w-px bg-[#3d494c]/40"></div>

        {/* Investigator Profile */}
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="hidden sm:flex w-8 h-8 rounded-full bg-[#262a33] text-[#4cd7f6] items-center justify-center font-semibold text-xs">DV</div>
          <div className="hidden md:flex flex-col text-left">
            <span className="font-label-md text-xs text-[#dfe2ee] font-semibold leading-tight">
              {isDemo ? "Sample analyst" : "Evidence workspace"}
            </span>
            <span className="font-code-sm text-[0.6875rem] text-[#4cd7f6] leading-tight">
              {isDemo ? "Demo persona" : "Browser only"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

