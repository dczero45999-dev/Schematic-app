import React, { useRef, useState, useEffect } from 'react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import {
  getLocalStorageUsage,
  exportBackupJSON,
  importBackupJSON,
  resetFactoryData,
  clearAllData,
} from '../../utils/storage';
import {
  X,
  Download,
  Upload,
  RotateCcw,
  HardDrive,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Trash2,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onDataReload: () => void;
  onInstallPWA?: () => void;
  isInstallable?: boolean;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  lang,
  onDataReload,
  onInstallPWA,
  isInstallable,
}) => {
  const t = translations[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [usage, setUsage] = useState({ bytes: 0, formatted: '0 KB', percentage: 0 });
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setUsage(getLocalStorageUsage());
      setStatusMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleExport = () => {
    exportBackupJSON();
    setStatusMsg({ type: 'success', text: 'Backup downloaded successfully!' });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importBackupJSON(file);
      onDataReload();
      setUsage(getLocalStorageUsage());
      setStatusMsg({ type: 'success', text: t.importSuccess });
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'error', text: t.importError });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleResetDefaults = () => {
    if (!window.confirm(t.resetConfirm)) return;
    resetFactoryData();
    onDataReload();
    setUsage(getLocalStorageUsage());
    setStatusMsg({ type: 'success', text: 'Factory reference data restored!' });
  };

  const handleClearAll = () => {
    if (!window.confirm(t.clearConfirm)) return;
    clearAllData();
    onDataReload();
    setUsage(getLocalStorageUsage());
    setStatusMsg({
      type: 'success',
      text: lang === 'ml' ? 'എല്ലാ ബെഞ്ച് ഡാറ്റയും (ജോബുകൾ, പാർട്സ്, അളവുകൾ) വിജയകരമായി മായ്ച്ചു.' : 'All bench data (jobs, parts, measurements) cleared successfully.',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800 text-cyan-400">
              <HardDrive className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">{t.settingsTitle}</h3>
              <p className="text-xs text-slate-400">{t.settingsSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 overflow-y-auto text-xs">
          {/* Status notification */}
          {statusMsg && (
            <div
              className={`p-3 rounded-xl flex items-center gap-2 font-medium ${
                statusMsg.type === 'success'
                  ? 'bg-emerald-950/60 border border-emerald-700 text-emerald-300'
                  : 'bg-red-950/60 border border-red-700 text-red-300'
              }`}
            >
              {statusMsg.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* Local Storage Quota Meter */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-cyan-400" />
                {t.storageUsed}
              </span>
              <span className="font-mono text-cyan-400 font-bold">
                {usage.formatted} / ~5.0 MB ({usage.percentage}%)
              </span>
            </div>

            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  usage.percentage > 80
                    ? 'bg-red-500'
                    : usage.percentage > 50
                    ? 'bg-amber-500'
                    : 'bg-cyan-500'
                }`}
                style={{ width: `${Math.max(2, usage.percentage)}%` }}
              />
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
              {t.storageInfo}
            </p>
          </div>

          {/* Backup & Restore Action Buttons */}
          <div className="space-y-2.5">
            <span className="font-semibold text-slate-300 block uppercase tracking-wider text-[11px]">
              JSON Data Management
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-2 p-3 bg-slate-800 hover:bg-slate-750 text-slate-100 border border-slate-700 rounded-xl font-medium transition shadow-sm"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>{t.exportBackup}</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 p-3 bg-slate-800 hover:bg-slate-750 text-slate-100 border border-slate-700 rounded-xl font-medium transition shadow-sm"
              >
                <Upload className="w-4 h-4 text-emerald-400" />
                <span>{t.importBackup}</span>
              </button>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
          </div>

          {/* PWA Installation Card */}
          <div className="bg-gradient-to-r from-slate-950 to-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
            <div>
              <span className="font-bold text-white flex items-center gap-1.5 text-xs">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                {t.installApp}
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {t.installDescription}
              </p>
            </div>

            {onInstallPWA && isInstallable && (
              <button
                onClick={onInstallPWA}
                className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg shadow whitespace-nowrap"
              >
                Install
              </button>
            )}
          </div>

          {/* Reset / Clear Data */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <span className="font-semibold text-slate-400 block uppercase tracking-wider text-[11px]">
              Reset Options
            </span>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleResetDefaults}
                className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-lg transition text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.resetSampleData}</span>
              </button>

              <button
                onClick={handleClearAll}
                className="flex items-center justify-center gap-1.5 px-3 py-2 bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 text-red-300 rounded-lg transition text-xs"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                <span>{t.clearAll}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
