import React, { useState, useMemo } from 'react';
import { Language } from '../../types';
import { SCHEMATIC_DICTIONARY, SchematicCode } from '../../data/learningData';
import {
  BookA,
  Search,
  Zap,
  Activity,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';

interface SchematicDictionaryProps {
  lang: Language;
}

export const SchematicDictionary: React.FC<SchematicDictionaryProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'power' | 'signal' | 'circuit'>('all');

  const filteredCodes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return SCHEMATIC_DICTIONARY.filter((entry) => {
      if (selectedCategory !== 'all' && entry.category !== selectedCategory) return false;

      if (!q) return true;
      const combined = `${entry.code} ${entry.fullNameEn} ${entry.fullNameMl} ${entry.meaningEn} ${entry.meaningMl}`.toLowerCase();
      return combined.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-6">
      {/* Header and Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/40 text-emerald-400">
              <BookA className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {isMl ? 'സ്കീമാറ്റിക് ഷോർട്ട് കോഡ് നിഘണ്ടു (A to Z)' : 'Schematic Short Codes & Abbreviations'}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'പവർ ലൈനുകൾ, സിഗ്നൽ ബസുകൾ, സർക്യൂട്ട് കോഡുകൾ എന്നിവയുടെ വിശദീകരണവും ഡയഗ്നോസ്റ്റിക് ടിപ്പുകളും'
                  : 'A-to-Z lookup for mobile motherboard rail names, signal buses, and hardware protection codes'}
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isMl ? 'കോഡ് തിരയുക (VBUS, MIPI, OVP)...' : 'Search code (VPH, SDA, LDO)...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800 pt-3">
          {[
            { id: 'all', label: isMl ? 'എല്ലാ കോഡുകളും' : 'All Codes' },
            { id: 'power', label: isMl ? 'പവർ റെയിലുകൾ (Power)' : 'Power Rails' },
            { id: 'signal', label: isMl ? 'സിഗ്നലുകൾ & ബസുകൾ (Signals)' : 'Signals & Buses' },
            { id: 'circuit', label: isMl ? 'സർക്യൂട്ട് കോഡുകൾ (Circuits)' : 'Circuit Codes' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dictionary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredCodes.map((entry, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow space-y-2.5 hover:border-slate-700 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono font-black text-base text-cyan-400">
                  {entry.code}
                </span>
                <span
                  className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                    entry.category === 'power'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : entry.category === 'signal'
                      ? 'bg-purple-950 text-purple-300 border border-purple-800'
                      : 'bg-slate-850 text-slate-300 border border-slate-700'
                  }`}
                >
                  {entry.category}
                </span>
              </div>

              <h4 className="text-xs font-bold text-white mb-1">
                {isMl ? entry.fullNameMl : entry.fullNameEn}
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed mb-2">
                {isMl ? entry.meaningMl : entry.meaningEn}
              </p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
              {entry.typicalVoltage && (
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-slate-400 font-sans">{isMl ? 'വോൾട്ടേജ്:' : 'Typical Voltage:'}</span>
                  <span className="text-emerald-400 font-bold">{entry.typicalVoltage}</span>
                </div>
              )}
              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                <strong className="text-cyan-300 block mb-0.5">{isMl ? 'ഡയഗ്നോസ്റ്റിക് ടിപ്പ്:' : 'Diagnostic Tip:'}</strong>
                <p className="leading-tight">{isMl ? entry.diagnosticTipMl : entry.diagnosticTipEn}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
