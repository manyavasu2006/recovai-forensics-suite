import { useState } from 'react';
import { NavigationTab, Artifact, SystemNotification } from './types';
import { INITIAL_NOTIFICATIONS, INITIAL_ARTIFACTS } from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HexDrawer } from './components/HexDrawer';
import { NotificationsModal } from './components/NotificationsModal';
import { SettingsModal } from './components/SettingsModal';
import { DashboardView } from './views/DashboardView';
import { FragmentReconstructionView } from './views/FragmentReconstructionView';
import { EvidenceIntelligenceView } from './views/EvidenceIntelligenceView';
import { RecoveryReportView } from './views/RecoveryReportView';
import { LocalEvidenceView } from './views/LocalEvidenceView';
import { CaseWorkspace } from './views/CaseWorkspace';
import { downloadSample } from './lib/download';
import { EvidenceIngestionView } from './views/EvidenceIngestionView';

export default function App() {
  const [workspaceMode, setWorkspaceMode] = useState<'single' | 'case'>('case');
  const [currentTab, setCurrentTab] = useState<NavigationTab>('local-evidence');
  const [writeBlockActive, setWriteBlockActive] = useState<boolean>(true);
  const [inspectedArtifact, setInspectedArtifact] = useState<Artifact | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showNewInvestigationConfirm, setShowNewInvestigationConfirm] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleToggleWriteBlock = () => {
    setWriteBlockActive((prev) => {
      const next = !prev;
      showToast(next ? 'Sample write-block enabled (no hardware is connected).' : 'Sample write-block disabled (no hardware state changed).');
      return next;
    });
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All forensic notifications marked as read.');
  };

  const handleClearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleStartNewInvestigation = () => {
    setShowNewInvestigationConfirm(true);
  };

  const confirmNewInvestigation = () => {
    setShowNewInvestigationConfirm(false);
    showToast('Returned to the local evidence workspace. No case files were created.');
    setCurrentTab('local-evidence');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#0f131c] text-[#dfe2ee] font-sans antialiased relative">
      {/* Persistent Left Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        writeBlockActive={writeBlockActive}
        onToggleWriteBlock={handleToggleWriteBlock}
      />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex flex-col min-h-screen">
        {/* Top Header Command Bar */}
        <Header
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          unreadCount={unreadCount}
          isDemo={currentTab !== "local-evidence"}
        />

        {/* Tab View Routing */}
        <main className="w-full pt-28 lg:pt-16 bg-[#0f131c] min-h-screen" id="main-content">
          {currentTab !== 'local-evidence' && (
            <div className="demo-notice px-4 sm:px-6 py-3 text-xs leading-relaxed border-b border-[#ffb95f]/30 bg-[#332818] text-[#ffe0b1]">
              <strong>Simulated case study</strong> · All case records, hardware, AI reconstruction, scores and custody claims below are fictional. No actual forensic recovery or verification occurs in these views.
            </div>
          )}
          <div hidden={currentTab !== 'local-evidence'}>
            <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-6 flex flex-wrap gap-2 items-center">
              <button aria-pressed={workspaceMode === 'case'} onClick={() => setWorkspaceMode('case')} className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${workspaceMode === 'case' ? 'bg-[#4cd7f6] text-[#003640]' : 'border border-[#455565] text-[#dfe2ee]'}`}>Case workbench</button>
              <button aria-pressed={workspaceMode === 'single'} onClick={() => setWorkspaceMode('single')} className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${workspaceMode === 'single' ? 'bg-[#4cd7f6] text-[#003640]' : 'border border-[#455565] text-[#dfe2ee]'}`}>Single file</button>
              {workspaceMode === 'case' && <button className="ml-auto rounded-lg border border-[#455565] px-4 py-2 text-sm cursor-pointer" onClick={() => setCurrentTab('dashboard')}>Explore sample case ↗</button>}
            </div>
            <div hidden={workspaceMode !== 'case'}><CaseWorkspace /></div>
            <div hidden={workspaceMode !== 'single'}><LocalEvidenceView onDemo={() => setCurrentTab('dashboard')} /></div>
          </div>
          {currentTab === 'dashboard' && (
            <DashboardView
              onInspectArtifact={(art) => setInspectedArtifact(art)}
              onNavigateToReconstruction={() => setCurrentTab('fragment-reconstruction')}
              onShowToast={(message) => showToast("Demo: " + message)}
            />
          )}

          {currentTab === 'fragment-reconstruction' && (
            <FragmentReconstructionView onShowToast={(message) => showToast("Demo: " + message)} />
          )}

          {currentTab === 'evidence-intelligence' && (
            <EvidenceIntelligenceView
              onInspectArtifact={(art) => setInspectedArtifact(art)}
              onShowToast={(message) => showToast("Demo: " + message)}
            />
          )}

          {currentTab === 'recovery-report' && (
            <RecoveryReportView
              onShowToast={(message) => showToast("Demo: " + message)}
              onStartNewInvestigation={handleStartNewInvestigation}
            />
          )}

          {currentTab === 'evidence-ingestion' && (
            <EvidenceIngestionView
              onShowToast={(message) => showToast("Demo: " + message)}
              writeBlockActive={writeBlockActive}
              onToggleWriteBlock={handleToggleWriteBlock}
            />
          )}
        </main>
      </div>

      {/* Hex Inspector Drawer */}
      <HexDrawer
        artifact={inspectedArtifact}
        onClose={() => setInspectedArtifact(null)}
        onDeepCarve={(art) => {
          showToast(`Demo: opening fragment reconstruction for ${art.name}.`);
          setInspectedArtifact(null);
          setCurrentTab('fragment-reconstruction');
        }}
        onExportSector={(art) => {
          downloadSample("recovai-demo-artifact.json", art);
          showToast("Downloaded sample artifact metadata (not a sector dump).");
        }}
      />

      {/* Notifications Popover */}
      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onClear={handleClearNotification}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* New Investigation Confirmation Dialog */}
      {showNewInvestigationConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#181c24] border border-[#3d494c]/60 rounded-xl shadow-2xl p-6 flex flex-col gap-4 text-[#dfe2ee]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffb95f] text-2xl">warning</span>
              <h2 className="font-headline-sm text-base font-bold">
                Return to local workspace?
              </h2>
            </div>
            <p className="font-body-md text-xs text-[#bcc9cd] leading-relaxed">
              The sample case is fictional. Return to local inspection without creating or modifying any forensic record.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#31353e]">
              <button
                onClick={() => setShowNewInvestigationConfirm(false)}
                className="px-3 py-1.5 rounded-lg bg-[#1c2028] hover:bg-[#262a33] text-[#dfe2ee] font-label-md text-xs cursor-pointer border border-[#3d494c]/40"
              >
                Cancel
              </button>
              <button
                onClick={confirmNewInvestigation}
                className="px-4 py-1.5 rounded-lg bg-[#4cd7f6] hover:bg-[#acedff] text-[#003640] font-label-md text-xs font-bold cursor-pointer transition-colors shadow-md"
              >
                Open local workspace
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Floating Toast Feedback Banner */}
      {toastMessage && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-lg bg-[#181c24] border border-[#4cd7f6]/60 text-[#dfe2ee] px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <span className="material-symbols-outlined text-[#4cd7f6] text-base">info</span>
          <span className="font-body-md text-xs">{toastMessage}</span>
          <button
            aria-label="Dismiss notification" onClick={() => setToastMessage(null)}
            className="ml-auto text-[#869397] hover:text-[#dfe2ee] p-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xs">close</span>
          </button>
        </div>
      )}
    </div>
  );
}

