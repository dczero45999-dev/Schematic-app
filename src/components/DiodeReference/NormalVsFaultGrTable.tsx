import React, { useState, useEffect, useMemo } from 'react';
import { Language } from '../../types';
import {
  Search,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Activity,
  Layers,
  HelpCircle,
  Zap,
  Info,
} from 'lucide-react';

export interface MstGrEntry {
  id: string;
  line: string;
  voltage?: string;
  normalGR: string;
  faultGR: string;
  meaning: string;
  meaningMl: string;
  category: 'power' | 'display' | 'audio' | 'data' | 'charging';
}

const DEFAULT_MST_GR_ENTRIES: MstGrEntry[] = [
  {
    id: 'gr-1',
    line: 'VBUS (5.0V Charging Input)',
    voltage: '5.0V DC',
    normalGR: '0.450 – 0.650 V',
    faultGR: '0.000V (Short) / OL (Open)',
    meaning: '0.000V: OVP IC, C-Type pin, or Charger IC shorted to GND. OL: Main flex cut or charging sub-board track broken.',
    meaningMl: '0.000V: OVP IC അല്ലെങ്കിൽ ചാർജർ IC ഷോർട്ട്. OL: മെയിൻ ഫ്ലെക്സ് കട്ടായി അല്ലെങ്കിൽ സബ് ബോർഡ് ട്രാക്ക് ഓപ്പൺ.',
    category: 'charging',
  },
  {
    id: 'gr-2',
    line: 'VBAT (Battery Positive Rail)',
    voltage: '3.7V – 4.35V',
    normalGR: '0.350 – 0.550 V',
    faultGR: '0.000V (Dead Short) / 0.080V (Leakage)',
    meaning: '0.000V: Primary battery rail short (DC Supply hits amp limit immediately on connect). 0.080V: Battery draining rapidly.',
    meaningMl: '0.000V: പ്രൈമറി ബാറ്ററി ലൈൻ ഷോർട്ട് (ഡിസി കണക്ട് ചെയ്യുമ്പോൾ തന്നെ കറന്റ് അടിക്കുന്നു). 0.080V: ബാറ്ററി വേഗത്തിൽ തീരുന്നു.',
    category: 'power',
  },
  {
    id: 'gr-3',
    line: 'VPH_PWR / VDD_MAIN (System Rail)',
    voltage: '3.8V – 4.2V',
    normalGR: '0.300 – 0.500 V',
    faultGR: '< 0.050V (VPH Short) / 0.120V (Low)',
    meaning: '< 0.050V: Total dead phone. Heating around Charging IC / PMIC. Use rosin smoke at 3.8V 2A to find shorted capacitor.',
    meaningMl: '< 0.050V: ഫോൺ പൂർണ്ണമായും ഡെഡ്. ചാർജിങ് IC / PMIC ചൂടാകുന്നു. റോസിൻ സ്മോക്ക് ഉപയോഗിക്കുക.',
    category: 'power',
  },
  {
    id: 'gr-4',
    line: 'Backlight LED_A (Anode Boost Rail)',
    voltage: '20V – 35V Boost',
    normalGR: '0.400 – 0.650 V',
    faultGR: 'OL (Open) / 0.000V (Diode Short)',
    meaning: 'OL: 10uH Boost coil open, Schottky diode burnt open, or LCD connector pin broken. 0.000V: Schottky diode shorted.',
    meaningMl: 'OL: ബൂസ്റ്റ് കോയിൽ ഓപ്പൺ അല്ലെങ്കിൽ ഡയോഡ് കരിഞ്ഞു. 0.000V: ഷോട്ട്കി ഡയോഡ് ഷോർട്ട്.',
    category: 'display',
  },
  {
    id: 'gr-5',
    line: 'Backlight LED_K1 / LED_K2 (Cathodes)',
    voltage: 'GND Sink (~0.8V)',
    normalGR: '0.550 – 0.750 V',
    faultGR: 'OL (Open Loop) / < 0.100V',
    meaning: 'OL: Internal LED string disconnected inside LCD panel or filter resistor missing. Screen stays black with flashlight test.',
    meaningMl: 'OL: ഡിസ്പ്ലേയ്ക്കുള്ളിലെ എൽ.ഇ.ഡി സ്ട്രിംഗ് കട്ടായി. ടോർച്ച് അടിച്ചാൽ ചിത്രം കാണാം ലൈറ്റ് വരില്ല.',
    category: 'display',
  },
  {
    id: 'gr-6',
    line: 'MIPI Differential Pairs (D0-D3, CLK)',
    voltage: '1.2V / 0.4V P-P',
    normalGR: '0.350 – 0.450 V (Balanced)',
    faultGR: 'Pair Mismatch > 0.030V or OL',
    meaning: 'Mismatched pair or OL indicates 0-ohm EMI filter coil damaged or CPU solder ball cracked. Results in blank/blue screen.',
    meaningMl: 'ജോഡികൾ തമ്മിൽ 0.030V വ്യത്യാസമോ OL-ഓ വന്നാൽ EMI ഫിൽട്ടറോ CPU ബോൾ കട്ടോ ആണ്. നീല/വെളുത്ത സ്ക്രീൻ വരും.',
    category: 'display',
  },
  {
    id: 'gr-7',
    line: 'I2C_SDA / I2C_SCL (Touch & Sensors)',
    voltage: '1.8V Pull-Up',
    normalGR: '0.400 – 0.600 V (Equal)',
    faultGR: '0.000V (Bus Held Low) / OL',
    meaning: '0.000V: One IC on the I2C bus is defective and clamping the bus low, causing touch or camera failure. OL: 2.2k pull-up open.',
    meaningMl: '0.000V: I2C ബസിലെ ഏതെങ്കിലും IC ഷോർട്ടായി ലൈൻ ലോ ആക്കി വച്ചിരിക്കുന്നു. ടച്ച് പ്രവർത്തിക്കില്ല.',
    category: 'data',
  },
  {
    id: 'gr-8',
    line: 'SPK_P / SPK_N (Loudspeaker Audio)',
    voltage: 'AC Audio Out',
    normalGR: '0.350 – 0.450 V (Equal)',
    faultGR: 'OL (Broken) / 0.000V (PA Short)',
    meaning: 'OL: Ringer box contact bent, coil blown, or sub-flex broken. 0.000V: Audio Power Amplifier IC (e.g. AW87318) shorted.',
    meaningMl: 'OL: റിംഗർ ബോക്സ് കോയിൽ കട്ട് അല്ലെങ്കിൽ സബ് ഫ്ലെക്സ് ട്രാക്ക് കട്ട്. 0.000V: ഓഡിയോ PA IC ഷോർട്ട്.',
    category: 'audio',
  },
  {
    id: 'gr-9',
    line: 'Battery NTC / Thermistor (ID / Temp)',
    voltage: '1.8V / 2.8V Bias',
    normalGR: '0.450 – 0.700 V',
    faultGR: 'OL (Open) / 0.000V',
    meaning: 'OL / 0.000V: Phone shows "Battery Temperature Too Low / High, Charging Paused" warning icon. Check NTC 10k resistor.',
    meaningMl: 'OL / 0.000V: "ബാറ്ററി ടെമ്പറേച്ചർ ഹൈ/ലോ" വാണിംഗ് കാണിക്കുന്നു. സബ് ബോർഡിലെ തെർമിസ്റ്റർ മാറ്റുക.',
    category: 'charging',
  },
  {
    id: 'gr-10',
    line: 'PWR_KEY (Power Button On-Key)',
    voltage: '1.8V – 4.0V High',
    normalGR: '0.500 – 0.750 V',
    faultGR: '0.000V (Stuck) / OL (Cut Track)',
    meaning: '0.000V: Power key stuck or ESD diode shorted — causes continuous bootloop restart. OL: Track broken — phone won\'t turn on.',
    meaningMl: '0.000V: പവർ കീ ഷോർട്ടായി (ഫോൺ ഓൺ ആയി റീസ്റ്റാർട്ട് ആയിക്കൊണ്ടിരിക്കും). OL: ട്രാക്ക് കട്ടായി (ഓൺ ആകില്ല).',
    category: 'power',
  },
];

