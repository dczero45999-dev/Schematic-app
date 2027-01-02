import React, { useState, useMemo, useEffect } from 'react';
import { DiagnosticFault, Language } from '../../types';
import { translations } from '../../i18n/translations';
import {
  INITIAL_FAULT_TREE,
  FaultTreeRoot,
  FaultTreeBranch,
  FaultLevel,
  getStoredFaultTree,
  saveStoredFaultTree,
} from '../../data/faultTreeData';
import {
  Zap,
  BatteryCharging,
  Tv,
  Fingerprint,
  Wifi,
  Volume2,
  Camera,
  Cpu,
  ShieldAlert,
  Search,
  Plus,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  GitBranch,
  Layers,
  Wrench,
  X,
  Sparkles,
  Info,
  ChevronDown,
  ChevronRight,
  Compass,
  CornerDownRight,
} from 'lucide-react';

interface DiagnosticTreeProps {
  faults?: DiagnosticFault[];
  onUpdateFaults?: (faults: DiagnosticFault[]) => void;
  lang: Language;
}

export const DiagnosticTree: React.FC<DiagnosticTreeProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  // 1. Load fault tree data from localStorage (mst_fault_tree_v1)
  const [treeData, setTreeData] = useState<FaultTreeRoot[]>(() => getStoredFaultTree());

  useEffect(() => {
    saveStoredFaultTree(treeData);
  }, [treeData]);

  // 2. Active problem selection (default: Dead Phone)
  const [activeProblemId, setActiveProblemId] = useState<string>('ft-dead');

  // 3. Level filter ('All' | 'Level 1 - Small' | 'Level 2 - Medium' | 'Level 3 - Big (Chip-Level)')
  const [selectedLevel, setSelectedLevel] = useState<FaultLevel | 'All'>('All');

  // 4. Search query
  const [searchQuery, setSearchQuery] = useState('');

  // 5. Add custom branch modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formProblemId, setFormProblemId] = useState<string>('ft-dead');
  const [formLevel, setFormLevel] = useState<FaultLevel>('Level 1 - Small');
  const [formCondition, setFormCondition] = useState('');
  const [formCheck, setFormCheck] = useState('');
  const [formSolution, setFormSolution] = useState('');
  const [formKeyLine, setFormKeyLine] = useState('');

  // Category Icon Map
  const categoryIconMap: Record<string, React.ReactNode> = {
    Power: <Zap className="w-4 h-4 text-amber-400" />,
    Charging: <BatteryCharging className="w-4 h-4 text-cyan-400" />,
    Display: <Tv className="w-4 h-4 text-purple-400" />,
    Network: <Wifi className="w-4 h-4 text-blue-400" />,
    Audio: <Volume2 className="w-4 h-4 text-yellow-400" />,
    'Camera & Sensors': <Camera className="w-4 h-4 text-rose-400" />,
    Software: <Cpu className="w-4 h-4 text-emerald-400" />,
    Physical: <ShieldAlert className="w-4 h-4 text-red-400" />,
  };

  const activeProblem = useMemo(() => {
    return treeData.find((p) => p.id === activeProblemId) || treeData[0];
  }, [treeData, activeProblemId]);

  // Filtered branches for current problem (or global search results across all problems)
  const isGlobalSearch = searchQuery.trim().length > 0;

  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];

    const matches: { problem: FaultTreeRoot; branch: FaultTreeBranch }[] = [];
    treeData.forEach((prob) => {
      prob.branches.forEach((branch) => {
        const matchSearch =
          branch.condition.toLowerCase().includes(q) ||
          branch.check.toLowerCase().includes(q) ||
          branch.solution.toLowerCase().includes(q) ||
          branch.keyLineOrPart.toLowerCase().includes(q) ||
          prob.problem.toLowerCase().includes(q);

        const matchLevel = selectedLevel === 'All' || branch.level === selectedLevel;

        if (matchSearch && matchLevel) {
          matches.push({ problem: prob, branch });
        }
      });
    });

    return matches;
  }, [treeData, searchQuery, selectedLevel]);

  // Branches for active problem
  const filteredActiveBranches = useMemo(() => {
    if (!activeProblem) return [];
    return activeProblem.branches.filter((branch) => {
      const matchLevel = selectedLevel === 'All' || branch.level === selectedLevel;
      return matchLevel;
    });
  }, [activeProblem, selectedLevel]);

  // Level Styling Helper
  const getLevelBadge = (level: FaultLevel) => {
    switch (level) {
      case 'Level 1 - Small':
        return {
          label: 'Level 1 (Small)',
          badgeClass: 'bg-emerald-950/90 border-emerald-800 text-emerald-300',
          borderAccent: 'border-l-4 border-l-emerald-500',
          dotClass: 'bg-emerald-400',
          stepTag: 'Zero-Cost / Non-Invasive',
        };
      case 'Level 2 - Medium':
        return {
          label: 'Level 2 (Medium)',
          badgeClass: 'bg-cyan-950/90 border-cyan-800 text-cyan-300',
          borderAccent: 'border-l-4 border-l-cyan-500',
          dotClass: 'bg-cyan-400',
          stepTag: 'Module / Sub-Board Swap',
        };
      case 'Level 3 - Big (Chip-Level)':
        return {
          label: 'Level 3 (Chip-Level)',
          badgeClass: 'bg-rose-950/90 border-rose-800 text-rose-300',
          borderAccent: 'border-l-4 border-l-rose-500',
          dotClass: 'bg-rose-400',
          stepTag: 'Micro-Soldering / Multimeter GR',
        };
    }
  };

  // Open modal for adding custom branch
  const handleOpenAddModal = (probId?: string) => {
    setFormProblemId(probId || activeProblemId);
    setFormLevel('Level 1 - Small');
    setFormCondition('');
    setFormCheck('');
    setFormSolution('');
    setFormKeyLine('');
    setIsModalOpen(true);
  };

  // Save new custom branch
  const handleSaveCustomBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCondition.trim() || !formSolution.trim()) return;

    const newBranch: FaultTreeBranch = {
      id: `ft-branch-${Date.now()}`,
      level: formLevel,
      condition: formCondition.trim(),
      check: formCheck.trim() || 'Visual and multimeter inspection',
      solution: formSolution.trim(),
      keyLineOrPart: formKeyLine.trim() || 'Custom Line / Part',
    };

    setTreeData((prev) =>
      prev.map((prob) =>
        prob.id === formProblemId
          ? {
              ...prob,
              branches: [...prob.branches, newBranch],
            }
          : prob
      )
    );

    setIsModalOpen(false);
  };

  // Delete branch
  const handleDeleteBranch = (problemId: string, branchId: string) => {
    if (window.confirm(isMl ? 'ഈ ബ്രാഞ്ച് നീക്കം ചെയ്യണോ?' : 'Delete this diagnostic branch?')) {
      setTreeData((prev) =>
        prev.map((prob) =>
          prob.id === problemId
            ? {
                ...prob,
                branches: prob.branches.filter((b) => b.id !== branchId),
              }
            : prob
        )
      );
    }
  };

  // Reset to default tree
  const handleResetTree = () => {
    if (
      window.confirm(
        isMl
          ? 'എല്ലാ ഫോൾട്ട് ട്രീകളും ഡിഫോൾട്ട് ബെഞ്ച്മാർക്കുകളിലേക്ക് റീസെറ്റ് ചെയ്യണോ?'
          : 'Reset all fault decision trees to default benchmarks?'
      )
    ) {
      setTreeData(INITIAL_FAULT_TREE);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Diagnostic Decision Tree Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-800/80 text-cyan-400 shadow-inner">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {isMl ? 'ഫോൾട്ട് ട്രീ: ഡയഗ്നോസ്റ്റിക് ഡിസിഷൻ ട്രീ' : 'Fault Tree: Diagnostic Decision Tree'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold uppercase tracking-wider">
                  TRIAGE ENGINE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'ലെവൽ 1 (ലളിതമായത്) → ലെവൽ 2 (മീഡിയം) → ലെവൽ 3 (ചിപ്പ് ലെവൽ) ക്രമത്തിൽ തകരാറുകൾ കണ്ടുപിടിക്കുക'
                  : 'Start with the easiest fix first: Level 1 (Small) → Level 2 (Medium) → Level 3 (Chip-Level micro-soldering)'}
              </p>
            </div>
          </div>

          {/* Action Buttons: Add Branch & Reset */}
          <div className="flex items-center gap-2 self-start lg:self-auto">
            <button
              onClick={() => handleOpenAddModal(activeProblemId)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white transition shadow-sm"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{isMl ? '+ ബ്രാഞ്ച് ചേർക്കുക' : '+ Add Custom Branch'}</span>
            </button>

            <button
              onClick={handleResetTree}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition"
              title="Reset to default benchmark decision trees"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Triage Guidance Info Bar */}
        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px] text-slate-300">
            <strong className="text-white font-semibold">Technician Triage Principle:</strong> Always verify{' '}
            <strong className="text-emerald-400">Level 1</strong> (cleaning, force reboot, battery voltage) before opening the phone.{' '}
            If unresolved, proceed to <strong className="text-cyan-400">Level 2</strong> (swap CC sub-board, battery, or screen combo).{' '}
            Only proceed to <strong className="text-rose-400">Level 3</strong> (heat, flux, and IC removal) when primary diode-mode (GR) measurements confirm a board-level fault.
          </p>
        </div>
      </div>

      {/* 9 Core Main Problems Selector Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Select Main Problem to Triage (9 Core Sections):</span>
          </span>
          <span className="text-[11px] text-slate-500 font-mono">
            Active: <strong className="text-cyan-300">{activeProblem.category}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {treeData.map((item) => {
            const isSelected = activeProblemId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveProblemId(item.id);
                  setSearchQuery('');
                }}
                className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-950/80 border-cyan-500/80 shadow-md ring-1 ring-cyan-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="p-1 rounded-md bg-slate-900 border border-slate-800">
                    {categoryIconMap[item.category] || <Zap className="w-3.5 h-3.5" />}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-900 text-slate-400">
                    {item.branches.length} steps
                  </span>
                </div>
                <div>
                  <h4
                    className={`text-xs font-bold leading-tight truncate ${
                      isSelected ? 'text-white' : 'text-slate-200'
                    }`}
                  >
                    {item.problem.split('/')[0].trim()}
                  </h4>
                  <span className="text-[10px] text-slate-500 block truncate mt-0.5">
                    {item.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Level Filter Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Bar matching Line, IC, symptom */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search symptoms, line names (BAT_ID, VPH_PWR, LED_A, 9008, RFFE)..."
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Level Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 overflow-x-auto scrollbar-none">
          {(['All', 'Level 1 - Small', 'Level 2 - Medium', 'Level 3 - Big (Chip-Level)'] as const).map(
            (lvl) => {
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                    isSelected
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lvl === 'All' ? 'All Levels' : lvl.split('-')[0].trim()}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Main Decision Tree View: Global Search Results OR Sequential Step Cards */}
      {isGlobalSearch ? (
        // GLOBAL SEARCH RESULTS
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>
              Found <strong className="text-cyan-400 font-mono">{searchResults.length}</strong> matching diagnostic branches across all problems
            </span>
            <button
              onClick={() => setSearchQuery('')}
              className="text-cyan-400 hover:underline"
            >
              Clear search
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-2">
              <Search className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No diagnostic branches found</p>
              <p className="text-xs text-slate-500">
                Try searching for IC names (PMIC, OVP, PA), line names (VPH_PWR, BAT_ID, LED_A), or symptoms.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {searchResults.map(({ problem, branch }) => {
                const badge = getLevelBadge(branch.level);
                return (
                  <div
                    key={branch.id}
                    className={`bg-slate-900 border border-slate-800 rounded-xl p-4.5 shadow-sm space-y-3 ${badge.borderAccent}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300 font-bold">
                        {problem.category} • {problem.problem.split('/')[0].trim()}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${badge.badgeClass}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-white flex items-baseline gap-1.5">
                        <span className="text-slate-500 font-normal">Condition:</span>
                        <span>{branch.condition}</span>
                      </h4>
                      <p className="text-xs text-slate-300">
                        <strong className="text-slate-400 font-medium">Check:</strong> {branch.check}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Solution:
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold text-[10px]">
                          {branch.keyLineOrPart}
                        </span>
                      </div>
                      <p className="text-xs text-white leading-relaxed">{branch.solution}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        // SEQUENTIAL STEP-DOWN DECISION CARDS FOR ACTIVE PROBLEM
        <div className="space-y-5">
          {/* Active Problem Summary Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
                {categoryIconMap[activeProblem.category]}
              </span>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                  {activeProblem.category} Decision Tree
                </span>
                <h3 className="text-base font-bold text-white leading-tight">
                  {activeProblem.problem}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{activeProblem.summary}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto font-mono text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                Total Steps: <strong className="text-cyan-400">{filteredActiveBranches.length}</strong>
              </span>
            </div>
          </div>

          {/* Sequential Decision Branch Stack */}
          {filteredActiveBranches.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-2">
              <Info className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No decision branches found for this level</p>
              <p className="text-xs text-slate-500">
                Switch to "All Levels" to view the complete diagnostic triage sequence.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5 relative">
              {filteredActiveBranches.map((branch, index) => {
                const badge = getLevelBadge(branch.level);
                const isCustom = branch.id.startsWith('ft-branch-');

                return (
                  <div
                    key={branch.id}
                    className={`bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-5 shadow-sm space-y-3.5 transition group ${badge.borderAccent}`}
                  >
                    {/* Step Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs font-bold flex items-center justify-center">
                          {index + 1}
                        </span>

                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border uppercase tracking-wider ${badge.badgeClass}`}
                        >
                          {badge.label}
                        </span>

                        <span className="text-[11px] text-slate-400 hidden sm:inline">
                          • {badge.stepTag}
                        </span>
                      </div>

                      {/* Key Line / Test Point Monospace Tag */}
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                          {branch.keyLineOrPart}
                        </span>

                        {isCustom && (
                          <button
                            onClick={() => handleDeleteBranch(activeProblem.id, branch.id)}
                            className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                            title="Delete custom branch"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Step Content: Condition & What to Check */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                      {/* Left: Trigger Condition (4 cols) */}
                      <div className="md:col-span-4 p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          1. Condition / Symptom
                        </span>
                        <p className="font-semibold text-white leading-relaxed">
                          {branch.condition}
                        </p>
                      </div>

                      {/* Middle: Diagnostic Check (4 cols) */}
                      <div className="md:col-span-4 p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          2. Diagnostic Procedure / Test
                        </span>
                        <p className="text-slate-300 leading-relaxed">
                          {branch.check}
                        </p>
                      </div>

                      {/* Right: Prescribed Solution (4 cols) */}
                      <div className="md:col-span-4 p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/60 space-y-1">
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>3. Prescribed Solution</span>
                        </span>
                        <p className="font-semibold text-emerald-200 leading-relaxed">
                          {branch.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ADD CUSTOM BRANCH MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Add Custom Decision Branch</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomBranch} className="space-y-3.5 text-xs">
              {/* Problem Selection */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">Target Problem</label>
                <select
                  value={formProblemId}
                  onChange={(e) => setFormProblemId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                >
                  {treeData.map((prob) => (
                    <option key={prob.id} value={prob.id}>
                      {prob.problem}
                    </option>
                  ))}
                </select>
              </div>

              {/* Triage Level */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">Triage Level</label>
                <select
                  value={formLevel}
                  onChange={(e) => setFormLevel(e.target.value as FaultLevel)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Level 1 - Small">Level 1 - Small (Cleaning / Zero-cost check)</option>
                  <option value="Level 2 - Medium">Level 2 - Medium (Module / Sub-board replacement)</option>
                  <option value="Level 3 - Big (Chip-Level)">Level 3 - Big (Chip-Level / Multimeter GR / Reballing)</option>
                </select>
              </div>

              {/* Condition */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Trigger Condition / Symptom <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formCondition}
                  onChange={(e) => setFormCondition(e.target.value)}
                  placeholder="e.g. Current hangs at 0.045A upon power press"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Diagnostic Check */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Diagnostic Check to Perform
                </label>
                <textarea
                  rows={2}
                  value={formCheck}
                  onChange={(e) => setFormCheck(e.target.value)}
                  placeholder="e.g. Probe 32.768kHz sleep crystal and PMIC buck coil inductors in diode mode."
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Solution */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Prescribed Repair Solution <span className="text-rose-400">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={formSolution}
                  onChange={(e) => setFormSolution(e.target.value)}
                  placeholder="e.g. Replace defective crystal or replace secondary PMIC (PM6150 / PMI632)."
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Key Line or Part */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Key Line / IC Name / Test Point
                </label>
                <input
                  type="text"
                  value={formKeyLine}
                  onChange={(e) => setFormKeyLine(e.target.value)}
                  placeholder="e.g. VPH_PWR / 32.768kHz / PMI632 / BAT_ID"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition shadow"
                >
                  Add Decision Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
