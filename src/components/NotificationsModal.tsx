import React from 'react';
import { SystemNotification } from '../types';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: SystemNotification[];
  onMarkAllRead: () => void;
  onClear: (id: string) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onClear,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end pt-18 pr-6 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="w-96 bg-[#181c24] border border-[#3d494c]/60 rounded-xl shadow-2xl p-4 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#31353e] pb-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4cd7f6] text-lg">notifications</span>
            <h3 className="font-headline-sm text-sm font-bold text-[#dfe2ee]">
              Forensic Event Stream
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-[0.6875rem] font-code-sm text-[#4cd7f6] hover:underline cursor-pointer"
            >
              Mark read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-[#bcc9cd] hover:text-[#dfe2ee] hover:bg-[#262a33] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 max-h-80 overflow-y-auto pr-1">
          {notifications.length === 0 ? (
            <div className="text-center py-6 text-xs text-[#869397]">
              No active forensic notifications.
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`p-2.5 rounded-lg border transition-colors flex items-start justify-between gap-2 ${
                  n.read
                    ? 'bg-[#1c2028]/50 border-[#31353e]/40 opacity-70'
                    : 'bg-[#1c2028] border-[#3d494c]/60'
                }`}
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        n.level === 'success'
                          ? 'bg-[#4edea3]'
                          : n.level === 'warning'
                          ? 'bg-[#ffb95f]'
                          : n.level === 'error'
                          ? 'bg-[#ffb4ab]'
                          : 'bg-[#4cd7f6]'
                      }`}
                    ></span>
                    <span className="font-label-md text-xs font-semibold text-[#dfe2ee]">
                      {n.title}
                    </span>
                  </div>
                  <p className="text-[0.6875rem] text-[#bcc9cd] leading-tight mt-0.5">
                    {n.message}
                  </p>
                  <span className="text-[0.5625rem] font-code-sm text-[#869397] mt-1">
                    {n.timestamp}
                  </span>
                </div>
                <button
                  onClick={() => onClear(n.id)}
                  className="text-[#869397] hover:text-[#ffb4ab] p-0.5 rounded cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xs">close</span>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#31353e] pt-2 flex items-center justify-between text-[0.6875rem] font-code-sm text-[#869397]">
          <span>Audit Log Target: /var/log/recovai_cirt.log</span>
          <span className="text-[#4edea3]">LIVE SYNC</span>
        </div>
      </div>
    </div>
  );
};

