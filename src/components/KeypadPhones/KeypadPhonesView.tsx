import React, { useState, useEffect } from 'react';
import { Language, KeypadModel, KeypadProblem } from '../../types';
import { translations } from '../../i18n/translations';
import { KEYPAD_MODELS_DATA } from '../../data/keypadPhonesData';
import {
  Smartphone,
  Search,
  Plus,
  Tv,
  Mic,
  Zap,
  BatteryCharging,
  Radio,
  Sliders,
  Copy,
  Check,
  Cpu,
  Layers,
  X,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface KeypadPhonesViewProps {
  lang: Language;
}

const STORAGE_KEY = 'fixbench_custom_keypad_models';

export const KeypadPhonesView: React.FC<KeypadPhonesViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  // State
  const [models, setModels] = useState<KeypadModel[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return [...KEYPAD_MODELS_DATA, ...parsed];
      }
    } catch (e) {
      console.warn('Failed to load custom keypad models', e);
    }
    return KEYPAD_MODELS_DATA;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeBrand, setActiveBrand] = useState<string>('all');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedProblemId, setCopiedProblemId] = useState<string | null>(null);

  // Modal State for adding custom keypad model
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newBrand, setNewBrand] = useState('Nokia');
  const [newModel, setNewModel] = useState('');
  const [newChipset, setNewChipset] = useState('MediaTek MT6261');
  const [newDisplayType, setNewDisplayType] = useState('14-pin solder ribbon');
  const [newBattery, setNewBattery] = useState('BL-5C');
  const [newProbTitleEn, setNewProbTitleEn] = useState('');
  const [newProbTitleMl, setNewProbTitleMl] = useState('');
  const [newProbCategory, setNewProbCategory] = useState<KeypadProblem['category']>('display');
  const [newJumperEn, setNewJumperEn] = useState('');
  const [newJumperMl, setNewJumperMl] = useState('');
  const [newStepsEn, setNewStepsEn] = useState('');
  const [newStepsMl, setNewStepsMl] = useState('');

  // Filter models
  const filteredModels = models.filter((m) => {
    const matchesBrand =
      activeBrand === 'all' ||
      m.brand.toLowerCase().includes(activeBrand.toLowerCase()) ||
      (activeBrand === 'custom' && m.id.startsWith('custom-'));

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      m.model.toLowerCase().includes(q) ||
      m.brand.toLowerCase().includes(q) ||
      (m.chipset && m.chipset.toLowerCase().includes(q)) ||
      m.problems.some(
        (p) =>
          p.titleEn.toLowerCase().includes(q) ||
          p.titleMl.toLowerCase().includes(q) ||
          p.jumperGuideEn.toLowerCase().includes(q) ||
          p.jumperGuideMl.toLowerCase().includes(q)
      );

    return matchesBrand && matchesSearch;
  });

  // Handle saving new custom keypad model
  const handleSaveCustomModel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModel.trim()) return;

    const customEntry: KeypadModel = {
      id: `custom-${Date.now()}`,
      brand: newBrand,
      model: newModel.trim(),
      chipset: newChipset.trim(),
      displayType: newDisplayType.trim(),
      batteryModel: newBattery.trim(),
      problems: [
        {
          id: `prob-${Date.now()}`,
          category: newProbCategory,
          titleEn: newProbTitleEn.trim() || 'Custom Keypad Hardware Solution',
          titleMl: newProbTitleMl.trim() || 'കസ്റ്റം കീപാഡ് ഹാർഡ്‌വെയർ സൊല്യൂഷൻ',
          symptomsEn: 'Custom technician bench observation',
          symptomsMl: 'ബെഞ്ചിലെ തകരാർ കുറിപ്പുകൾ',
          stepsEn: newStepsEn
            ? newStepsEn.split('\n').filter(Boolean)
            : ['Measure diode drop across solder tracks.', 'Apply jumper wire as indicated.'],
          stepsMl: newStepsMl
            ? newStepsMl.split('\n').filter(Boolean)
            : ['ട്രാക്കുകളിലെ ഡയോഡ് വാല്യൂ പരിശോധിക്കുക.', 'നിർദ്ദേശിച്ച പോയിന്റിലേക്ക് ജമ്പർ അടിക്കുക.'],
          jumperGuideEn: newJumperEn.trim() || 'Direct Jumper Wire',
          jumperGuideMl: newJumperMl.trim() || 'ഡയറക്റ്റ് ജമ്പർ വയർ',
        },
      ],
      notes: 'Added by technician to local database.',
    };

    const nextModels = [customEntry, ...models];
    setModels(nextModels);

    // Save only custom models to localStorage
    const customOnly = nextModels.filter((m) => m.id.startsWith('custom-'));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
    } catch (err) {
      console.warn('Storage save failed', err);
    }

    // Reset & close
    setShowAddModal(false);
    setNewModel('');
    setNewProbTitleEn('');
    setNewProbTitleMl('');
    setNewJumperEn('');
    setNewJumperMl('');
    setNewStepsEn('');
    setNewStepsMl('');
  };

  // 1-Tap Copy Jumper Solution
  const handleCopyJumper = (modelName: string, p: KeypadProblem) => {
    const text = isMl
      ? `📱 FixBench കീപാഡ് ഗൈഡ് - ${modelName}\n\n🔧 തകരാർ: ${p.titleMl}\n\n⚡ ജമ്പർ റൂട്ട്:\n${p.jumperGuideMl}\n\nപരിഹാര വഴികൾ:\n${p.stepsMl
          .map((s, i) => `${i + 1}. ${s}`)
          .join('\n')}\n\nവാല്യൂ: ${p.expectedGR || 'N/A'}`
      : `📱 FixBench Keypad Guide - ${modelName}\n\n🔧 Problem: ${p.titleEn}\n\n⚡ Jumper Route:\n${p.jumperGuideEn}\n\nSteps:\n${p.stepsEn
          .map((s, i) => `${i + 1}. ${s}`)
          .join('\n')}\n\nExpected GR: ${p.expectedGR || 'N/A'}`;

    navigator.clipboard.writeText(text);
    setCopiedProblemId(p.id);
    setTimeout(() => setCopiedProblemId(null), 2500);
  };

  const brandTabs = [
    { id: 'all', label: isMl ? 'എല്ലാം' : 'All Brands' },
    { id: 'Nokia', label: 'Nokia (105/106/150)' },
    { id: 'JioPhone', label: 'JioPhone (F220B/F90M)' },
    { id: 'Samsung', label: 'Samsung Guru (B310E)' },
    { id: 'Lava', label: 'Lava / Itel / Karbonn' },
    { id: 'custom', label: isMl ? 'കസ്റ്റം മോഡലുകൾ' : 'Custom Models' },
  ];

  const problemCategories = [
    { id: 'all', label: isMl ? 'എല്ലാ പ്രശ്നങ്ങളും' : 'All Problems' },
    { id: 'display', label: isMl ? 'ഡിസ്പ്ലേ / ലൈറ്റ്' : 'Display & Light' },
    { id: 'audio', label: isMl ? 'മൈക്ക് / സ്പീക്കർ' : 'Mic & Audio' },
    { id: 'keypad', label: isMl ? 'കീപാഡ് ബട്ടണുകൾ' : 'Keypad Keys' },
    { id: 'charging', label: isMl ? 'ചാർജ്ജിംഗ് എറർ' : 'Charging' },
    { id: 'power', label: isMl ? 'ഡെഡ് / ലോഗോ' : 'Power / Dead' },
    { id: 'network', label: isMl ? 'നെറ്റ്‌വർക്ക്' : 'Network / SIM' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-800/80 text-cyan-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {isMl ? 'കീപാഡ് ഫോൺ റിപ്പയറിംഗ് ഹബ്' : 'Keypad Mobiles Repairing Hub'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold uppercase">
                  100% OFFLINE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'നോക്കിയ, ജിയോഫോൺ, സാംസങ് ഗുരു, ലാവ, ഐടെൽ ഫോണുകളുടെ ജമ്പർ വഴികളും പിൻഔട്ടുകളും'
                  : 'Complete pinouts, white LCD jumpers, universal mic mods, and dead troubleshooting for feature phones'}
              </p>
            </div>
          </div>

          {/* Action: Add Custom Keypad Model Button */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isMl ? '+ കസ്റ്റം മോഡൽ ചേർക്കുക' : '+ Add Custom Model'}</span>
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {brandTabs.map((brand) => (
              <button
                key={brand.id}
                onClick={() => setActiveBrand(brand.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  activeBrand === brand.id
                    ? 'bg-cyan-600 text-white shadow'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {brand.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isMl ? 'മോഡൽ അല്ലെങ്കിൽ തകരാർ തിരയുക...' : 'Search model or fault...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {problemCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                activeCategory === cat.id
                  ? 'bg-slate-800 text-cyan-300 border border-cyan-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Models Directory List */}
      <div className="space-y-6">
        {filteredModels.map((item) => {
          const visibleProblems = item.problems.filter(
            (p) => activeCategory === 'all' || p.category === activeCategory
          );

          if (visibleProblems.length === 0) return null;

          return (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4"
            >
              {/* Model Header Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center text-cyan-400 font-bold text-sm">
                    {item.brand[0]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      {item.brand} {item.model}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-400 mt-0.5">
                      {item.chipset && (
                        <span className="font-mono text-cyan-300 flex items-center gap-1">
                          <Cpu className="w-3 h-3" /> {item.chipset}
                        </span>
                      )}
                      {item.displayType && <span>• {item.displayType}</span>}
                      {item.batteryModel && (
                        <span className="font-mono text-amber-300">• Batt: {item.batteryModel}</span>
                      )}
                    </div>
                  </div>
                </div>

                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 self-start sm:self-auto">
                  {visibleProblems.length} {isMl ? 'സൊല്യൂഷനുകൾ' : 'solutions'}
                </span>
              </div>

              {/* Problems Cards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {visibleProblems.map((prob) => (
                  <div
                    key={prob.id}
                    className="bg-slate-950 border border-slate-800/90 rounded-xl p-4 space-y-3 flex flex-col justify-between hover:border-slate-700 transition"
                  >
                    <div className="space-y-3">
                      {/* Problem Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold mb-1 ${
                              prob.category === 'display'
                                ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                                : prob.category === 'audio'
                                ? 'bg-purple-950 text-purple-300 border border-purple-800'
                                : prob.category === 'power'
                                ? 'bg-rose-950 text-rose-300 border border-rose-800'
                                : prob.category === 'charging'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {prob.category}
                          </span>
                          <h4 className="text-sm font-bold text-white">
                            {isMl ? prob.titleMl : prob.titleEn}
                          </h4>
                          <p className="text-xs text-rose-300/90 font-medium mt-0.5">
                            {isMl ? prob.symptomsMl : prob.symptomsEn}
                          </p>
                        </div>
                      </div>

                      {/* Jumper Route Callout */}
                      <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/70 text-xs space-y-1">
                        <strong className="text-cyan-300 font-mono text-[11px] uppercase tracking-wide block">
                          ⚡ {isMl ? 'ജമ്പർ വയർ കണക്ഷൻ:' : 'Jumper Wire Route:'}
                        </strong>
                        <p className="text-white font-medium leading-relaxed">
                          {isMl ? prob.jumperGuideMl : prob.jumperGuideEn}
                        </p>
                      </div>

                      {/* Step by Step Checklist */}
                      <div className="space-y-1 text-xs text-slate-300">
                        <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                          {isMl ? 'പരിശോധനാ വഴികൾ:' : 'Testing Procedure:'}
                        </span>
                        <ul className="space-y-1">
                          {(isMl ? prob.stepsMl : prob.stepsEn).map((st, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-1.5 leading-relaxed">
                              <span className="text-cyan-400 font-bold">•</span>
                              <span>{st}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Voltages & Expected GR Specs */}
                      {(prob.keyVoltages || prob.expectedGR) && (
                        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-2 border-t border-slate-900">
                          {prob.keyVoltages && (
                            <div>
                              <span className="text-slate-500 block">VOLTAGE</span>
                              <span className="text-emerald-300 font-bold">{prob.keyVoltages}</span>
                            </div>
                          )}
                          {prob.expectedGR && (
                            <div>
                              <span className="text-slate-500 block">DIODE (GR)</span>
                              <span className="text-cyan-300 font-bold">{prob.expectedGR}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Copy Jumper Button */}
                    <div className="pt-2 border-t border-slate-900 flex justify-end">
                      <button
                        onClick={() => handleCopyJumper(item.model, prob)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition ${
                          copiedProblemId === prob.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                        }`}
                      >
                        {copiedProblemId === prob.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedProblemId === prob.id ? (isMl ? 'കോപ്പി ചെയ്തു!' : 'Copied!') : (isMl ? 'ജമ്പർ കോപ്പി ചെയ്യുക' : 'Copy Jumper')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Keypad Model Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-5 space-y-4 shadow-2xl animate-fadeIn my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-cyan-400" />
                <span>{isMl ? 'കസ്റ്റം കീപാഡ് മോഡൽ ചേർക്കുക' : 'Add Custom Keypad Phone Model'}</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomModel} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">{isMl ? 'ബ്രാൻഡ്:' : 'Brand:'}</label>
                  <input
                    type="text"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    required
                    placeholder="e.g. Nokia, Itel, Lava"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">{isMl ? 'മോഡൽ പേര്:' : 'Model Name:'}</label>
                  <input
                    type="text"
                    value={newModel}
                    onChange={(e) => setNewModel(e.target.value)}
                    required
                    placeholder="e.g. Nokia 110 4G, Itel it2171"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Chipset:</label>
                  <input
                    type="text"
                    value={newChipset}
                    onChange={(e) => setNewChipset(e.target.value)}
                    placeholder="SC6531E / MT6261"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Display Flex:</label>
                  <input
                    type="text"
                    value={newDisplayType}
                    onChange={(e) => setNewDisplayType(e.target.value)}
                    placeholder="14-pin / 24-pin"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Battery:</label>
                  <input
                    type="text"
                    value={newBattery}
                    onChange={(e) => setNewBattery(e.target.value)}
                    placeholder="BL-5C"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-semibold">{isMl ? 'തകരാർ കാറ്റഗറി:' : 'Fault Category:'}</label>
                <select
                  value={newProbCategory}
                  onChange={(e) => setNewProbCategory(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                >
                  <option value="display">Display / White Screen / No Light</option>
                  <option value="audio">Microphone / Speaker / Headphone</option>
                  <option value="keypad">Keypad Matrix Keys Dead</option>
                  <option value="charging">Charging / Not Charging / Error</option>
                  <option value="power">Dead / Short / Logo Freeze</option>
                  <option value="network">Network / SIM / Emergency</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Problem Title (EN):</label>
                  <input
                    type="text"
                    value={newProbTitleEn}
                    onChange={(e) => setNewProbTitleEn(e.target.value)}
                    placeholder="e.g. White LCD Jumper"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Problem Title (മലയാളം):</label>
                  <input
                    type="text"
                    value={newProbTitleMl}
                    onChange={(e) => setNewProbTitleMl(e.target.value)}
                    placeholder="ഉദാ: വൈറ്റ് ഡിസ്പ്ലേ ജമ്പർ"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-semibold">Jumper Wire Connection (EN & ML):</label>
                <input
                  type="text"
                  value={newJumperEn}
                  onChange={(e) => setNewJumperEn(e.target.value)}
                  placeholder="Keypad LED Anode (+) -> LCD Ribbon Pin 1"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none mb-1.5"
                />
                <input
                  type="text"
                  value={newJumperMl}
                  onChange={(e) => setNewJumperMl(e.target.value)}
                  placeholder="കീപാഡ് എൽ.ഇ.ഡി (+) -> എൽ.സി.ഡി പിൻ 1"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white focus:border-cyan-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold shadow"
                >
                  Save Model
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
