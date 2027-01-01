import React, { useState, useEffect } from 'react';
import { Language, DeviceBoard, SparePart, JobSheet, DiagnosticFault, HardwareSolution } from './types';
import {
  getSavedLanguage,
  saveLanguage,
  getBoards,
  saveBoards,
  getSpareParts,
  saveSpareParts,
  getJobSheets,
  saveJobSheets,
  getDiagnosticFaults,
  saveDiagnosticFaults,
  getHardwareSolutions,
  saveHardwareSolutions,
  getLocalStorageUsage,
  clearAllData,
} from './utils/storage';
import { translations } from './i18n/translations';
import { Header, MainTabType } from './components/Header';
import { DiodeView } from './components/DiodeReference/DiodeView';
import { PartsView } from './components/PartsPricing/PartsView';
import { DiagnosticTree } from './components/Diagnostics/DiagnosticTree';
import { JobSheetView } from './components/JobSheets/JobSheetView';
import { RepairGuideView } from './components/RepairGuide/RepairGuideView';
import { UniversalListView } from './components/UniversalList/UniversalListView';
import { HardwareSolutionsView } from './components/HardwareSolutions/HardwareSolutionsView';
import { BrandFaultGuideView } from './components/FaultGuide/BrandFaultGuideView';
import { EasySolutionsView } from './components/EasySolutions/EasySolutionsView';
import { KeypadPhonesView } from './components/KeypadPhones/KeypadPhonesView';
import { ToolsMetersView } from './components/ToolsMeters/ToolsMetersView';
import { PhoneHealthCheckupView } from './components/HealthCheckup/PhoneHealthCheckupView';
import { LearningHubView } from './components/Learning/LearningHubView';
import { LightboxModal } from './components/LightboxModal';
import { SettingsModal } from './components/Settings/SettingsModal';
import { OfflineAiChatDrawer } from './components/OfflineAiChat/OfflineAiChatDrawer';
import { usePWAInstall } from './hooks/usePWAInstall';
import { ShieldCheck, HardDrive, WifiOff } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>(getSavedLanguage());
  const [currentTab, setCurrentTab] = useState<MainTabType>('diode');

  // Application Data States
  const [boards, setBoards] = useState<DeviceBoard[]>([]);
  const [parts, setParts] = useState<SparePart[]>([]);
  const [jobs, setJobs] = useState<JobSheet[]>([]);
  const [faults, setFaults] = useState<DiagnosticFault[]>([]);
  const [solutions, setSolutions] = useState<HardwareSolution[]>([]);
  const [storageUsage, setStorageUsage] = useState<string>('0 KB');

  // Modals
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxTitle, setLightboxTitle] = useState<string | undefined>(undefined);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // PWA install hook
  const { isInstallable, install } = usePWAInstall();

  // Load data on startup
  const reloadData = () => {
    // If bench data clear has not been triggered yet in this browser, perform it once
    if (!localStorage.getItem('fixbench_bench_cleared_v4')) {
      clearAllData();
      localStorage.setItem('fixbench_bench_cleared_v4', 'true');
    }
    setBoards(getBoards());
    setParts(getSpareParts());
    setJobs(getJobSheets());
    setFaults(getDiagnosticFaults());
    setSolutions(getHardwareSolutions());
    const usage = getLocalStorageUsage();
    setStorageUsage(usage.formatted);
  };

  useEffect(() => {
    reloadData();
  }, []);

  // Language toggle handler
  const handleToggleLang = () => {
    const nextLang: Language = lang === 'en' ? 'ml' : 'en';
    setLang(nextLang);
    saveLanguage(nextLang);
  };

  // Open Lightbox
  const handleOpenLightbox = (imageUrl: string, title?: string) => {
    setLightboxImage(imageUrl);
    setLightboxTitle(title);
  };

  const handleCloseLightbox = () => {
    setLightboxImage(null);
    setLightboxTitle(undefined);
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenSettings={() => setIsSettingsOpen(true)}
        storageUsage={storageUsage}
      />

      {/* Main Workbench Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentTab === 'diode' && (
          <DiodeView
            boards={boards}
            onUpdateBoards={(newBoards) => {
              setBoards(newBoards);
              setStorageUsage(getLocalStorageUsage().formatted);
            }}
            lang={lang}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {currentTab === 'universal_list' && (
          <UniversalListView lang={lang} />
        )}

        {currentTab === 'solutions' && (
          <HardwareSolutionsView
            solutions={solutions}
            onUpdateSolutions={(newSols) => {
              setSolutions(newSols);
              setStorageUsage(getLocalStorageUsage().formatted);
            }}
            lang={lang}
            onOpenLightbox={handleOpenLightbox}
            onNavigateToFaultGuide={() => setCurrentTab('fault_guide')}
          />
        )}

        {currentTab === 'fault_guide' && (
          <BrandFaultGuideView lang={lang} />
        )}

        {currentTab === 'easy_solutions' && (
          <EasySolutionsView lang={lang} />
        )}

        {currentTab === 'keypad' && (
          <KeypadPhonesView lang={lang} />
        )}

        {currentTab === 'tools' && (
          <ToolsMetersView lang={lang} />
        )}

        {currentTab === 'health' && (
          <PhoneHealthCheckupView lang={lang} />
        )}

        {currentTab === 'learning' && (
          <LearningHubView lang={lang} />
        )}

        {currentTab === 'guide' && (
          <RepairGuideView lang={lang} />
        )}

        {currentTab === 'parts' && (
          <PartsView
            parts={parts}
            onUpdateParts={(newParts) => {
              setParts(newParts);
              setStorageUsage(getLocalStorageUsage().formatted);
            }}
            lang={lang}
          />
        )}

        {currentTab === 'diagnostics' && (
          <DiagnosticTree
            faults={faults}
            onUpdateFaults={(newFaults) => {
              setFaults(newFaults);
              setStorageUsage(getLocalStorageUsage().formatted);
            }}
            lang={lang}
          />
        )}

        {currentTab === 'jobs' && (
          <JobSheetView
            jobs={jobs}
            onUpdateJobs={(newJobs) => {
              setJobs(newJobs);
              setStorageUsage(getLocalStorageUsage().formatted);
            }}
            lang={lang}
            onOpenLightbox={handleOpenLightbox}
          />
        )}
      </main>

      {/* Bottom Bench Offline Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-400 font-mono">
              FixBench Microscope Workstation · {t.offlineReady}
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 font-mono">
            <span className="flex items-center gap-1">
              <HardDrive className="w-3.5 h-3.5 text-slate-400" />
              100% Offline LocalStorage ({storageUsage})
            </span>
            <span>·</span>
            <span>Zero-Cloud Privacy</span>
          </div>
        </div>
      </footer>

      {/* Global Microscope Lightbox Modal */}
      <LightboxModal
        imageUrl={lightboxImage}
        title={lightboxTitle}
        onClose={handleCloseLightbox}
      />

      {/* Settings & Backup Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => {
          setIsSettingsOpen(false);
          reloadData();
        }}
        lang={lang}
        onDataReload={reloadData}
        onInstallPWA={install}
        isInstallable={isInstallable}
      />

      {/* Floating Offline AI Repair Chatbot Assistant */}
      <OfflineAiChatDrawer
        lang={lang}
        onNavigateToTab={(tab) => setCurrentTab(tab as MainTabType)}
      />
    </div>
  );
}
