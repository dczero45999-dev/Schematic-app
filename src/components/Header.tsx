import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  Activity,
  Tag,
  CheckSquare,
  Wrench,
  Settings,
  Download,
  Globe,
  HardDrive,
  Info,
  BookOpen,
  Sliders,
  Cpu,
  Layers,
  Smartphone,
  Sparkles,
  GraduationCap,
  Folder,
  AlertOctagon,
} from 'lucide-react';

export type MainTabType =
  | 'diode'
  | 'universal_list'
  | 'solutions'
  | 'fault_guide'
  | 'easy_solutions'
  | 'keypad'
  | 'tools'
  | 'health'
  | 'learning'
  | 'guide'
  | 'parts'
  | 'diagnostics'
  | 'jobs';

interface HeaderProps {
  currentTab: MainTabType;
  onSelectTab: (tab: MainTabType) => void;
  lang: Language;
  onToggleLang: () => void;
  onOpenSettings: () => void;
  storageUsage: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  lang,
  onToggleLang,
  onOpenSettings,
  storageUsage,
}) => {
  const t = translations[lang];
  const { isInstallable, isInstalled, install } = usePWAInstall();

  const tabs = [
    { id: 'diode', label: t.navDiode, icon: Layers },
    { id: 'universal_list', label: t.navUniversalList, icon: Folder },
    { id: 'solutions', label: t.navSolutions, icon: Cpu },
    { id: 'fault_guide', label: t.navFaultGuide, icon: AlertOctagon },
    { id: 'easy_solutions', label: t.navEasySolutions, icon: Sparkles },
    { id: 'keypad', label: t.navKeypad, icon: Smartphone },
    { id: 'tools', label: t.navTools, icon: Sliders },
    { id: 'health', label: t.navHealth, icon: Activity },
    { id: 'learning', label: t.navLearning, icon: GraduationCap },
    { id: 'guide', label: t.navGuide, icon: BookOpen },
    { id: 'parts', label: t.navParts, icon: Tag },
    { id: 'diagnostics', label: t.navDiagnostics, icon: CheckSquare },
    { id: 'jobs', label: t.navJobs, icon: Wrench },
  ] as const;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-rose-600 to-amber-600 p-0.5 shadow-lg shadow-red-600/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                </svg>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-white text-base tracking-tight leading-none">
                  {lang === 'ml' ? 'മാസ്റ്റർ സ്കീമാറ്റിക്സ്' : 'Master Schematics'}
                </h1>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-950/80 border border-red-700/80 text-red-400 font-semibold tracking-wider uppercase">
                  MST v2.4
                </span>
                <span className="hidden md:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                  FixBench Pro
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block truncate mt-0.5">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Right Action Controls: PWA Install, Language Toggle (EN / മ), Settings */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Bilingual Toggle Button (EN / മ) */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-700/80 text-slate-200 text-xs font-bold transition shadow-sm"
              title="Switch language / ഭാഷ മാറ്റുക"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === 'en' ? 'EN / മ' : 'മ / EN'}</span>
            </button>

            {/* PWA Install Button (Chromium / Android) */}
            {isInstallable && !isInstalled && (
              <button
                onClick={install}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white text-xs font-semibold shadow-md transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}



            {/* Settings Trigger with storage indicator */}
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-700/80 text-slate-300 hover:text-white text-xs font-medium transition"
              title={t.navSettings}
            >
              <Settings className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">{storageUsage}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-1 overflow-x-auto py-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none border-t border-slate-800/60">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-emerald-500/10 text-cyan-300 border border-cyan-500/50 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-cyan-400' : 'text-slate-500'
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>


    </header>
  );
};
