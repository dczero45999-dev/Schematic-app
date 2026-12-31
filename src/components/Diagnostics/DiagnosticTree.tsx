import React, { useState, useMemo } from 'react';
import { DiagnosticFault, DiagnosticStep, FaultCategory, Language } from '../../types';
import { translations } from '../../i18n/translations';
import { saveDiagnosticFaults } from '../../utils/storage';
import {
  CheckSquare,
  Square,
  Plus,
  RotateCcw,
  Lightbulb,
  Zap,
  Eye,
  Touchpad,
  BatteryCharging,
  Cpu,
  Radio,
  CheckCircle2,
  Search,
  Wrench,
  AlertTriangle,
  Volume2,
  Camera,
  Activity,
  Layers,
  FileText,
} from 'lucide-react';

interface DiagnosticTreeProps {
  faults: DiagnosticFault[];
  onUpdateFaults: (faults: DiagnosticFault[]) => void;
  lang: Language;
}

export const DiagnosticTree: React.FC<DiagnosticTreeProps> = ({
  faults,
  onUpdateFaults,
  lang,
}) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeFaultId, setActiveFaultId] = useState<string>(faults[0]?.id || '');

  // Modals
  const [showAddStepModal, setShowAddStepModal] = useState(false);
  const [newStepTitle, setNewStepTitle] = useState('');
  const [newStepDesc, setNewStepDesc] = useState('');
  const [newStepTip, setNewStepTip] = useState('');

  // Categories list
  const categories: { key: string; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'All Faults', icon: <Layers className="w-3.5 h-3.5" /> },
    { key: 'power', label: t.catPower, icon: <Zap className="w-3.5 h-3.5 text-amber-400" /> },
    { key: 'charging', label: t.catChargingFault, icon: <BatteryCharging className="w-3.5 h-3.5 text-blue-400" /> },
    { key: 'display', label: t.catDisplayFault, icon: <Eye className="w-3.5 h-3.5 text-cyan-400" /> },
    { key: 'touch', label: t.catTouchFault, icon: <Touchpad className="w-3.5 h-3.5 text-emerald-400" /> },
    { key: 'camera', label: t.catCameraFault, icon: <Camera className="w-3.5 h-3.5 text-rose-400" /> },
    { key: 'audio', label: t.catAudioFault, icon: <Volume2 className="w-3.5 h-3.5 text-yellow-400" /> },
    { key: 'network', label: t.catNetworkFault, icon: <Radio className="w-3.5 h-3.5 text-purple-400" /> },
    { key: 'bootloop', label: t.catBootloopFault, icon: <Cpu className="w-3.5 h-3.5 text-indigo-400" /> },
  ];

  // Filtered faults
  const filteredFaults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return faults.filter((f) => {
      const matchCat = selectedCategory === 'all' || f.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;

      const title = (f.titleEn + ' ' + f.titleMl).toLowerCase();
      const ic = (f.probableFaultyICEn + ' ' + f.probableFaultyICMl).toLowerCase();
      const sol = (f.solutionEn + ' ' + f.solutionMl).toLowerCase();
      const sym = (f.symptomsEn + ' ' + f.symptomsMl).toLowerCase();

      return title.includes(q) || ic.includes(q) || sol.includes(q) || sym.includes(q);
    });
  }, [faults, selectedCategory, searchQuery]);

  const activeFault = useMemo(() => {
    return faults.find((f) => f.id === activeFaultId) || filteredFaults[0] || faults[0];
  }, [faults, activeFaultId, filteredFaults]);

  // Toggle step completion
  const handleToggleStep = (stepId: string) => {
    if (!activeFault) return;

    const nextFaults = faults.map((f) => {
      if (f.id !== activeFault.id) return f;
      return {
        ...f,
        steps: f.steps.map((s) => {
          if (s.id !== stepId) return s;
          return { ...s, completed: !s.completed };
        }),
      };
    });

    onUpdateFaults(nextFaults);
    saveDiagnosticFaults(nextFaults);
  };

  // Reset steps
  const handleResetFault = () => {
    if (!activeFault) return;

    const nextFaults = faults.map((f) => {
      if (f.id !== activeFault.id) return f;
      return {
        ...f,
        steps: f.steps.map((s) => ({ ...s, completed: false })),
      };
    });

    onUpdateFaults(nextFaults);
    saveDiagnosticFaults(nextFaults);
  };

  // Add custom step
  const handleAddStep = () => {
    if (!activeFault || !newStepTitle.trim()) return;

    const newStep: DiagnosticStep = {
      id: `step-${Date.now()}`,
      titleEn: newStepTitle.trim(),
      titleMl: newStepTitle.trim(),
      descriptionEn: newStepDesc.trim() || undefined,
      descriptionMl: newStepDesc.trim() || undefined,
      microscopeTip: newStepTip.trim() || undefined,
      completed: false,
      isCustom: true,
    };

    const nextFaults = faults.map((f) => {
      if (f.id !== activeFault.id) return f;
      return {
        ...f,
        steps: [...f.steps, newStep],
      };
    });

    onUpdateFaults(nextFaults);
    saveDiagnosticFaults(nextFaults);

    setShowAddStepModal(false);
    setNewStepTitle('');
    setNewStepDesc('');
    setNewStepTip('');
  };

  const getCategoryIcon = (cat: FaultCategory) => {
    switch (cat) {
      case 'power': return <Zap className="w-4 h-4 text-amber-400" />;
      case 'charging': return <BatteryCharging className="w-4 h-4 text-blue-400" />;
      case 'display': return <Eye className="w-4 h-4 text-cyan-400" />;
      case 'touch': return <Touchpad className="w-4 h-4 text-emerald-400" />;
      case 'camera': return <Camera className="w-4 h-4 text-rose-400" />;
      case 'audio': return <Volume2 className="w-4 h-4 text-yellow-400" />;
      case 'network': return <Radio className="w-4 h-4 text-purple-400" />;
      case 'bootloop': return <Cpu className="w-4 h-4 text-indigo-400" />;
    }
  };

  if (!activeFault) return null;

  const completedCount = activeFault.steps.filter((s) => s.completed).length;
  const totalCount = activeFault.steps.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Top Search & Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search symptom, IC (e.g. WTR, PM6150, Backlight, IMEI, Touch)..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="text-xs font-mono text-cyan-400 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg whitespace-nowrap text-center">
            {filteredFaults.length} {t.faultEncyclopedia} Entries
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-800/80">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setSelectedCategory(c.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${
                selectedCategory === c.key
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {c.icon}
              <span>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout: Faults Directory Sidebar + Active Encyclopedia Entry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Faults List (4 cols) */}
        <div className="lg:col-span-4 space-y-2 max-h-[680px] overflow-y-auto pr-1">
          {filteredFaults.map((f) => {
            const isSelected = activeFault?.id === f.id;
            const doneSteps = f.steps.filter((s) => s.completed).length;

            return (
              <div
                key={f.id}
                onClick={() => setActiveFaultId(f.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                  isSelected
                    ? 'bg-slate-800/95 border-cyan-500/70 shadow-lg ring-1 ring-cyan-500/30'
                    : 'bg-slate-900/70 border-slate-800 hover:bg-slate-850 hover:border-slate-700'
                }`}
              >
                <div className="mt-0.5 p-1 rounded bg-slate-950 border border-slate-800">
                  {getCategoryIcon(f.category)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="uppercase tracking-wider text-cyan-400/90">{f.category}</span>
                    <span>{doneSteps}/{f.steps.length} done</span>
                  </div>
                  <h4 className="font-semibold text-xs text-white mt-0.5 line-clamp-2 leading-snug">
                    {lang === 'ml' ? f.titleMl : f.titleEn}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">
                    {lang === 'ml' ? f.probableFaultyICMl : f.probableFaultyICEn}
                  </p>
                </div>
              </div>
            );
          })}

          {filteredFaults.length === 0 && (
            <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-xl text-slate-400 text-xs">
              No matching fault entries found.
            </div>
          )}
        </div>

        {/* Right Active Fault Encyclopedia & Repair Workflow (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            {/* Header Banner */}
            <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-b border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(activeFault.category)}
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                      {activeFault.category.toUpperCase()} DIAGNOSIS
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
                    {lang === 'ml' ? activeFault.titleMl : activeFault.titleEn}
                  </h2>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={handleResetFault}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 border border-slate-700 rounded-lg transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                    <span>Reset</span>
                  </button>
                  <button
                    onClick={() => setShowAddStepModal(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg shadow transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.addCustomStep}</span>
                  </button>
                </div>
              </div>

              {/* Reported Symptoms */}
              <div className="mt-3 p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
                <span className="text-[10px] uppercase font-mono text-red-400 font-semibold block">
                  {t.symptoms}:
                </span>
                <p className="text-slate-300 mt-0.5 leading-relaxed">
                  {lang === 'ml' ? activeFault.symptomsMl : activeFault.symptomsEn}
                </p>
              </div>

              {/* 3-Column Diagnostic Bench Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                {/* Probable Faulty IC */}
                <div className="bg-slate-950/90 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-amber-400 block font-semibold flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" />
                    {t.probableFaultyIC}
                  </span>
                  <p className="text-xs font-medium text-slate-100 mt-1 leading-snug">
                    {lang === 'ml' ? activeFault.probableFaultyICMl : activeFault.probableFaultyICEn}
                  </p>
                </div>

                {/* Operating Voltages */}
                <div className="bg-slate-950/90 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-cyan-400 block font-semibold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" />
                    {t.voltageChecks}
                  </span>
                  <p className="text-xs font-mono text-slate-200 mt-1 leading-snug">
                    {lang === 'ml' ? activeFault.voltageChecksMl : activeFault.voltageChecksEn}
                  </p>
                </div>

                {/* Diode GR Checks */}
                <div className="bg-slate-950/90 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-emerald-400 block font-semibold flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5" />
                    {t.grChecks}
                  </span>
                  <p className="text-xs font-mono text-slate-200 mt-1 leading-snug">
                    {lang === 'ml' ? activeFault.grChecksMl : activeFault.grChecksEn}
                  </p>
                </div>
              </div>

              {/* Practical Repair Solution Banner */}
              <div className="mt-3 p-3.5 rounded-lg bg-emerald-950/40 border border-emerald-800/70 text-xs">
                <span className="text-[10px] uppercase font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-emerald-400" />
                  {t.repairSolution}:
                </span>
                <p className="text-emerald-100 mt-1 leading-relaxed font-medium">
                  {lang === 'ml' ? activeFault.solutionMl : activeFault.solutionEn}
                </p>
              </div>

              {/* Progress Checklist Bar */}
              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-mono">
                    Diagnostic Bench Checklist ({completedCount}/{totalCount})
                  </span>
                  <span className="text-cyan-400 font-mono font-bold">{progressPercent}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Checklist Items */}
            <div className="p-4 sm:p-5 divide-y divide-slate-800/60">
              {activeFault.steps.map((step, idx) => {
                const isDone = step.completed;
                const title = lang === 'ml' ? step.titleMl : step.titleEn;
                const desc = lang === 'ml' ? step.descriptionMl : step.descriptionEn;

                return (
                  <div
                    key={step.id}
                    onClick={() => handleToggleStep(step.id)}
                    className={`py-3.5 px-3 rounded-xl transition cursor-pointer flex items-start gap-3.5 ${
                      isDone ? 'bg-slate-950/60 opacity-80' : 'hover:bg-slate-850/60'
                    }`}
                  >
                    <div className="mt-0.5 text-slate-400">
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-cyan-400 font-semibold">
                          Step {idx + 1}
                        </span>
                        <h4
                          className={`text-sm font-semibold transition ${
                            isDone ? 'line-through text-slate-400' : 'text-white'
                          }`}
                        >
                          {title}
                        </h4>
                      </div>

                      {desc && (
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {desc}
                        </p>
                      )}

                      {step.microscopeTip && (
                        <div className="mt-2 p-2 rounded-lg bg-cyan-950/30 border border-cyan-800/50 flex items-start gap-2 text-xs text-cyan-200">
                          <Lightbulb className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-cyan-300 font-semibold">
                              {t.tipHeader}
                            </strong>{' '}
                            <span>{step.microscopeTip}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {completedCount === totalCount && totalCount > 0 && (
              <div className="p-4 bg-emerald-950/40 border-t border-emerald-800/60 flex items-center justify-center gap-2 text-emerald-300 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>All diagnostic steps completed! Ready for phone reassembly and testing.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL: Add Custom Step */}
      {showAddStepModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-cyan-400" />
              {t.addCustomStep}
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">{t.stepName} *</label>
                <input
                  type="text"
                  value={newStepTitle}
                  onChange={(e) => setNewStepTitle(e.target.value)}
                  placeholder="e.g. Check audio codec IC Master Clock pad"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Details & Procedure</label>
                <textarea
                  value={newStepDesc}
                  onChange={(e) => setNewStepDesc(e.target.value)}
                  rows={2}
                  placeholder="e.g. Clean under microscope and verify coil continuity with multimeter"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.microscopeAdvice}</label>
                <input
                  type="text"
                  value={newStepTip}
                  onChange={(e) => setNewStepTip(e.target.value)}
                  placeholder="e.g. Inspect solder balls under 40x magnification"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowAddStepModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleAddStep}
                disabled={!newStepTitle.trim()}
                className="px-4 py-2 text-xs font-medium bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
