import React, { useState, useMemo } from 'react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import { REPAIR_GUIDE_SECTIONS } from '../../data/repairGuideData';
import { FullBoardVoltageGuide } from './FullBoardVoltageGuide';
import {
  Search,
  Activity,
  Zap,
  Flame,
  Cpu,
  Droplets,
  Wrench,
  Smartphone,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Info,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Thermometer,
  Compass,
} from 'lucide-react';

interface RepairGuideViewProps {
  lang: Language;
}

export const RepairGuideView: React.FC<RepairGuideViewProps> = ({ lang }) => {
  const t = translations[lang];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    multimeter: true,
    power_supply: true,
    temperatures: true,
    components: true,
    water_damage: true,
    micro_soldering: true,
    software_modes: true,
    bench_safety: true,
  });

  const isMl = lang === 'ml';

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    REPAIR_GUIDE_SECTIONS.forEach((s) => (all[s.id] = true));
    setExpandedSections(all);
  };

  const collapseAll = () => {
    const none: Record<string, boolean> = {};
    REPAIR_GUIDE_SECTIONS.forEach((s) => (none[s.id] = false));
    setExpandedSections(none);
  };

  const categories = [
    { key: 'all', label: t.allSections, icon: <Layers className="w-3.5 h-3.5" /> },
    { key: 'voltages', label: isMl ? 'ഫുൾ-ബോർഡ് വോൾട്ടേജ്' : 'Full-Board Voltages', icon: <Activity className="w-3.5 h-3.5 text-cyan-400" /> },
    { key: 'meter', label: t.meterSection, icon: <Activity className="w-3.5 h-3.5 text-cyan-400" /> },
    { key: 'power_supply', label: t.powerSection, icon: <Zap className="w-3.5 h-3.5 text-amber-400" /> },
    { key: 'temperature', label: t.tempSection, icon: <Flame className="w-3.5 h-3.5 text-rose-400" /> },
    { key: 'components', label: t.compSection, icon: <Cpu className="w-3.5 h-3.5 text-emerald-400" /> },
    { key: 'water_damage', label: t.waterSection, icon: <Droplets className="w-3.5 h-3.5 text-blue-400" /> },
    { key: 'micro_soldering', label: t.solderSection, icon: <Wrench className="w-3.5 h-3.5 text-yellow-400" /> },
    { key: 'software', label: t.softwareSection, icon: <Smartphone className="w-3.5 h-3.5 text-purple-400" /> },
    { key: 'safety', label: t.safetySection, icon: <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> },
  ];

  const getSectionIcon = (cat: string) => {
    switch (cat) {
      case 'meter': return <Activity className="w-5 h-5 text-cyan-400" />;
      case 'power_supply': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'temperature': return <Flame className="w-5 h-5 text-rose-400" />;
      case 'components': return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'water_damage': return <Droplets className="w-5 h-5 text-blue-400" />;
      case 'micro_soldering': return <Wrench className="w-5 h-5 text-yellow-400" />;
      case 'software': return <Smartphone className="w-5 h-5 text-purple-400" />;
      default: return <ShieldAlert className="w-5 h-5 text-red-400" />;
    }
  };

  // Filter sections
  const filteredSections = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return REPAIR_GUIDE_SECTIONS.filter((sec) => {
      const matchCat = selectedCategory === 'all' || sec.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;

      const title = (sec.titleEn + ' ' + sec.titleMl).toLowerCase();
      const summary = (sec.summaryEn + ' ' + sec.summaryMl).toLowerCase();
      const strContent = JSON.stringify(sec.content).toLowerCase();

      return title.includes(q) || summary.includes(q) || strContent.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Top Search & Filter Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-lg space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-950/70 border border-cyan-800 text-cyan-400 shadow">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                {t.guideTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {t.guideSubtitle}
              </p>
            </div>
          </div>

          {/* Quick Collapse/Expand controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={expandAll}
              className="px-2.5 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg transition"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-2.5 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg transition"
            >
              Collapse
            </button>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchGuide}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-800/80">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setSelectedCategory(c.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition ${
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

      {/* Full-Board Voltage, Input/Output & Logic Signal Diagnostic Guide */}
      {(selectedCategory === 'all' || selectedCategory === 'voltages') && (
        <FullBoardVoltageGuide lang={lang} />
      )}

      {/* Guide Sections Accordion List */}
      {selectedCategory !== 'voltages' && (
        <div className="space-y-4">
          {filteredSections.map((section) => {
          const isExpanded = !!expandedSections[section.id];
          const content = section.content;

          return (
            <div
              key={section.id}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg transition"
            >
              {/* Section Header Banner */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 hover:bg-slate-850 transition border-b border-slate-800/80 group"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex-shrink-0">
                    {getSectionIcon(section.category)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-cyan-300 transition">
                      {isMl ? section.titleMl : section.titleEn}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                      {isMl ? section.summaryMl : section.summaryEn}
                    </p>
                  </div>
                </div>

                <div className="p-1 rounded-lg text-slate-400 group-hover:text-white transition ml-3">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Section Content Body */}
              {isExpanded && (
                <div className="p-4 sm:p-5 space-y-5 text-xs text-slate-300 bg-slate-900/60">
                  {/* --- 1. Multimeter Guide Content --- */}
                  {section.id === 'multimeter' && content.modes && (
                    <div className="space-y-4">
                      {content.modes.map((mode: any, mIdx: number) => (
                        <div
                          key={mIdx}
                          className="bg-slate-950 rounded-xl p-4 border border-slate-800/80 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-slate-800">
                            <h4 className="font-bold text-sm text-cyan-300">
                              {isMl ? mode.nameMl : mode.nameEn}
                            </h4>
                            <span className="text-[11px] font-mono text-emerald-400 font-medium">
                              {isMl ? mode.probesMl : mode.probesEn}
                            </span>
                          </div>

                          <p className="text-slate-400 leading-relaxed">
                            {isMl ? mode.purposeMl : mode.purposeEn}
                          </p>

                          {/* Diode ranges table */}
                          {mode.ranges && (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-xs font-sans">
                                <thead className="bg-slate-900 text-slate-400 uppercase font-mono text-[10px]">
                                  <tr>
                                    <th className="py-2 px-3 w-36">Reading (GR)</th>
                                    <th className="py-2 px-3 w-48">Status / Diagnosis</th>
                                    <th className="py-2 px-3">Bench Action & Next Step</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/60 font-sans">
                                  {mode.ranges.map((r: any, rIdx: number) => (
                                    <tr key={rIdx} className="hover:bg-slate-900/40">
                                      <td className="py-2 px-3 font-mono font-bold text-cyan-400">
                                        {r.range}
                                      </td>
                                      <td className="py-2 px-3 font-semibold text-white">
                                        {isMl ? r.statusMl : r.statusEn}
                                      </td>
                                      <td className="py-2 px-3 text-slate-300">
                                        {isMl ? r.descMl : r.descEn}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {/* Rails table */}
                          {mode.rails && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                              {mode.rails.map((rl: any, rlIdx: number) => (
                                <div
                                  key={rlIdx}
                                  className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex flex-col justify-between"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-mono font-bold text-white text-[11px]">
                                      {rl.rail}
                                    </span>
                                    <span className="font-mono text-cyan-400 text-xs font-semibold">
                                      {rl.volt}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-slate-400 mt-1">
                                    {isMl ? rl.descMl : rl.descEn}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Guidelines note */}
                          {mode.guidelinesEn && (
                            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                              <strong className="text-emerald-400">Rule:</strong>{' '}
                              {isMl ? mode.guidelinesMl : mode.guidelinesEn}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* --- 2. DC Power Supply Guide Content --- */}
                  {section.id === 'power_supply' && content.table && (
                    <div className="space-y-3">
                      <div className="p-3 bg-amber-950/40 border border-amber-800/70 rounded-xl text-amber-200 text-xs">
                        <strong className="text-amber-300 font-semibold">Bench Setup:</strong>{' '}
                        {isMl ? content.voltageSettingMl : content.voltageSettingEn}
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-800">
                        <table className="w-full text-left text-xs font-sans">
                          <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                            <tr>
                              <th className="py-2.5 px-3 w-48">Amp Current Draw</th>
                              <th className="py-2.5 px-3 w-48">Diagnosis</th>
                              <th className="py-2.5 px-3">Probable Cause & Bench Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60 bg-slate-950/60 font-sans">
                            {content.table.map((row: any, rIdx: number) => (
                              <tr key={rIdx} className="hover:bg-slate-850/50">
                                <td className="py-3 px-3 font-mono font-bold text-cyan-400">
                                  {row.amps}
                                </td>
                                <td className="py-3 px-3 font-semibold text-white">
                                  {isMl ? row.statusMl : row.statusEn}
                                </td>
                                <td className="py-3 px-3 space-y-1">
                                  <p className="text-slate-300">
                                    {isMl ? row.diagnosisMl : row.diagnosisEn}
                                  </p>
                                  <p className="text-emerald-300 text-[11px] font-medium">
                                    <strong>Action:</strong> {isMl ? row.actionMl : row.actionEn}
                                  </p>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* --- 3. SMD Temperatures & Tools Content --- */}
                  {section.id === 'temperatures' && content.tempTable && (
                    <div className="space-y-4">
                      <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 text-xs">
                        {isMl ? content.disclaimerMl : content.disclaimerEn}
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-800">
                        <table className="w-full text-left text-xs font-sans">
                          <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                            <tr>
                              <th className="py-2.5 px-3 min-w-[140px]">Rework Operation</th>
                              <th className="py-2.5 px-3 w-32 text-rose-400">Station Temp</th>
                              <th className="py-2.5 px-3 w-36">Airflow & Time</th>
                              <th className="py-2.5 px-3">Technician Bench Tip</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60 bg-slate-950/60 font-sans">
                            {content.tempTable.map((tRow: any, tIdx: number) => (
                              <tr key={tIdx} className="hover:bg-slate-850/50">
                                <td className="py-2.5 px-3 font-semibold text-white">
                                  {isMl ? tRow.operationMl : tRow.operationEn}
                                </td>
                                <td className="py-2.5 px-3 font-mono font-bold text-rose-400">
                                  {tRow.temp}
                                </td>
                                <td className="py-2.5 px-3 font-mono text-slate-400 text-[11px]">
                                  {tRow.air} · {tRow.duration}
                                </td>
                                <td className="py-2.5 px-3 text-slate-300 text-[11px]">
                                  {isMl ? tRow.tipMl : tRow.tipEn}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Essential Tools List */}
                      {content.toolsList && (
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                          <h4 className="font-bold text-sm text-cyan-300 flex items-center gap-1.5">
                            <Wrench className="w-4 h-4 text-cyan-400" />
                            Essential Bench Hardware & Consumables
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {content.toolsList.map((tool: string, tIdx: number) => (
                              <div
                                key={tIdx}
                                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800/80 text-[11px] text-slate-300"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                <span>{tool}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- 4. Component Identification & Symbol Guide Content --- */}
                  {section.id === 'components' && content.components && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {content.components.map((cRow: any, cIdx: number) => (
                        <div
                          key={cIdx}
                          className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-800 font-mono font-bold text-cyan-400 flex items-center justify-center text-xs">
                                {cRow.code}
                              </span>
                              <h4 className="font-bold text-sm text-white">
                                {isMl ? cRow.nameMl : cRow.nameEn}
                              </h4>
                            </div>
                          </div>

                          <div className="space-y-1.5 text-xs">
                            <p className="text-slate-400">
                              <strong className="text-slate-300">Appearance:</strong>{' '}
                              {isMl ? cRow.appearanceMl : cRow.appearanceEn}
                            </p>
                            <p className="text-emerald-300 bg-emerald-950/30 p-2 rounded border border-emerald-900/40 text-[11px]">
                              <strong className="text-emerald-400">How to Test:</strong>{' '}
                              {isMl ? cRow.inCircuitTestMl : cRow.inCircuitTestEn}
                            </p>
                            <p className="text-rose-300 bg-rose-950/30 p-2 rounded border border-rose-900/40 text-[11px]">
                              <strong className="text-rose-400">Failure Signs:</strong>{' '}
                              {isMl ? cRow.failureSymptomsMl : cRow.failureSymptomsEn}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* --- 5. Water Damage Recovery Protocol Content --- */}
                  {section.id === 'water_damage' && content.steps && (
                    <div className="space-y-3">
                      <div className="p-3 bg-red-950/40 border border-red-800/70 rounded-xl text-red-200 text-xs flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
                        <span>
                          Rule #1: NEVER connect battery or charger to a water-damaged board until primary short tests have passed!
                        </span>
                      </div>

                      <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl bg-slate-950 overflow-hidden">
                        {content.steps.map((st: any) => (
                          <div key={st.step} className="p-4 flex items-start gap-3.5 hover:bg-slate-900/50 transition">
                            <div className="w-7 h-7 rounded-full bg-cyan-950 border border-cyan-800 font-mono font-bold text-cyan-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                              {st.step}
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">
                                {isMl ? st.titleMl : st.titleEn}
                              </h4>
                              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                                {isMl ? st.descMl : st.descEn}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- 6. Micro-Soldering & Jumper Tips Content --- */}
                  {section.id === 'micro_soldering' && content.cards && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {content.cards.map((cd: any, cdIdx: number) => (
                        <div
                          key={cdIdx}
                          className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-slate-700 transition"
                        >
                          <div className="flex items-center gap-2">
                            <span className="p-1 rounded bg-yellow-950/70 border border-yellow-800 text-yellow-400">
                              <Wrench className="w-3.5 h-3.5" />
                            </span>
                            <h4 className="font-bold text-sm text-white">
                              {isMl ? cd.titleMl : cd.titleEn}
                            </h4>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed pt-1">
                            {isMl ? cd.tipMl : cd.tipEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* --- 7. Software Flashing & Boot Modes Content --- */}
                  {section.id === 'software_modes' && content.modes && (
                    <div className="space-y-4">
                      <div className="overflow-x-auto rounded-xl border border-slate-800">
                        <table className="w-full text-left text-xs font-sans">
                          <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                            <tr>
                              <th className="py-2.5 px-3 w-36">Device Platform</th>
                              <th className="py-2.5 px-3 w-48">Boot Mode</th>
                              <th className="py-2.5 px-3 min-w-[140px]">Key Combination / Test Point</th>
                              <th className="py-2.5 px-3 w-40">Software Tools</th>
                              <th className="py-2.5 px-3">Bench Usage</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60 bg-slate-950/60 font-sans">
                            {content.modes.map((m: any, mIdx: number) => (
                              <tr key={mIdx} className="hover:bg-slate-850/50">
                                <td className="py-2.5 px-3 font-semibold text-cyan-400">
                                  {m.platform}
                                </td>
                                <td className="py-2.5 px-3 font-bold text-white">
                                  {isMl ? m.modeMl : m.modeEn}
                                </td>
                                <td className="py-2.5 px-3 font-mono text-slate-300 text-[11px]">
                                  {isMl ? m.entryMl : m.entryEn}
                                </td>
                                <td className="py-2.5 px-3 font-mono text-emerald-400 text-[11px]">
                                  {isMl ? m.toolMl : m.toolEn}
                                </td>
                                <td className="py-2.5 px-3 text-slate-400 text-[11px]">
                                  {isMl ? m.useMl : m.useEn}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Safety checklist */}
                      {content.safetyRulesEn && (
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-amber-400 font-mono">
                            Flashing Safety Rules:
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                            {(isMl ? content.safetyRulesMl : content.safetyRulesEn).map(
                              (rule: string, rIdx: number) => (
                                <li key={rIdx}>{rule}</li>
                              )
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- 8. Bench Safety & ESD Protection Content --- */}
                  {section.id === 'bench_safety' && content.rules && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {content.rules.map((rl: any, rIdx: number) => (
                          <div
                            key={rIdx}
                            className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-slate-700 transition"
                          >
                            <div className="flex items-center gap-2">
                              <span className="p-1 rounded bg-red-950/70 border border-red-800 text-red-400">
                                <ShieldAlert className="w-3.5 h-3.5" />
                              </span>
                              <h4 className="font-bold text-sm text-white">
                                {isMl ? rl.ruleMl : rl.ruleEn}
                              </h4>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed pt-1">
                              {isMl ? rl.descMl : rl.descEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredSections.length === 0 && (
          <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-xl text-slate-400 text-xs">
            No repair guide sections match your query.
          </div>
        )}
      </div>
      )}
    </div>
  );
};