interface NormalVsFaultGrTableProps {
  lang: Language;
}

export const NormalVsFaultGrTable: React.FC<NormalVsFaultGrTableProps> = ({ lang }) => {
  const isMl = lang === 'ml';
  const [entries, setEntries] = useState<MstGrEntry[]>(() => {
    try {
      const stored = localStorage.getItem('mst_gr');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // fallback
    }
    return DEFAULT_MST_GR_ENTRIES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [newLine, setNewLine] = useState('');
  const [newVoltage, setNewVoltage] = useState('');
  const [newNormalGR, setNewNormalGR] = useState('');
  const [newFaultGR, setNewFaultGR] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newMeaningMl, setNewMeaningMl] = useState('');
  const [newCategory, setNewCategory] = useState<MstGrEntry['category']>('power');

  useEffect(() => {
    try {
      localStorage.setItem('mst_gr', JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return entries.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.line.toLowerCase().includes(q) ||
        item.normalGR.toLowerCase().includes(q) ||
        item.faultGR.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.meaningMl.toLowerCase().includes(q) ||
        (item.voltage || '').toLowerCase().includes(q)
      );
    });
  }, [entries, searchQuery, selectedCategory]);

  const handleAddEntry = () => {
    if (!newLine.trim()) return;
    const newEntry: MstGrEntry = {
      id: `gr-custom-${Date.now()}`,
      line: newLine.trim(),
      voltage: newVoltage.trim() || undefined,
      normalGR: newNormalGR.trim() || '0.250 – 0.750 V',
      faultGR: newFaultGR.trim() || '0.000V (Short) / OL',
      meaning: newMeaning.trim() || 'Check connected IC and filter capacitors.',
      meaningMl: newMeaningMl.trim() || (isMl ? 'കണക്ട് ചെയ്തിരിക്കുന്ന IC-യും കപ്പാസിറ്ററുകളും പരിശോധിക്കുക.' : 'Check connected IC.'),
      category: newCategory,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setShowAddModal(false);
    setNewLine('');
    setNewVoltage('');
    setNewNormalGR('');
    setNewFaultGR('');
    setNewMeaning('');
    setNewMeaningMl('');
  };

  const handleDelete = (id: string) => {
    if (!window.confirm(isMl ? 'ഈ റീഡിംഗ് നീക്കം ചെയ്യണമെന്നുണ്ടോ?' : 'Delete this GR reading note?')) return;
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleResetDefaults = () => {
    if (!window.confirm(isMl ? 'ഡിഫോൾട്ട് റീഡിംഗുകളിലേക്ക് റീസെറ്റ് ചെയ്യണോ?' : 'Reset to default standard GR readings?')) return;
    setEntries(DEFAULT_MST_GR_ENTRIES);
    localStorage.removeItem('mst_gr');
  };

  return (
    <div className="space-y-4">
      {/* Top Banner & Description */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-600/20 border border-red-500/40 text-red-400">
              <Activity className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-white text-sm sm:text-base tracking-tight">
              {isMl ? 'നോർമൽ GR vs ഫോൾട്ട് GR റഫറൻസ് ടേബിൾ' : 'Normal GR vs Fault GR Quick Comparison'}
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950/80 border border-red-800 text-red-300 font-bold">
              MST_GR Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {isMl
              ? 'മൾട്ടിമീറ്റർ ഡയോഡ് മോഡ് (റെഡ് പ്രോബ് GND, ബ്ലാക്ക് ടെസ്റ്റ് പോയിന്റിൽ). സാധാരണ വാല്യൂവും തകരാർ ലക്ഷണങ്ങളും.'
              : 'DMM Diode Mode (Red probe on Ground, Black probe on Test Point). Expected range vs fault symptom interpretation.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-md transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isMl ? '+ പുതിയ GR ചേർക്കുക' : '+ Add GR Reading'}</span>
          </button>
          <button
            onClick={handleResetDefaults}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white border border-slate-700 transition"
            title="Reset to standard defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter Chips & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {[
            { id: 'all', label: isMl ? 'എല്ലാം' : 'All Lines' },
            { id: 'power', label: isMl ? 'പവർ (VBAT/VPH)' : 'Power Lines' },
            { id: 'charging', label: isMl ? 'ചാർജിങ് (VBUS)' : 'Charging' },
            { id: 'display', label: isMl ? 'ഡിസ്പ്ലേ / ലൈറ്റ്' : 'Display & Backlight' },
            { id: 'data', label: isMl ? 'I2C / ഡാറ്റ' : 'Data & Bus' },
            { id: 'audio', label: isMl ? 'ഓഡിയോ / സ്പീക്കർ' : 'Audio' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isMl ? 'ട്രാക്ക് അല്ലെങ്കിൽ ഫോൾട്ട് തിരയുക...' : 'Search line or symptom...'}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/80"
          />
        </div>
      </div>

      {/* Comparison Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
              <tr>
                <th className="py-3 px-4 min-w-[180px]">{isMl ? 'ട്രാക്ക് / ലൈൻ' : 'Line / Connector'}</th>
                <th className="py-3 px-4 w-36 text-emerald-400">{isMl ? 'നോർമൽ GR' : 'Normal GR (V)'}</th>
                <th className="py-3 px-4 w-44 text-amber-400">{isMl ? 'ഫോൾട്ട് GR' : 'Fault GR Condition'}</th>
                <th className="py-3 px-4 min-w-[240px]">{isMl ? 'തകരാറും പരിഹാരവും' : 'Fault Symptom & Root Cause'}</th>
                <th className="py-3 px-4 w-12 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {filteredEntries.map((row) => (
                <tr key={row.id} className="hover:bg-slate-850/60 transition group">
                  {/* Line / Name */}
                  <td className="py-3 px-4">
                    <div className="font-mono font-bold text-white flex items-center gap-1.5">
                      <span className="text-red-400">⚡</span>
                      <span>{row.line}</span>
                    </div>
                    {row.voltage && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-slate-400 inline-block mt-1">
                        {row.voltage}
                      </span>
                    )}
                  </td>

                  {/* Normal GR */}
                  <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                    <span className="px-2 py-1 rounded bg-emerald-950/60 border border-emerald-700/80 inline-block">
                      {row.normalGR}
                    </span>
                  </td>

                  {/* Fault GR */}
                  <td className="py-3 px-4 font-mono font-bold text-amber-300">
                    <span className="px-2 py-1 rounded bg-amber-950/50 border border-amber-800/80 inline-block">
                      {row.faultGR}
                    </span>
                  </td>

                  {/* Meaning / Action */}
                  <td className="py-3 px-4 text-slate-300 leading-relaxed">
                    {isMl ? row.meaningMl : row.meaning}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleDelete(row.id)}
                      className="p-1 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition rounded"
                      title="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredEntries.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 font-mono">
                    {isMl ? 'റീഡിംഗുകൾ ഒന്നും കണ്ടെത്തിയില്ല' : 'No GR readings matched your query'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Custom Entry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-red-500" />
                {isMl ? 'പുതിയ GR റീഡിംഗ് ചേർക്കുക' : 'Add Custom GR Reading'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  {isMl ? 'ലൈൻ / സിഗ്നൽ നാമം *' : 'Line / Rail Name *'}
                </label>
                <input
                  type="text"
                  value={newLine}
                  onChange={(e) => setNewLine(e.target.value)}
                  placeholder="e.g. VBUS_5V, VREG_L6_1P8"
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">
                    {isMl ? 'വോൾട്ടേജ് (ഓപ്ഷണൽ)' : 'Voltage (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={newVoltage}
                    onChange={(e) => setNewVoltage(e.target.value)}
                    placeholder="e.g. 1.8V DC"
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">
                    {isMl ? 'കാറ്റഗറി' : 'Category'}
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-white"
                  >
                    <option value="power">Power (VBAT/VPH)</option>
                    <option value="charging">Charging (VBUS)</option>
                    <option value="display">Display & Backlight</option>
                    <option value="data">Data / Bus</option>
                    <option value="audio">Audio</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">
                    {isMl ? 'നോർമൽ GR വാല്യൂ' : 'Normal GR Range'}
                  </label>
                  <input
                    type="text"
                    value={newNormalGR}
                    onChange={(e) => setNewNormalGR(e.target.value)}
                    placeholder="0.350 – 0.550 V"
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-emerald-400 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">
                    {isMl ? 'ഫോൾട്ട് GR വാല്യൂ' : 'Fault GR Condition'}
                  </label>
                  <input
                    type="text"
                    value={newFaultGR}
                    onChange={(e) => setNewFaultGR(e.target.value)}
                    placeholder="0.000V / OL"
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-amber-300 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  {isMl ? 'തകരാറും ലക്ഷണവും (EN)' : 'Fault Symptom & Root Cause (EN)'}
                </label>
                <textarea
                  rows={2}
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  placeholder="Explain what causes 0.000V short or OL open on this line..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  {isMl ? 'തകരാറും ലക്ഷണവും (മലയാളം)' : 'Fault Symptom & Root Cause (ML)'}
                </label>
                <textarea
                  rows={2}
                  value={newMeaningMl}
                  onChange={(e) => setNewMeaningMl(e.target.value)}
                  placeholder="മലയാളത്തിലുള്ള വിശദീകരണം..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                {isMl ? 'റദ്ദാക്കുക' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleAddEntry}
                disabled={!newLine.trim()}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white font-bold"
              >
                {isMl ? 'സേവ് ചെയ്യുക' : 'Save Reading'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
