import React, { useState, useMemo } from 'react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import {
  INITIAL_TOOLS,
  INITIAL_HEAT_PRESETS,
  INITIAL_TOOL_ADVICE,
  TOOLS_METERS_DATA,
  ToolCategory,
  ToolItem,
} from '../../data/toolsMetersData';
import {
  Activity,
  Zap,
  Gauge,
  Flame,
  Radio,
  Eye,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldAlert,
  Sliders,
  Thermometer,
  Wrench,
  ShieldCheck,
  XCircle,
  X,
  Wind,
  Layers,
  Cpu,
  Tv,
  Binary,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface ToolsMetersViewProps {
  lang: Language;
}

type MainTab = 'tools' | 'heat_presets' | 'advice' | 'simulators';

export const ToolsMetersView: React.FC<ToolsMetersViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  // Navigation state
  const [activeTab, setActiveTab] = useState<MainTab>('tools');

  // Tab 1: 46 Tools Directory States
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'All'>('All');
  const [toolSearch, setToolSearch] = useState('');

  // Tab 2: Heat Presets States
  const [heatSearch, setHeatSearch] = useState('');

  // Tab 3: Workshop Advice States
  const [adviceFilter, setAdviceFilter] = useState<'All' | 'Do' | 'Avoid'>('All');

  // Tab 4: Interactive Simulator States
  const [activeMeterId, setActiveMeterId] = useState<string>('tool_multimeter');
  const [meterMode, setMeterMode] = useState<'diode' | 'voltage' | 'continuity' | 'resistance' | 'capacitance'>('diode');
  const [dcState, setDcState] = useState<'dead' | 'short' | 'pmic_stuck' | 'cpu_stuck' | 'normal'>('normal');
  const [usbState, setUsbState] = useState<'dead' | 'fake' | 'normal_5v' | 'qc_9v' | 'pd_12v'>('qc_9v');
  const [smdTarget, setSmdTarget] = useState<'glue' | 'fpc' | 'mic' | 'smd' | 'shield' | 'bga' | 'cpu_cut' | 'cpu_lift'>('bga');

  const activeMeter = TOOLS_METERS_DATA.find((m) => m.id === activeMeterId) || TOOLS_METERS_DATA[0];

  const categoryList: (ToolCategory | 'All')[] = [
    'All',
    'Diagnostics',
    'Soldering & Rework',
    'Opening & Prep',
    'OCA & Display Refurb',
    'Software & Flashing',
    'Consumables & Safety',
  ];

  const categoryIcons: Record<ToolCategory, React.ReactNode> = {
    Diagnostics: <Activity className="w-3.5 h-3.5 text-cyan-400" />,
    'Soldering & Rework': <Flame className="w-3.5 h-3.5 text-amber-400" />,
    'Opening & Prep': <Wrench className="w-3.5 h-3.5 text-blue-400" />,
    'OCA & Display Refurb': <Tv className="w-3.5 h-3.5 text-purple-400" />,
    'Software & Flashing': <Binary className="w-3.5 h-3.5 text-emerald-400" />,
    'Consumables & Safety': <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />,
  };

  const categoryBadgeColors: Record<ToolCategory, string> = {
    Diagnostics: 'bg-cyan-950/80 border-cyan-800 text-cyan-300',
    'Soldering & Rework': 'bg-amber-950/80 border-amber-800 text-amber-300',
    'Opening & Prep': 'bg-blue-950/80 border-blue-800 text-blue-300',
    'OCA & Display Refurb': 'bg-purple-950/80 border-purple-800 text-purple-300',
    'Software & Flashing': 'bg-emerald-950/80 border-emerald-800 text-emerald-300',
    'Consumables & Safety': 'bg-rose-950/80 border-rose-800 text-rose-300',
  };

  // Filtered Tools
  const filteredTools = useMemo(() => {
    return INITIAL_TOOLS.filter((tool) => {
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      const query = toolSearch.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesSearch =
        tool.name.toLowerCase().includes(query) ||
        tool.usage.toLowerCase().includes(query) ||
        tool.advisableTip.toLowerCase().includes(query) ||
        (tool.examples && tool.examples.toLowerCase().includes(query)) ||
        tool.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, toolSearch]);

  // Filtered Heat Presets
  const filteredPresets = useMemo(() => {
    const q = heatSearch.toLowerCase().trim();
    if (!q) return INITIAL_HEAT_PRESETS;
    return INITIAL_HEAT_PRESETS.filter(
      (p) =>
        p.task.toLowerCase().includes(q) ||
        p.notes.toLowerCase().includes(q) ||
        p.hotAirTemp.toLowerCase().includes(q) ||
        p.ironTemp.toLowerCase().includes(q)
    );
  }, [heatSearch]);

  // Filtered Advice
  const filteredAdvice = useMemo(() => {
    if (adviceFilter === 'All') return INITIAL_TOOL_ADVICE;
    return INITIAL_TOOL_ADVICE.filter((a) => a.type === adviceFilter);
  }, [adviceFilter]);

  // Meter Presets definitions for simulator
  const dcPresets = {
    dead: {
      voltage: '4.20 V',
      current: '0.000 A',
      statusEn: 'No Current Draw (Dead Line)',
      statusMl: 'കറന്റ് എടുക്കുന്നില്ല (ഡെഡ് ലൈൻ)',
      descEn: 'Power key track broken, 1.8V PWR_KEY missing from PMIC, or battery connector trace open.',
      descMl: 'പവർ കീ ട്രാക്ക് കട്ട്, PMIC-ൽ നിന്ന് 1.8V പവർ കീ വോൾട്ട് ഇല്ല, അല്ലെങ്കിൽ ബാറ്ററി കണക്ടർ തകരാർ.',
      badge: 'alert',
    },
    short: {
      voltage: '1.20 V',
      current: '2.850 A',
      statusEn: 'Direct Short / Current Limit Hit',
      statusMl: 'ഡയറക്റ്റ് ഷോർട്ട് / കറന്റ് ലിമിറ്റ് അടിക്കുന്നു',
      descEn: 'Primary rail short: VBAT / VPH_PWR filter capacitor or Charging IC shorted to ground.',
      descMl: 'പ്രൈമറി ലൈൻ ഷോർട്ട്: VBAT / VPH_PWR കപ്പാസിറ്ററോ ചാർജ്ജിംഗ് ഐ.സിയോ ഗ്രൗണ്ടിലേക്ക് ഷോർട്ടായി.',
      badge: 'short',
    },
    pmic_stuck: {
      voltage: '4.20 V',
      current: '0.035 A',
      statusEn: 'Stuck Low (0.010A - 0.050A)',
      statusMl: 'കുറഞ്ഞ ആംപിയറിൽ കുടുങ്ങി (0.035A)',
      descEn: 'PMIC cannot complete power-on reset, 32.768kHz sleep crystal defective, or secondary buck rail short.',
      descMl: 'PMIC ഇനിഷ്യലൈസേഷൻ പരാജയം, 32.768kHz ക്രിസ്റ്റൽ തകരാർ, അല്ലെങ്കിൽ സെക്കൻഡറി ലൈൻ ഷോർട്ട്.',
      badge: 'leakage',
    },
    cpu_stuck: {
      voltage: '4.20 V',
      current: '0.145 A',
      statusEn: 'Stuck Mid (0.080A - 0.180A)',
      statusMl: 'സി.പിയു / മെമ്മറി ഹാംഗ് (0.145A)',
      descEn: 'PMIC outputs healthy, but CPU cannot communicate with eMMC/UFS flash memory, or RAM cold solder.',
      descMl: 'പവർ ഐ.സി ശരിയായി വോൾട്ട് നൽകുന്നുണ്ട്, എന്നാൽ സി.പിയുവും ഇ.എം.എം.സി മെമ്മറിയും തമ്മിലുള്ള ബന്ധം നഷ്ടപ്പെട്ടു.',
      badge: 'alert',
    },
    normal: {
      voltage: '4.20 V',
      current: '0.840 A',
      statusEn: 'Healthy Booting Oscillation',
      statusMl: 'സാധാരണ ബൂട്ടിംഗ് ആംപിയർ വേവ്',
      descEn: 'Normal boot sequence: 0.150A → 0.450A (logo) → 0.840A (OS loading) → drops to 0.020A in sleep.',
      descMl: 'സാധാരണ ബൂട്ടിംഗ്: 0.15A → 0.45A (ലോഗോ വരുന്നു) → 0.84A (സിസ്റ്റം ലോഡ്) → സ്ലീപ്പ് മോഡിൽ 0.02A.',
      badge: 'normal',
    },
  };

  const usbPresets = {
    dead: {
      volts: '5.08 V',
      amps: '0.000 A',
      watts: '0.00 W',
      proto: 'NO DRAW',
      diagEn: 'Broken Type-C center tongue, burned VBUS pin, or blown OVP IC.',
      diagMl: 'ടൈപ്പ്-സി പോർട്ട് പൊട്ടി, VBUS ട്രാക്ക് കട്ടായി, അല്ലെങ്കിൽ OVP ഐ.സി കത്തിപ്പോയി.',
    },
    fake: {
      volts: '5.02 V',
      amps: '0.045 A',
      watts: '0.22 W',
      proto: 'FALSE CHARGE',
      diagEn: 'UI shows lightning bolt icon, but battery percentage drains or does not increase. Bad Charging IC.',
      diagMl: 'ഫോണിൽ ചാർജ്ജ് ആകുന്നത് കാണാം, എന്നാൽ ആംപിയർ ഇല്ല. ചാർജ്ജിംഗ് ഐ.സി തകരാറിലാണ്.',
    },
    normal_5v: {
      volts: '4.95 V',
      amps: '0.980 A',
      watts: '4.85 W',
      proto: 'DCP 5V 1A',
      diagEn: 'Standard slow charging. If stuck here on fast phones, D+/D- data lines or CC pins are disconnected.',
      diagMl: 'സാധാരണ സ്ലോ ചാർജ്ജിംഗ്. ഫാസ്റ്റ് ചാർജ്ജ് ആകാത്തതിൽ D+/D- ഡാറ്റ ലൈനുകൾ പരിശോധിക്കുക.',
    },
    qc_9v: {
      volts: '9.15 V',
      amps: '1.820 A',
      watts: '16.65 W',
      proto: 'QC 3.0 / FAST',
      diagEn: 'Qualcomm Quick Charge active. CC handshake and Charging IC fully functional.',
      diagMl: 'ഫാസ്റ്റ് ചാർജ്ജിംഗ് ആക്ടീവ്. ചാർജ്ജിംഗ് ഐ.സിയും CC ലൈനുകളും പൂർണ്ണ പ്രവർത്തനക്ഷമമാണ്.',
    },
    pd_12v: {
      volts: '12.08 V',
      amps: '2.450 A',
      watts: '29.59 W',
      proto: 'USB-PD 3.0 TURBO',
      diagEn: 'High-speed USB-PD Super Charge handshake complete. Full charging logic verified.',
      diagMl: 'ഹൈ-സ്പീഡ് ടർബോ ചാർജ്ജിംഗ് ഹാൻഡ്‌ഷേക്ക് വിജയകരം. ഫോൺ വേഗത്തിൽ ചാർജ്ജാകുന്നു.',
    },
  };

  const toolIcons: Record<string, React.ReactNode> = {
    tool_multimeter: <Activity className="w-4 h-4 text-cyan-400" />,
    tool_power_supply: <Zap className="w-4 h-4 text-amber-400" />,
    tool_usb_meter: <Gauge className="w-4 h-4 text-emerald-400" />,
    tool_smd_station: <Flame className="w-4 h-4 text-rose-400" />,
    tool_oscilloscope: <Radio className="w-4 h-4 text-purple-400" />,
    tool_thermal_rosin: <Eye className="w-4 h-4 text-indigo-400" />,
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner with 4 Sub-Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-lg bg-cyan-950/90 border border-cyan-800 text-cyan-400 shadow-inner">
              <Sliders className="w-6 h-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {isMl ? 'വർക്ക്‌ഷോപ്പ് ടൂൾസ് & താപനില ഗൈഡ്' : 'Mobile Workshop Tools & Rework Suite'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold uppercase tracking-wider">
                  Android & Keypad Benchmark
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {isMl
                  ? '46 പ്രൊഫഷണൽ ഉപകരണങ്ങൾ, SMD താപനില ക്രമീകരണങ്ങൾ, ലാബ് സുരക്ഷാ നിയമങ്ങൾ, ഇന്ററാക്ടീവ് മീറ്റർ സിമുലേറ്റർ'
                  : '46 Professional Bench Tools, Verified SMD Heat & Airflow Presets, Workshop Protocols, and Live Diagnostic Simulators'}
              </p>
            </div>
          </div>

          {/* 4-Sub-Tab Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('tools')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'tools'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>{isMl ? '46 ഉപകരണങ്ങൾ (Tools)' : '46 Pro Tools'}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-900/80 font-mono text-cyan-200 ml-0.5">
                46
              </span>
            </button>

            <button
              onClick={() => setActiveTab('heat_presets')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'heat_presets'
                  ? 'bg-rose-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{isMl ? 'ഹീറ്റ് പ്രീസെറ്റുകൾ' : 'Heat Presets'}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-900/80 font-mono text-rose-200 ml-0.5">
                10
              </span>
            </button>

            <button
              onClick={() => setActiveTab('advice')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'advice'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isMl ? 'ബെഞ്ച് നിയമങ്ങൾ' : 'Shop Advice'}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-900/80 font-mono text-emerald-200 ml-0.5">
                10
              </span>
            </button>

            <button
              onClick={() => setActiveTab('simulators')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'simulators'
                  ? 'bg-amber-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{isMl ? 'ലൈവ് മീറ്ററുകൾ' : 'Live Simulators'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: 46 PRO TOOLS DIRECTORY                                  */}
      {/* ============================================================== */}
      {activeTab === 'tools' && (
        <div className="space-y-5">
          {/* Controls: Category Filter Chips & Search Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-3.5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {categoryList.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  const count =
                    cat === 'All'
                      ? INITIAL_TOOLS.length
                      : INITIAL_TOOLS.filter((t) => t.category === cat).length;

                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                        isSelected
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/60 shadow-sm'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {cat !== 'All' && categoryIcons[cat]}
                      <span>{cat}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={toolSearch}
                  onChange={(e) => setToolSearch(e.target.value)}
                  placeholder={isMl ? 'ടൂളുകൾ, ബ്രാൻഡുകൾ തിരയുക...' : 'Search tools, specs, brands...'}
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 transition"
                />
                {toolSearch && (
                  <button
                    onClick={() => setToolSearch('')}
                    className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Results Counter & Active Category Info */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 px-1">
              <span>
                Showing <strong className="text-cyan-400 font-mono">{filteredTools.length}</strong> of{' '}
                <strong className="text-white font-mono">{INITIAL_TOOLS.length}</strong> workshop tools
              </span>
              {selectedCategory !== 'All' && (
                <span className="text-slate-500">
                  Filtered by: <strong className="text-slate-300">{selectedCategory}</strong>
                </span>
              )}
            </div>
          </div>

          {/* Tools Grid (46 Tools) */}
          {filteredTools.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-2">
              <Wrench className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No matching tools found</p>
              <p className="text-xs text-slate-500">Try adjusting your search query or category filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTools.map((tool) => (
                <div
                  key={tool.id}
                  className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl p-4.5 shadow-sm space-y-3 flex flex-col justify-between transition group"
                >
                  <div className="space-y-2.5">
                    {/* Header: Title + Category Tag */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 font-bold">
                            {tool.id.toUpperCase()}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold flex items-center gap-1 ${categoryBadgeColors[tool.category]}`}
                          >
                            {categoryIcons[tool.category]}
                            {tool.category}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition leading-snug">
                          {tool.name}
                        </h3>
                      </div>
                    </div>

                    {/* Primary Usage */}
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {tool.usage}
                    </p>

                    {/* Popular Real-World Examples */}
                    {tool.examples && (
                      <div className="pt-1 flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="text-slate-500 font-sans font-medium text-[10px]">Bench Examples:</span>
                        <span className="text-slate-300 truncate">{tool.examples}</span>
                      </div>
                    )}
                  </div>

                  {/* Advisable Tip Badge */}
                  <div className="pt-2 border-t border-slate-800/80">
                    <div className="p-2.5 rounded-lg bg-slate-950/90 border border-slate-800/90 text-[11px] text-emerald-300 space-y-1">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Advisable Bench Technique</span>
                      </div>
                      <p className="leading-relaxed text-slate-300">
                        {tool.advisableTip}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 2: SMD HEAT & AIRFLOW PRESET BENCHMARKS                     */}
      {/* ============================================================== */}
      {activeTab === 'heat_presets' && (
        <div className="space-y-5">
          {/* Controls: Search & Benchmark Info */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-400">
                <Flame className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isMl ? '10 സ്റ്റാൻഡേർഡ് SMD താപനില ബെഞ്ച്മാർക്കുകൾ' : '10 Standard SMD Heat & Airflow Benchmarks'}
                </h3>
                <p className="text-xs text-slate-400">
                  {isMl
                    ? 'മദർബോർഡ് ട്രാക്കുകൾ പൊട്ടാതെയും വീർക്കാതെയും സേഫായി വർക്ക് ചെയ്യാനുള്ള മാനദണ്ഡങ്ങൾ'
                    : 'Calibrated for Quick 861DW, Sugon 8620DX, Atten, and JBC T210/T245 stations'}
                </p>
              </div>
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={heatSearch}
                onChange={(e) => setHeatSearch(e.target.value)}
                placeholder="Search task or temperature..."
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500/60 transition"
              />
              {heatSearch && (
                <button
                  onClick={() => setHeatSearch('')}
                  className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Heat Presets Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPresets.map((preset, index) => (
              <div
                key={preset.id}
                className="bg-slate-900 border border-slate-800 hover:border-rose-500/40 rounded-xl p-5 shadow-sm space-y-3.5 transition"
              >
                <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950/80 border border-rose-800 text-rose-300 font-bold">
                      PROFILE #{index + 1}
                    </span>
                    <h4 className="text-sm font-bold text-white leading-snug">
                      {preset.task}
                    </h4>
                  </div>
                </div>

                {/* 3 Metric Gauges: Hot Air Temp, Airflow %, Iron Temp */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center space-y-0.5">
                    <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-rose-400 uppercase tracking-wider">
                      <Thermometer className="w-3 h-3" />
                      <span>Hot Air Temp</span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-bold text-white block">
                      {preset.hotAirTemp}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center space-y-0.5">
                    <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-cyan-400 uppercase tracking-wider">
                      <Wind className="w-3 h-3" />
                      <span>Airflow</span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-bold text-cyan-300 block">
                      {preset.airflow}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center space-y-0.5">
                    <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-amber-400 uppercase tracking-wider">
                      <Flame className="w-3 h-3" />
                      <span>Iron Temp</span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-bold text-amber-300 block">
                      {preset.ironTemp}
                    </span>
                  </div>
                </div>

                {/* Practical Shop Note */}
                <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Technician Protocol & Notes:
                  </span>
                  <p>{preset.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: WORKSHOP BENCH ADVICE (DO'S & AVOID'S)                   */}
      {/* ============================================================== */}
      {activeTab === 'advice' && (
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-800 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isMl ? 'വർക്ക്‌ഷോപ്പ് സുരക്ഷയും മൈക്രോ-സോൾഡറിംഗ് നിയമങ്ങളും' : 'Workshop Protocols: Precision & Damage Prevention'}
                </h3>
                <p className="text-xs text-slate-400">
                  {isMl
                    ? 'ലാബിലെ വിലകൂടിയ കേടുപാടുകൾ ഒഴിവാക്കാൻ ഓരോ ടെക്നീഷ്യനും അറിഞ്ഞിരിക്കേണ്ട കാര്യങ്ങൾ'
                    : '10 Actionable rules to eliminate IC burnout, PCB pad tearing, and workshop hazards'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setAdviceFilter('All')}
                className={`px-3 py-1 rounded text-xs font-semibold transition ${
                  adviceFilter === 'All'
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All (10)
              </button>
              <button
                onClick={() => setAdviceFilter('Do')}
                className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-semibold transition ${
                  adviceFilter === 'Do'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-emerald-400 hover:text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Do's (5)</span>
              </button>
              <button
                onClick={() => setAdviceFilter('Avoid')}
                className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-semibold transition ${
                  adviceFilter === 'Avoid'
                    ? 'bg-rose-600 text-white shadow'
                    : 'text-rose-400 hover:text-rose-300'
                }`}
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Avoid (5)</span>
              </button>
            </div>
          </div>

          {/* Advice Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAdvice.map((item) => {
              const isDo = item.type === 'Do';
              return (
                <div
                  key={item.id}
                  className={`border rounded-xl p-5 shadow-sm space-y-2.5 transition ${
                    isDo
                      ? 'bg-emerald-950/20 border-emerald-900/60 hover:border-emerald-700/80'
                      : 'bg-rose-950/20 border-rose-900/60 hover:border-rose-700/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-1 ${
                        isDo
                          ? 'bg-emerald-950 border border-emerald-800 text-emerald-300'
                          : 'bg-rose-950 border border-rose-800 text-rose-300'
                      }`}
                    >
                      {isDo ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>MANDATORY DO</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3 text-rose-400" />
                          <span>STRICTLY AVOID</span>
                        </>
                      )}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 font-bold">
                      {item.id.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white leading-snug">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 4: INTERACTIVE BENCH METERS SIMULATOR                      */}
      {/* ============================================================== */}
      {activeTab === 'simulators' && (
        <div className="space-y-6">
          {/* Quick Tool Selector Pills */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {TOOLS_METERS_DATA.map((tool) => {
                const isSelected = activeMeterId === tool.id;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveMeterId(tool.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {toolIcons[tool.id]}
                    <span>{isMl ? tool.titleMl.split(' ')[0] : tool.titleEn.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Side: Interactive Instrument Simulator (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* 1. DIGITAL MULTIMETER SIMULATOR */}
              {activeMeter.toolType === 'multimeter' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                      <Activity className="w-4 h-4" />
                      <span>{isMl ? 'മൾട്ടിമീറ്റർ ഡിസ്പ്ലേ' : 'DMM LIVE LCD DISPLAY'}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300">
                      TRUE RMS 5-DIGIT
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 font-mono text-center space-y-1">
                    <span className="text-[10px] text-slate-500 block uppercase tracking-wider">
                      {meterMode.toUpperCase()} MODE READING
                    </span>
                    <div className="text-3xl font-extrabold text-cyan-300 tracking-wider">
                      {meterMode === 'diode' && '0.452 V'}
                      {meterMode === 'voltage' && '3.840 V'}
                      {meterMode === 'continuity' && '0.00 Ω (BEEP)'}
                      {meterMode === 'resistance' && '2.21 kΩ'}
                      {meterMode === 'capacitance' && '10.42 µF'}
                    </div>
                    <span className="text-[11px] text-emerald-400 block pt-1">
                      {meterMode === 'diode' && 'NORMAL DIODE DROP (PN-JUNCTION FORWARD)'}
                      {meterMode === 'voltage' && 'NORMAL VBAT BATTERY POWER RAIL'}
                      {meterMode === 'continuity' && 'CONTINUOUS CIRCUIT PATH DETECTED'}
                      {meterMode === 'resistance' && 'HEALTHY I2C PULL-UP RESISTOR'}
                      {meterMode === 'capacitance' && 'NORMAL DECOUPLING FILTER MLCC'}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {isMl ? 'ടെസ്റ്റിംഗ് മോഡ് മാറ്റുക:' : 'Select Multimeter Mode:'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {(['diode', 'voltage', 'continuity', 'resistance', 'capacitance'] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setMeterMode(mode)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                            meterMode === mode
                              ? 'bg-cyan-600 text-white font-bold shadow'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-800/60 text-xs text-cyan-200">
                    <strong className="text-white block mb-0.5">{isMl ? 'പ്രധാന നിയമം:' : 'Golden Rule:'}</strong>
                    {isMl
                      ? 'ഡയോഡ് മോഡിൽ റെഡ് പ്രോബ് മദർബോർഡ് ഗ്രൗണ്ടിൽ (GND) വെക്കുക, ബ്ലാക്ക് പ്രോബ് ലൈനിലും.'
                      : 'Always place RED probe on Motherboard Shield/GND and BLACK probe on test line for Diode Mode.'}
                  </div>
                </div>
              )}

              {/* 2. DC POWER SUPPLY SIMULATOR */}
              {activeMeter.toolType === 'power_supply' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                      <Zap className="w-4 h-4" />
                      <span>{isMl ? 'ഡിസി സപ്ലൈ ഡിജിറ്റൽ മീറ്റർ' : 'DC REGULATED READOUT'}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300">
                      OUTPUT ACTIVE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono space-y-0.5">
                      <span className="text-[10px] text-slate-500 uppercase">VOLTAGE (V)</span>
                      <div className="text-2xl font-extrabold text-amber-400 tracking-tight">
                        {dcPresets[dcState].voltage}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono space-y-0.5">
                      <span className="text-[10px] text-slate-500 uppercase">CURRENT (A)</span>
                      <div className="text-2xl font-extrabold text-cyan-400 tracking-tight">
                        {dcPresets[dcState].current}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <span>{isMl ? dcPresets[dcState].statusMl : dcPresets[dcState].statusEn}</span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.2 rounded uppercase ${
                          dcPresets[dcState].badge === 'short'
                            ? 'bg-rose-950 text-rose-400 border border-rose-800'
                            : dcPresets[dcState].badge === 'alert'
                            ? 'bg-amber-950 text-amber-400 border border-amber-800'
                            : dcPresets[dcState].badge === 'leakage'
                            ? 'bg-purple-950 text-purple-400 border border-purple-800'
                            : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        }`}
                      >
                        {dcPresets[dcState].badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {isMl ? dcPresets[dcState].descMl : dcPresets[dcState].descEn}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {isMl ? 'തകരാറുകൾ സിമുലേറ്റ് ചെയ്യുക:' : 'Simulate Failure Pattern:'}
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { key: 'normal', label: 'Normal Boot' },
                          { key: 'short', label: 'Direct Short' },
                          { key: 'pmic_stuck', label: '0.035A PMIC Stuck' },
                          { key: 'cpu_stuck', label: '0.145A CPU Hang' },
                          { key: 'dead', label: '0.000A Dead Key' },
                        ] as const
                      ).map((preset) => (
                        <button
                          key={preset.key}
                          onClick={() => setDcState(preset.key)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold text-left transition ${
                            dcState === preset.key
                              ? 'bg-amber-600 text-white font-bold shadow'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. USB CHARGING TESTER SIMULATOR */}
              {activeMeter.toolType === 'usb_meter' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                      <Gauge className="w-4 h-4" />
                      <span>{isMl ? 'യു.എസ്.ബി ടെസ്റ്റർ ഡിസ്പ്ലേ' : 'USB-C POWER TESTER'}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300">
                      {usbPresets[usbState].proto}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono">
                      <span className="text-[10px] text-slate-500 uppercase">VOLTAGE</span>
                      <div className="text-lg font-extrabold text-emerald-400">
                        {usbPresets[usbState].volts}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono">
                      <span className="text-[10px] text-slate-500 uppercase">CURRENT</span>
                      <div className="text-lg font-extrabold text-cyan-400">
                        {usbPresets[usbState].amps}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono">
                      <span className="text-[10px] text-slate-500 uppercase">POWER</span>
                      <div className="text-lg font-extrabold text-amber-400">
                        {usbPresets[usbState].watts}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
                    <strong className="text-white block">
                      {isMl ? 'ഡയഗ്നോസിസ് ഫലം:' : 'Instant Port Diagnosis:'}
                    </strong>
                    <p>{isMl ? usbPresets[usbState].diagMl : usbPresets[usbState].diagEn}</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {isMl ? 'ചാർജ്ജിംഗ് അവസ്ഥകൾ പരിശോധിക്കുക:' : 'Test Charging Handshakes:'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {(
                        [
                          { key: 'pd_12v', label: '12V Turbo PD' },
                          { key: 'qc_9v', label: '9V QC 3.0 Fast' },
                          { key: 'normal_5v', label: '5V 1A Slow' },
                          { key: 'fake', label: 'Fake Charging' },
                          { key: 'dead', label: '0.00A Dead Port' },
                        ] as const
                      ).map((preset) => (
                        <button
                          key={preset.key}
                          onClick={() => setUsbState(preset.key)}
                          className={`px-2 py-1.5 rounded-lg text-xs font-semibold text-center transition ${
                            usbState === preset.key
                              ? 'bg-emerald-600 text-white font-bold shadow'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. SMD HOT AIR & IRON SIMULATOR */}
              {activeMeter.toolType === 'smd_station' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1.5">
                      <Flame className="w-4 h-4" />
                      <span>SMD REWORK TEMPERATURE GUIDE</span>
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">Target Component Task</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-bold">
                        PRE-SET
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center font-mono">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-[10px] text-slate-500 block">TEMP</span>
                        <span className="text-base font-bold text-rose-400">330°C - 350°C</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-[10px] text-slate-500 block">AIRFLOW</span>
                        <span className="text-base font-bold text-cyan-300">Level 3 - 4</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-800/60 text-xs text-rose-200">
                    <strong className="text-white block mb-0.5">Crucial Thermal Rule:</strong>
                    Never force-pry a cold chip or shield! Allow solder alloy to fully liquefy in circular motions until the IC floats naturally.
                  </div>
                </div>
              )}

              {/* 5. OSCILLOSCOPE SIMULATOR */}
              {activeMeter.toolType === 'oscilloscope' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1.5">
                      <Radio className="w-4 h-4" />
                      <span>DSO WAVEFORM VIEWER</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 border border-purple-800 text-purple-300">
                      100 MHz 1GSa/s
                    </span>
                  </div>

                  <div className="h-32 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center font-mono text-xs text-purple-300 p-4 text-center">
                    <div>
                      <div className="text-emerald-400 font-bold mb-1">~/\_/\_/\_/\_/\_ 32.768 kHz</div>
                      <span className="text-[11px] text-slate-400">
                        Clean continuous sine/square wave at PMIC sleep crystal pins.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. THERMAL & ROSIN SIMULATOR */}
              {activeMeter.toolType === 'thermal_rosin' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-indigo-400 flex items-center gap-1.5">
                      <Eye className="w-4 h-4" />
                      <span>ROSIN & THERMAL SHORT PINPOINT</span>
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2">
                    <p className="leading-relaxed">
                      Coat the suspected circuit with dense white rosin fog. Connect DC power supply (1.2V, 2A limit).
                    </p>
                    <div className="p-2.5 rounded-lg bg-indigo-950/60 border border-indigo-800/80 text-indigo-300 font-mono text-[11px]">
                      The exact shorted capacitor liquefies its frosty white coating in under 0.2s, exposing the bare brown ceramic die.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Side: Detailed Modes, Specs & Bench Guidelines (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-400 font-bold uppercase tracking-wider">
                      {isMl ? activeMeter.tagMl : activeMeter.tagEn}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">
                      {isMl ? activeMeter.titleMl : activeMeter.titleEn}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {isMl ? activeMeter.summaryMl : activeMeter.summaryEn}
                </p>

                {/* Key Specs Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {activeMeter.keySpecs.map((spec, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-[10px] font-medium text-slate-400 block truncate">
                        {isMl ? spec.labelMl : spec.labelEn}
                      </span>
                      <span className="text-xs font-bold text-slate-200 block truncate mt-0.5">
                        {isMl ? spec.valueMl : spec.valueEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Bench Modes & Testing Sequences */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{isMl ? 'പ്രധാന പരിശോധനാ രീതികളും റേഞ്ചുകളും' : 'Key Operating Modes & Measurement Guidelines'}</span>
                </h4>

                <div className="space-y-2.5">
                  {activeMeter.modesOrSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-2 hover:border-slate-700 transition"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] text-cyan-300 font-mono">
                            {idx + 1}
                          </span>
                          {isMl ? step.nameMl : step.nameEn}
                        </span>

                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300 self-start sm:self-auto">
                          {step.rangeOrValue}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed pl-6">
                        {isMl ? step.techniqueMl : step.techniqueEn}
                      </p>

                      <div className="pl-6 pt-1">
                        <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-[11px] text-emerald-400 font-mono flex items-start gap-1.5">
                          <span className="font-bold text-slate-400 font-sans uppercase text-[10px]">
                            {isMl ? 'ടിപ്പ്:' : 'Bench Tip:'}
                          </span>
                          <span>{isMl ? step.benchTipMl : step.benchTipEn}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety Warning Card */}
              {activeMeter.warningEn && (
                <div className="p-4 rounded-xl bg-red-950/40 border border-red-800/80 text-xs text-red-200 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">
                      {isMl ? 'ബെഞ്ച് സുരക്ഷാ മുന്നറിയിപ്പ്' : 'Bench Protection Protocol'}
                    </strong>
                    <p className="leading-relaxed">
                      {isMl ? activeMeter.warningMl : activeMeter.warningEn}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
