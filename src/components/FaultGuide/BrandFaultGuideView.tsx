import React, { useState, useMemo, useEffect } from 'react';
import { FaultSolutionEntry, Language } from '../../types';
import {
  getStoredFaultSolutions,
  saveStoredFaultSolutions,
  INITIAL_FAULT_SOLUTIONS,
} from '../../data/faultSolutionsData';
import { BrandBadge } from '../BrandLogos';
import {
  Search,
  Plus,
  Trash2,
  Edit2,
  Copy,
  Check,
  Share2,
  AlertOctagon,
  ShieldAlert,
  Zap,
  Activity,
  Cpu,
  Layers,
  Smartphone,
  Wrench,
  CheckCircle2,
  RotateCcw,
  SlidersHorizontal,
  X,
  ExternalLink,
} from 'lucide-react';

interface BrandFaultGuideViewProps {
  lang: Language;
}

export const BrandFaultGuideView: React.FC<BrandFaultGuideViewProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  const [entries, setEntries] = useState<FaultSolutionEntry[]>(() => getStoredFaultSolutions());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Android' | 'Keypad'>('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  // Modal State for Adding / Editing Faults
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formBrand, setFormBrand] = useState('Vivo / iQOO');
  const [formCategory, setFormCategory] = useState<'Android' | 'Keypad'>('Android');
  const [formSeverity, setFormSeverity] = useState<'Level 1 - Basic' | 'Level 2 - Hardware' | 'Level 3 - Chip-Level'>('Level 3 - Chip-Level');
  const [formModels, setFormModels] = useState('');
  const [formComplaint, setFormComplaint] = useState('');
  const [formLikelyCause, setFormLikelyCause] = useState('');
  const [formSolutionSteps, setFormSolutionSteps] = useState('');
  const [formCheckPoints, setFormCheckPoints] = useState('');

  // Persist entries on change
  const updateEntries = (newEntries: FaultSolutionEntry[]) => {
    setEntries(newEntries);
    saveStoredFaultSolutions(newEntries);
  };

  const brandOptions = [
    'All',
    'Vivo / iQOO',
    'Xiaomi / Redmi / POCO',
    'Samsung',
    'Realme / Oppo / OnePlus',
    'Motorola / Transsion',
    'Google Pixel',
    'Sony Xperia',
    'Nothing / CMF',
    'Huawei / Honor',
    'Keypad Phones',
  ];

  const severityOptions = [
    { key: 'All', label: isMl ? 'എല്ലാ ലെവലുകളും' : 'All Severities' },
    { key: 'Level 1 - Basic', label: isMl ? 'ലെവൽ 1 - ബേസിക്' : 'Level 1 - Basic' },
    { key: 'Level 2 - Hardware', label: isMl ? 'ലെവൽ 2 - ഹാർഡ്‌വെയർ' : 'Level 2 - Hardware' },
    { key: 'Level 3 - Chip-Level', label: isMl ? 'ലെവൽ 3 - ചിപ്പ്-ലെവൽ' : 'Level 3 - Chip-Level' },
  ];

  // Filtering
  const filteredEntries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return entries.filter((item) => {
      // 1. Category Filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // 2. Brand Filter
      if (selectedBrand !== 'All') {
        const matchesBrand =
          item.brand === selectedBrand ||
          item.brand.toLowerCase().includes(selectedBrand.toLowerCase()) ||
          (selectedBrand === 'Motorola / Transsion' &&
            (item.brand.toLowerCase().includes('motorola') ||
              item.brand.toLowerCase().includes('infinix') ||
              item.brand.toLowerCase().includes('tecno')));
        if (!matchesBrand) return false;
      }

      // 3. Severity Filter
      if (selectedSeverity !== 'All' && item.severity !== selectedSeverity) {
        return false;
      }

      // 4. Search Filter
      if (!q) return true;

      const searchableText = [
        item.complaint,
        item.models,
        item.likelyCause,
        item.checkPoints,
        item.brand,
        ...item.solutionSteps,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(q);
    });
  }, [entries, selectedCategory, selectedBrand, selectedSeverity, searchQuery]);

  // Statistics
  const stats = useMemo(() => {
    const total = entries.length;
    const chipLevelCount = entries.filter((e) => e.severity === 'Level 3 - Chip-Level').length;
    const hardwareCount = entries.filter((e) => e.severity === 'Level 2 - Hardware').length;
    const basicCount = entries.filter((e) => e.severity === 'Level 1 - Basic').length;
    return { total, chipLevelCount, hardwareCount, basicCount };
  }, [entries]);

  // Copy to clipboard
  const handleCopy = (item: FaultSolutionEntry) => {
    const text = `🔧 ${item.brand} | ${item.models}\n⚠️ ${item.complaint}\n⚡ Severity: ${item.severity}\n🔍 Likely Cause: ${item.likelyCause}\n📍 Test Lines: ${item.checkPoints}\n\n🛠️ Solution Steps:\n${item.solutionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n- Master Schematics Tool`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // WhatsApp share
  const handleWhatsApp = (item: FaultSolutionEntry) => {
    const text = `*FixBench / Master Schematics Fault Guide*\n\n📱 *Brand:* ${item.brand}\n📟 *Models:* ${item.models}\n⚠️ *Fault:* ${item.complaint}\n🏷️ *Severity:* ${item.severity}\n\n🔍 *Likely Cause:* ${item.likelyCause}\n📍 *Check Points:* ${item.checkPoints}\n\n🛠️ *Steps:*\n${item.solutionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormBrand('Vivo / iQOO');
    setFormCategory('Android');
    setFormSeverity('Level 3 - Chip-Level');
    setFormModels('');
    setFormComplaint('');
    setFormLikelyCause('');
    setFormSolutionSteps('');
    setFormCheckPoints('');
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (item: FaultSolutionEntry) => {
    setEditingId(item.id);
    setFormBrand(item.brand);
    setFormCategory(item.category);
    setFormSeverity(item.severity);
    setFormModels(item.models);
    setFormComplaint(item.complaint);
    setFormLikelyCause(item.likelyCause);
    setFormSolutionSteps(item.solutionSteps.join('\n'));
    setFormCheckPoints(item.checkPoints);
    setIsModalOpen(true);
  };

  // Save Modal Form
  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formComplaint.trim() || !formModels.trim()) return;

    const steps = formSolutionSteps
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (editingId) {
      const updated = entries.map((item) => {
        if (item.id !== editingId) return item;
        return {
          ...item,
          brand: formBrand,
          category: formCategory,
          severity: formSeverity,
          models: formModels.trim(),
          complaint: formComplaint.trim(),
          likelyCause: formLikelyCause.trim(),
          solutionSteps: steps.length > 0 ? steps : ['Inspect board and verify continuity.'],
          checkPoints: formCheckPoints.trim() || 'VBAT, VBUS, Diode GR',
        };
      });
      updateEntries(updated);
    } else {
      const newEntry: FaultSolutionEntry = {
        id: `custom-flt-${Date.now()}`,
        brand: formBrand,
        category: formCategory,
        severity: formSeverity,
        models: formModels.trim(),
        complaint: formComplaint.trim(),
        likelyCause: formLikelyCause.trim() || 'Hardware component failure or open rail.',
        solutionSteps: steps.length > 0 ? steps : ['Inspect board under microscope.'],
        checkPoints: formCheckPoints.trim() || 'VBAT, VPH_PWR, Diode Drop',
      };
      updateEntries([newEntry, ...entries]);
    }

    setIsModalOpen(false);
  };

  // Delete Entry
  const handleDelete = (id: string) => {
    if (!window.confirm(isMl ? 'ഈ ഗൈഡ് ഒഴിവാക്കണോ?' : 'Delete this fault guide entry?')) return;
    const remaining = entries.filter((e) => e.id !== id);
    updateEntries(remaining);
  };

  // Reset to initial entries
  const handleResetDefaults = () => {
    if (!window.confirm(isMl ? 'ഡിഫോൾട്ട് ഗൈഡുകൾ പുനഃസ്ഥാപിക്കണോ?' : 'Restore default fault solutions?')) return;
    updateEntries(INITIAL_FAULT_SOLUTIONS);
  };

  const toggleStep = (stepKey: string) => {
    setCheckedSteps((prev) => ({
      ...prev,
      [stepKey]: !prev[stepKey],
    }));
  };

  return (
    <div className="space-y-5">
      {/* Top Banner & Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-rose-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-rose-950 to-red-900 border border-rose-700/80 text-rose-400 shadow-md">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-black text-white tracking-tight">
                  {isMl ? 'ബ്രാൻഡ്-വൈസ് ഫോൾട്ട് & സൊല്യൂഷൻ ഗൈഡ്' : 'Brand-wise Fault & Solution Guide'}
                </h2>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-rose-950/80 border border-rose-700/80 text-rose-400">
                  Chip-Level Diagnostic
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-800 text-slate-300">
                  Android & Keypad
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                {isMl
                  ? 'ബ്രാൻഡ് തിരിച്ചുള്ള മോഡൽ-സ്പെസിഫിക് തകരാറുകൾ, ചിപ്പ്-ലെവൽ റീബാളിംഗ് പ്രോട്ടോക്കോളുകൾ, ലൈൻ പരിശോധനകൾ (BAT_ID, VPH_PWR, BSI, PMIC 9008).'
                  : 'Model-specific complaints, chip-level reballing workflows, error codes, and exact multimeter test points (BAT_ID, VPH_PWR, BSI, Qualcomm 9008).'}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold shadow-md shadow-rose-900/40 transition active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{isMl ? 'പുതിയ സൊല്യൂഷൻ ചേർക്കുക' : '+ Add Fault Guide'}</span>
            </button>

            <button
              onClick={handleResetDefaults}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-amber-400 border border-slate-700 transition"
              title={isMl ? 'ഡിഫോൾട്ട് പുനഃസ്ഥാപിക്കുക' : 'Reset to initial fault guides'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Statistics Metric Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-slate-800/80">
          <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400">{isMl ? 'ആകെ ഗൈഡുകൾ' : 'Total Guides'}</span>
            <span className="font-mono font-bold text-white text-sm">{stats.total}</span>
          </div>

          <div className="bg-slate-950/70 p-2.5 rounded-xl border border-rose-950/80 flex items-center justify-between">
            <span className="text-[11px] font-medium text-rose-300 flex items-center gap-1">
              <Zap className="w-3 h-3 text-rose-400" />
              {isMl ? 'ചിപ്പ്-ലെവൽ (L3)' : 'Chip-Level (L3)'}
            </span>
            <span className="font-mono font-bold text-rose-400 text-sm">{stats.chipLevelCount}</span>
          </div>

          <div className="bg-slate-950/70 p-2.5 rounded-xl border border-amber-950/80 flex items-center justify-between">
            <span className="text-[11px] font-medium text-amber-300 flex items-center gap-1">
              <Wrench className="w-3 h-3 text-amber-400" />
              {isMl ? 'ഹാർഡ്‌വെയർ (L2)' : 'Hardware (L2)'}
            </span>
            <span className="font-mono font-bold text-amber-400 text-sm">{stats.hardwareCount}</span>
          </div>

          <div className="bg-slate-950/70 p-2.5 rounded-xl border border-cyan-950/80 flex items-center justify-between">
            <span className="text-[11px] font-medium text-cyan-300 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-cyan-400" />
              {isMl ? 'ബേസിക് (L1)' : 'Basic (L1)'}
            </span>
            <span className="font-mono font-bold text-cyan-400 text-sm">{stats.basicCount}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Workstation */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3.5">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isMl
                ? 'മോഡൽ, തകരാർ, IC, ലൈൻ പരിശോധനകൾ തിരയുക (ഉദാ: BAT_ID, 9008, PMIC, VPH_PWR, BSI)...'
                : 'Search complaint, model, IC, or line name (e.g. BAT_ID, VPH_PWR, BSI, PMIC, 9008)...'
            }
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-10 pr-9 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition shadow-inner font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category & Severity Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Category Pill Switcher */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {(['All', 'Android', 'Keypad'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat === 'All' ? (isMl ? 'എല്ലാം' : 'All') : cat}
              </button>
            ))}
          </div>

          {/* Severity Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {severityOptions.map((sev) => {
              const isActive = selectedSeverity === sev.key;
              let activeClass = 'bg-slate-800 text-slate-200 border-slate-700';
              if (isActive) {
                if (sev.key.includes('Level 3')) activeClass = 'bg-rose-950 text-rose-300 border-rose-600';
                else if (sev.key.includes('Level 2')) activeClass = 'bg-amber-950 text-amber-300 border-amber-600';
                else if (sev.key.includes('Level 1')) activeClass = 'bg-cyan-950 text-cyan-300 border-cyan-600';
                else activeClass = 'bg-slate-700 text-white border-slate-500';
              }
              return (
                <button
                  key={sev.key}
                  onClick={() => setSelectedSeverity(sev.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${
                    isActive
                      ? `${activeClass} shadow-sm font-bold`
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border-slate-800'
                  }`}
                >
                  {sev.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Brand Filter Pills Bar */}
        <div className="pt-2 border-t border-slate-800/80">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-2">
            {isMl ? 'ബ്രാൻഡുകൾ തിരഞ്ഞെടുക്കുക' : 'Filter by Brand'}
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {brandOptions.map((brand) => {
              const isSelected = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-850 border border-slate-800'
                  }`}
                >
                  {brand !== 'All' && <BrandBadge brand={brand} className="w-3.5 h-3.5" />}
                  <span>{brand === 'All' ? (isMl ? 'എല്ലാ ബ്രാൻഡുകളും' : 'All Brands') : brand}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count & Bench Disclaimer */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          {isMl
            ? `${filteredEntries.length} സൊല്യൂഷനുകൾ കണ്ടെത്തി`
            : `Showing ${filteredEntries.length} of ${entries.length} fault guides`}
        </span>
        <span className="text-[11px] font-mono text-amber-400 flex items-center gap-1">
          <ShieldAlert className="w-3.5 h-3.5" />
          Always verify voltage rails before thermal rework
        </span>
      </div>

      {/* Fault Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredEntries.map((item) => {
          const isL3 = item.severity === 'Level 3 - Chip-Level';
          const isL2 = item.severity === 'Level 2 - Hardware';

          let severityBadge = 'bg-cyan-950/80 border-cyan-700/80 text-cyan-300';
          if (isL3) severityBadge = 'bg-rose-950/80 border-rose-700/80 text-rose-300';
          if (isL2) severityBadge = 'bg-amber-950/80 border-amber-700/80 text-amber-300';

          return (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-slate-700 transition space-y-4 relative group"
            >
              {/* Card Header: Brand, Category, Severity & Models */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-center">
                      <BrandBadge brand={item.brand} className="w-4 h-4" />
                    </span>
                    <span className="font-bold text-xs text-slate-200">{item.brand}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                      {item.category}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${severityBadge}`}
                  >
                    {item.severity}
                  </span>
                </div>

                {/* Complaint Title */}
                <h3 className="font-bold text-base text-white tracking-tight leading-snug">
                  {item.complaint}
                </h3>

                {/* Models Chip */}
                <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-mono text-slate-400">Models:</span>
                  <span className="text-[11px] font-medium text-amber-300/90 bg-amber-950/30 border border-amber-800/40 px-2 py-0.5 rounded-md">
                    {item.models}
                  </span>
                </div>

                {/* Likely Cause Box */}
                <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs">
                  <div className="flex items-center gap-1.5 text-rose-400 font-bold uppercase tracking-wider text-[10px] mb-1">
                    <AlertOctagon className="w-3.5 h-3.5 text-rose-400" />
                    <span>{isMl ? 'സാധ്യമായ കാരണം (Likely Cause)' : 'Likely Cause'}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans">{item.likelyCause}</p>
                </div>

                {/* Multimeter & Probe CheckPoints */}
                <div className="mt-3 p-3 rounded-xl bg-gradient-to-r from-slate-950 to-slate-900 border border-cyan-900/40 text-xs font-mono">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-cyan-400 mb-1 font-sans">
                    <span className="flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-cyan-400" />
                      {isMl ? 'പരിശോധിക്കേണ്ട ലൈനുകൾ / വോൾട്ടേജ്' : 'Multimeter Check Points & Rails'}
                    </span>
                    <span className="text-[9px] text-slate-400">DIODE / VOLT</span>
                  </div>
                  <div className="text-amber-300 text-xs font-semibold leading-relaxed">
                    {item.checkPoints}
                  </div>
                </div>

                {/* Step-by-Step Practical Solution */}
                <div className="mt-3.5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 block font-sans flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-rose-400" />
                    {isMl ? 'സ്റ്റെപ്പ്-ബൈ-സ്റ്റെപ്പ് പരിഹാരം' : 'Bench Solution Steps'}
                  </span>

                  <div className="space-y-1.5">
                    {item.solutionSteps.map((step, idx) => {
                      const stepKey = `${item.id}-step-${idx}`;
                      const isChecked = !!checkedSteps[stepKey];
                      return (
                        <div
                          key={idx}
                          onClick={() => toggleStep(stepKey)}
                          className={`flex items-start gap-2.5 p-2 rounded-lg cursor-pointer transition select-none ${
                            isChecked
                              ? 'bg-emerald-950/30 border border-emerald-800/50 text-emerald-200'
                              : 'bg-slate-950/60 hover:bg-slate-950 text-slate-300 border border-slate-800/60'
                          }`}
                        >
                          <span
                            className={`flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-[10px] font-mono font-bold mt-0.5 ${
                              isChecked
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {isChecked ? <Check className="w-3 h-3" /> : idx + 1}
                          </span>
                          <span
                            className={`text-xs leading-relaxed ${
                              isChecked ? 'line-through text-slate-400' : 'text-slate-200'
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopy(item)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 transition"
                    title="Copy solution summary"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">{isMl ? 'പകർത്തി' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isMl ? 'കോപ്പി' : 'Copy'}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleWhatsApp(item)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800 transition"
                    title="Share to WhatsApp"
                  >
                    <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp</span>
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 rounded text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                    title="Edit entry"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-slate-800 transition"
                    title="Delete entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredEntries.length === 0 && (
          <div className="col-span-full p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 space-y-3">
            <AlertOctagon className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="font-semibold text-white">No fault solutions found matching your search</p>
            <p className="text-xs text-slate-500">
              Try adjusting your brand, severity filter, or search keywords.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedBrand('All');
                setSelectedSeverity('All');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Modal: Add or Edit Custom Fault Solution Entry */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-rose-400" />
                {editingId
                  ? isMl
                    ? 'സൊല്യൂഷൻ തിരുത്തുക'
                    : 'Edit Fault & Solution'
                  : isMl
                  ? 'പുതിയ ചിപ്പ്-ലെവൽ സൊല്യൂഷൻ ചേർക്കുക'
                  : 'Add Brand-wise Fault & Solution'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-3.5 text-xs">
              {/* Brand & Category Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Brand *</label>
                  <select
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500"
                  >
                    {brandOptions
                      .filter((b) => b !== 'All')
                      .map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    <option value="Other Android">Other Android</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Category *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as 'Android' | 'Keypad')}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500"
                  >
                    <option value="Android">Android</option>
                    <option value="Keypad">Keypad</option>
                  </select>
                </div>
              </div>

              {/* Severity & Affected Models */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Severity Level *</label>
                  <select
                    value={formSeverity}
                    onChange={(e) =>
                      setFormSeverity(
                        e.target.value as
                          | 'Level 1 - Basic'
                          | 'Level 2 - Hardware'
                          | 'Level 3 - Chip-Level'
                      )
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500"
                  >
                    <option value="Level 1 - Basic">Level 1 - Basic</option>
                    <option value="Level 2 - Hardware">Level 2 - Hardware</option>
                    <option value="Level 3 - Chip-Level">Level 3 - Chip-Level</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Affected Models *</label>
                  <input
                    type="text"
                    value={formModels}
                    onChange={(e) => setFormModels(e.target.value)}
                    placeholder="e.g. Vivo Y20, Y21, V15 Pro"
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Complaint Name */}
              <div>
                <label className="block text-slate-400 mb-1">Complaint / Fault Name *</label>
                <input
                  type="text"
                  value={formComplaint}
                  onChange={(e) => setFormComplaint(e.target.value)}
                  placeholder="e.g. Battery Contact Error / Temperature Too High"
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Likely Cause */}
              <div>
                <label className="block text-slate-400 mb-1">Likely Cause (Technical Diagnosis) *</label>
                <input
                  type="text"
                  value={formLikelyCause}
                  onChange={(e) => setFormLikelyCause(e.target.value)}
                  placeholder="e.g. BAT_ID / NTC pull-up resistor blown, open battery line to PMIC"
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Check Points (Multimeter / Lines) */}
              <div>
                <label className="block text-slate-400 mb-1">
                  Multimeter Check Points & Rails (GR / Voltage) *
                </label>
                <input
                  type="text"
                  value={formCheckPoints}
                  onChange={(e) => setFormCheckPoints(e.target.value)}
                  placeholder="e.g. BAT_ID GR: 0.580V, 1.8V pull-up rail, VBUS 5.0V"
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500 font-mono"
                />
              </div>

              {/* Solution Steps (multi-line) */}
              <div>
                <label className="block text-slate-400 mb-1">
                  Step-by-Step Solution (One step per line) *
                </label>
                <textarea
                  value={formSolutionSteps}
                  onChange={(e) => setFormSolutionSteps(e.target.value)}
                  rows={4}
                  placeholder={`Step 1: Clean FPC and test with known-good battery\nStep 2: Probe diode drop on BAT_ID pin\nStep 3: Jumper or replace 100K thermistor near charging IC`}
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-rose-500 font-sans"
                />
              </div>

              {/* Modal Buttons */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium"
                >
                  {isMl ? 'റദ്ദാക്കുക' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-lg font-bold shadow-md shadow-rose-900/30"
                >
                  {editingId ? (isMl ? 'സേവ് ചെയ്യുക' : 'Save Changes') : (isMl ? 'ചേർക്കുക' : 'Add to Guide')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
