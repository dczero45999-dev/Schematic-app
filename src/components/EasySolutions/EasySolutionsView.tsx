import React, { useState } from 'react';
import { Language, EasySolution } from '../../types';
import { translations } from '../../i18n/translations';
import { EASY_SOLUTIONS_DATA } from '../../data/easySolutionsData';
import {
  Sparkles,
  Zap,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  RotateCcw,
  Smartphone,
  Copy,
  Check,
  ShieldAlert,
  Headphones,
  Mic,
  BatteryCharging,
  Layers,
  Wrench,
} from 'lucide-react';

interface EasySolutionsViewProps {
  lang: Language;
}

export const EasySolutionsView: React.FC<EasySolutionsViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter solutions
  const filteredSolutions = EASY_SOLUTIONS_DATA.filter((sol) => {
    const matchesCat = activeCategory === 'all' || sol.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      sol.titleEn.toLowerCase().includes(q) ||
      sol.titleMl.toLowerCase().includes(q) ||
      sol.quickFixEn.toLowerCase().includes(q) ||
      sol.quickFixMl.toLowerCase().includes(q) ||
      sol.stepsEn.some((s) => s.toLowerCase().includes(q)) ||
      sol.stepsMl.some((s) => s.toLowerCase().includes(q));

    return matchesCat && matchesSearch;
  });

  const handleCopy = (sol: EasySolution) => {
    const text = isMl
      ? `🛠️ FixBench - ${sol.titleMl}\n\n📌 പരിഹാരം: ${sol.quickFixMl}\n\nചെയ്യേണ്ട വഴികൾ:\n${sol.stepsMl
          .map((s, i) => `${i + 1}. ${s}`)
          .join('\n')}\n\n⚠️ ശ്രദ്ധിക്കുക: ${sol.precautionMl}`
      : `🛠️ FixBench Quick Fix - ${sol.titleEn}\n\n📌 Solution: ${sol.quickFixEn}\n\nSteps:\n${sol.stepsEn
          .map((s, i) => `${i + 1}. ${s}`)
          .join('\n')}\n\n⚠️ Caution: ${sol.precautionEn}`;

    navigator.clipboard.writeText(text);
    setCopiedId(sol.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const categories = [
    { id: 'all', label: isMl ? 'എല്ലാം' : 'All Fixes', icon: Sparkles },
    { id: 'restart', label: isMl ? 'ഫോഴ്സ് റീസ്റ്റാർട്ട്' : 'Force Restart', icon: RotateCcw },
    { id: 'port', label: isMl ? 'പോർട്ട് ക്ലീനിംഗ്' : 'Port Cleaning', icon: Wrench },
    { id: 'connector', label: isMl ? 'FPC കണക്ടർ' : 'FPC Connectors', icon: Layers },
    { id: 'static', label: isMl ? 'സ്റ്റാറ്റിക് ഡ്രെയിൻ' : 'Static Drain', icon: Zap },
    { id: 'charging', label: isMl ? 'ഫേക്ക് ചാർജ്ജിംഗ്' : 'Fake Charge', icon: BatteryCharging },
    { id: 'headphone', label: isMl ? 'ഹെഡ്‌ഫോൺ ചിഹ്നം' : 'Headphone Icon', icon: Headphones },
    { id: 'mic', label: isMl ? 'മൈക്ക് & സ്പീക്കർ മെഷ്' : 'Mic / Ear Mesh', icon: Mic },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-800/80 text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {isMl ? 'ഈസി സൊല്യൂഷൻസ് (ഷോപ്പ് ഫ്ലോർ ക്വിക്ക് ഫിക്സുകൾ)' : 'Easy Solutions (Quick 1-Tap Fixes Hub)'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300 font-bold uppercase">
                  SHOP FLOOR
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'ഫോൺ അഴിക്കാതെയും ലളിതമായ വഴികളിലൂടെയും കസ്റ്റമർ കംപ്ലയിന്റുകൾ 2 മിനിറ്റിൽ തീർക്കാനുള്ള ട്രിക്സ്'
                  : 'Fast shop-floor troubleshooting: Force restart combos, port lint extraction, static drain & headphone bypass'}
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isMl ? 'പ്രശ്നം തിരയുക...' : 'Search quick fixes...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-slate-800">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-amber-600 text-white shadow'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Solutions Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredSolutions.map((sol) => (
          <div
            key={sol.id}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4 hover:border-amber-500/50 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Card Top Title & Badges */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white">
                    {isMl ? sol.titleMl : sol.titleEn}
                  </h3>
                  <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                    {isMl ? sol.quickFixMl : sol.quickFixEn}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 font-bold whitespace-nowrap">
                    {sol.successRate}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>{sol.timeMinutes}</span>
                  </span>
                </div>
              </div>

              {/* Step by Step instructions */}
              <div className="bg-slate-950 rounded-lg p-3 border border-slate-800/80 space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                  {isMl ? 'ചെയ്യേണ്ട കൃത്യമായ രീതി:' : 'Procedure:'}
                </span>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {(isMl ? sol.stepsMl : sol.stepsEn).map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-4 h-4 rounded-full bg-amber-950 border border-amber-800 text-amber-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bench Precaution / Caution Card */}
              <div className="p-3 rounded-lg bg-red-950/30 border border-red-900/60 text-xs text-red-200 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-rose-300 block mb-0.5">
                    {isMl ? 'ടെക്നീഷ്യൻ ശ്രദ്ധിക്കുക:' : 'Technician Caution:'}
                  </strong>
                  <p className="text-[11px] leading-relaxed">
                    {isMl ? sol.precautionMl : sol.precautionEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 1-Tap Copy Action */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                {isMl ? 'ഷോപ്പിൽ സഹായത്തിന് പങ്കിടാം' : 'Ready for shop-floor quick triage'}
              </span>

              <button
                onClick={() => handleCopy(sol)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  copiedId === sol.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
              >
                {copiedId === sol.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === sol.id ? (isMl ? 'കോപ്പി ചെയ്തു!' : 'Copied!') : (isMl ? 'കോപ്പി ചെയ്യുക' : 'Copy Steps')}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
