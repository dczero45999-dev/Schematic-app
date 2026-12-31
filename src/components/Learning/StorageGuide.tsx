import React, { useState, useMemo } from 'react';
import { Language } from '../../types';
import { EMMC_UFS_DATA, StorageChip } from '../../data/learningData';
import {
  HardDrive,
  Search,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Info,
  Layers,
  Cpu,
  Activity,
} from 'lucide-react';

interface StorageGuideProps {
  lang: Language;
}

export const StorageGuide: React.FC<StorageGuideProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStandard, setSelectedStandard] = useState<'all' | 'eMMC' | 'UFS'>('all');
  const [selectedPackage, setSelectedPackage] = useState<string>('all');

  const filteredChips = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return EMMC_UFS_DATA.filter((chip) => {
      if (selectedStandard !== 'all' && chip.standard !== selectedStandard) return false;
      if (selectedPackage !== 'all' && !chip.supportedPackages.some((p) => p.includes(selectedPackage))) return false;

      if (!q) return true;
      const combined = `${chip.standard} ${chip.generation} ${chip.busType} ${chip.commonBrands.join(' ')} ${chip.supportedPackages.join(' ')}`.toLowerCase();
      return combined.includes(q);
    });
  }, [searchQuery, selectedStandard, selectedPackage]);

  return (
    <div className="space-y-6">
      {/* Search and Filters Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/10 border border-purple-500/40 text-purple-400">
              <HardDrive className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {isMl ? 'eMMC & UFS മെമ്മറി ഐഡന്റിറ്റി ഗൈഡ്' : 'eMMC & UFS Storage Identity Guide'}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'BGA പാക്കേജുകൾ (BGA-153, 221, 254), പിൻഔട്ടുകൾ (CLK, CMD, DAT0, TX/RX), റീഡ്/റൈറ്റ് വേഗത'
                  : 'BGA-153 to BGA-297 package pinouts, bus protocols, health decay diagnostics, and manufacturers'}
              </p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isMl ? 'തിരയുക (eMMC, UFS 3.1, BGA-254)...' : 'Search generation, BGA package...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            {(['all', 'eMMC', 'UFS'] as const).map((std) => (
              <button
                key={std}
                onClick={() => setSelectedStandard(std)}
                className={`px-3 py-1 rounded text-xs font-semibold capitalize transition ${
                  selectedStandard === std
                    ? 'bg-purple-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {std === 'all' ? (isMl ? 'എല്ലാം' : 'All') : std}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['all', 'BGA-153', 'BGA-221', 'BGA-254', 'BGA-297'].map((pkg) => (
              <button
                key={pkg}
                onClick={() => setSelectedPackage(pkg)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                  selectedPackage === pkg
                    ? 'bg-slate-800 text-cyan-300 border border-cyan-500/50'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {pkg === 'all' ? (isMl ? 'എല്ലാ പാക്കേജുകളും' : 'All Packages') : pkg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="space-y-4">
        {filteredChips.map((chip) => (
          <div
            key={chip.id}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4 hover:border-slate-700 transition"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <span
                  className={`p-2 rounded-lg font-black font-mono text-xs ${
                    chip.standard === 'UFS'
                      ? 'bg-indigo-950 text-indigo-300 border border-indigo-700'
                      : 'bg-amber-950 text-amber-300 border border-amber-700'
                  }`}
                >
                  {chip.standard}
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {chip.generation}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {chip.releaseYear} · Bus: {chip.busType}
                  </span>
                </div>
              </div>

              {/* Read / Write Speed badge */}
              <div className="flex items-center gap-3 font-mono text-xs">
                <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-500 block uppercase font-sans">READ SPEED</span>
                  <span className="text-emerald-400 font-bold">{chip.maxReadSpeed}</span>
                </div>
                <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-500 block uppercase font-sans">WRITE SPEED</span>
                  <span className="text-cyan-400 font-bold">{chip.maxWriteSpeed}</span>
                </div>
              </div>
            </div>

            {/* Technical Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400 font-bold block">
                  {isMl ? 'വോൾട്ടേജ് ലൈനുകൾ:' : 'Operating Voltage Rails:'}
                </span>
                <span className="text-slate-200 font-mono">{chip.voltageRails}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400 font-bold block">
                  {isMl ? 'BGA പാക്കേജുകൾ:' : 'Supported BGA Packages:'}
                </span>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {chip.supportedPackages.map((p, idx) => (
                    <span key={idx} className="font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Pinouts Table */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {isMl ? 'പ്രധാന പിൻഔട്ടുകൾ (ISP / പ്രോഗ്രാമിംഗ്):' : 'Key Pinouts & Diagnostic Functions:'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {chip.keyPinouts.map((pin, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                    <span className="font-mono text-cyan-400 font-bold block mb-0.5">{pin.pin}</span>
                    <span className="text-slate-300 text-[11px] leading-tight block">
                      {isMl ? pin.purposeMl : pin.purposeEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Health & Wear Diagnostics */}
            <div className="p-3 rounded-lg bg-purple-950/30 border border-purple-800/60 text-xs text-purple-200 leading-relaxed">
              <strong className="text-white block mb-0.5">
                {isMl ? 'ബോക്സ് ഡയഗ്നോസ്റ്റിക്സ് & ഹെൽത്ത് നിഗമനം:' : 'Programming Box Health Diagnostic:'}
              </strong>
              <p>{isMl ? chip.healthSignsMl : chip.healthSignsEn}</p>
            </div>

            {/* Manufacturers */}
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <span className="font-semibold">{isMl ? 'പ്രധാന നിർമ്മാതാക്കൾ:' : 'Major Manufacturers:'}</span>
              <span className="text-slate-200 font-mono">{chip.commonBrands.join(' · ')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
