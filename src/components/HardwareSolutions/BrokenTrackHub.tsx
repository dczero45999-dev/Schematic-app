import React, { useState } from 'react';
import { Language } from '../../types';
import {
  GitFork,
  ArrowRight,
  Tv,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Layers,
  Wrench,
  Search,
  Sparkles,
} from 'lucide-react';

interface BrokenTrackHubProps {
  lang: Language;
}

interface JumperCard {
  id: string;
  brand: string;
  model: string;
  lineName: string;
  fromPoint: string;
  toPoint: string;
  wireGauge: string;
  expectedGR: string;
  voltage: string;
  symptomEn: string;
  symptomMl: string;
  notesEn: string;
  notesMl: string;
}

export const BrokenTrackHub: React.FC<BrokenTrackHubProps> = ({ lang }) => {
  const isMl = lang === 'ml';
  const [activeTab, setActiveTab] = useState<'jumpers' | 'blank_display' | 'fpc_pinout'>('jumpers');
  const [filterQuery, setFilterQuery] = useState('');

  const jumperCards: JumperCard[] = [
    {
      id: 'j-1',
      brand: 'Samsung',
      model: 'Galaxy A12 / A13 / A14',
      lineName: 'VBUS 5.0V Charging Main Track',
      fromPoint: 'Sub-board CCB Pin 1 / Test Point TP_VBUS',
      toPoint: 'OVP IC Pin A1 / C1024 Positive Pad',
      wireGauge: '0.10mm Heavy Copper Wire',
      expectedGR: '0.540',
      voltage: '5.0V - 9.0V DC',
      symptomEn: 'Sub-board flex torn; 0.00A current on USB ammeter. Phone charges only when flex pressed hard.',
      symptomMl: 'സബ്-ബോർഡ് ഫ്ലെക്സ് പൊട്ടി 0.00A കറന്റ്. അമർത്തിപ്പിടിച്ചാൽ മാത്രം ചാർജ്ജാവുന്നു.',
      notesEn: 'Use 0.1mm thick insulated wire for charging jumpers to handle 2A+ fast charging without heating.',
      notesMl: '2A-ൽ കൂടുതൽ കറന്റ് കടന്നുപോകാൻ 0.1mm കട്ടിയുള്ള ഇൻസുലേറ്റഡ് കോപ്പർ വയർ ഉപയോഗിക്കുക.',
    },
    {
      id: 'j-2',
      brand: 'Xiaomi',
      model: 'Redmi Note 9 / 10 / 11',
      lineName: 'LCD_BL_ANODE (LED_A Backlight Boost)',
      fromPoint: 'Boost Diode D1 Cathode (|◀)',
      toPoint: 'Display FPC J1801 Pin #2 Anode Pad',
      wireGauge: '0.04mm Enamelled Wire',
      expectedGR: '0.580',
      voltage: '18V - 25V Boost',
      symptomEn: 'Display backlight completely dead after screen replacement or water near FPC corner.',
      symptomMl: 'ഡിസ്പ്ലേ മാറ്റിയതിന് ശേഷമോ വെള്ളം കയറിയതിനാലോ ബാക്ക്‌ലൈറ്റ് പൂർണ്ണമായി നിലച്ചു.',
      notesEn: 'Must bridge over corroded ferrite bead FL1. Apply UV glue to isolate from nearby chassis screw hole.',
      notesMl: 'കരിഞ്ഞ ഫെറൈറ്റ് ബീഡ് FL1 ബൈപ്പാസ് ചെയ്യുക. സ്ക്രൂ ഹോളിൽ മുട്ടാതെ UV ഗ്ലൂ ഇടുക.',
    },
    {
      id: 'j-3',
      brand: 'Vivo / iQOO',
      model: 'Vivo Y20 / Y12s / Y21',
      lineName: 'PWR_KEY Power Button Pull-up',
      fromPoint: 'Side-key flex golden contact pad',
      toPoint: 'Pull-up Resistor R2105 (10k) / PMIC Ball G3',
      wireGauge: '0.02mm Micro Wire',
      expectedGR: '0.650',
      voltage: '1.80V (Drops to 0V on press)',
      symptomEn: 'Power switch does not turn on phone; charging logo appears fine on battery plug-in.',
      symptomMl: 'പവർ സ്വിച്ച് അടിച്ചാൽ ഫോൺ ഓൺ ആകുന്നില്ല, ചാർജ്ജർ കുത്തിയാൽ ലോഗോ കാണാം.',
      notesEn: 'Check 1.8V presence at resistor. Shorting this point to GND boots the device immediately.',
      notesMl: 'റെസിസ്റ്ററിൽ 1.8V വരുന്നുണ്ടോ എന്ന് നോക്കുക. ഇത് ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ചെയ്താൽ ഫോൺ ഓൺ ആകും.',
    },
    {
      id: 'j-4',
      brand: 'Xiaomi / POCO',
      model: 'POCO X3 Pro / Redmi Note 10 Pro',
      lineName: 'PM8150 VSYS_PWR to VDD_CORE Inductor',
      fromPoint: 'PM8150 Buck Pin L301 Pad',
      toPoint: 'Filter Capacitor C312 via shielded copper wire',
      wireGauge: '0.08mm High-current jumper',
      expectedGR: '0.340',
      voltage: '0.8V - 1.1V Core Voltage',
      symptomEn: 'Sudden reboot to 9008 port or dead on load; PMIC coil solder cracked under thermal stress.',
      symptomMl: 'ഫോൺ റീബൂട്ട് ആകുന്നു അല്ലെങ്കിൽ 9008 പോർട്ടിലേക്ക് പോകുന്നു; കോയിൽ സോൾഡർ വിട്ടുപോയത്.',
      notesEn: 'Reinforce coil pads with high-current insulated wire to prevent PM8150 power dropouts.',
      notesMl: 'ഹൈ-കറന്റ് ഇൻസുലേറ്റഡ് വയർ ഉപയോഗിച്ച് കോയിൽ പാഡുകൾ ബലപ്പെടുത്തുക.',
    },
    {
      id: 'j-5',
      brand: 'Oppo / Realme',
      model: 'Realme 6 / Narzo 20 Pro',
      lineName: 'EAR_SPK_P / Receiver Audio Path',
      fromPoint: 'Receiver Spring Finger Contact Pad #1',
      toPoint: 'Audio Filter FL301 / Audio PA Out',
      wireGauge: '0.04mm Enamelled Wire',
      expectedGR: '0.510',
      voltage: 'AC Audio Out',
      symptomEn: 'No in-call ear speaker sound; loudspeaker & handsfree mode work perfectly.',
      symptomMl: 'കോൾ ചെയ്യുമ്പോൾ ചെവിയിലെ സ്പീക്കർ കേൾക്കുന്നില്ല, ലൗഡ് സ്പീക്കർ പ്രവർത്തിക്കുന്നു.',
      notesEn: 'The spring finger pad often lifts off the PCB during battery removal. Jumper to FL301 directly.',
      notesMl: 'ബാറ്ററി ഇളക്കുമ്പോൾ സ്പീക്കർ പാഡ് ഇളകിപ്പോകാറുണ്ട്. FL301-ലേക്ക് നേരിട്ട് ജമ്പർ ഇടുക.',
    },
  ];

  const filteredJumpers = jumperCards.filter((j) => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return (
      j.model.toLowerCase().includes(q) ||
      j.brand.toLowerCase().includes(q) ||
      j.lineName.toLowerCase().includes(q) ||
      j.symptomEn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-5 shadow-xl">
      {/* Top Header & Sub-Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-800 text-emerald-400">
            <GitFork className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>{isMl ? 'ബ്രോക്കൺ ട്രാക്ക് ജമ്പർ & ഡിസ്പ്ലേ ബ്ലാംക് റിപ്പയർ ഹബ്ബ്' : 'Broken Track Jumper & Display Blank Repair Hub'}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                FROM ➔ TO
              </span>
            </h4>
            <p className="text-xs text-slate-400">
              {isMl
                ? 'പൊട്ടിയ ട്രാക്കുകൾക്കായുള്ള കൃത്യമായ ജമ്പർ പോയിന്റുകളും ഡിസ്‌പ്ലേ ബ്ലാങ്ക് ഫോൾട്ട് ട്രീയും'
                : 'Exact FROM ➔ TO solder coordinates, wire gauge recommendations & blank display isolation tree'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('jumpers')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'jumpers'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '1. ജമ്പർ കാർഡുകൾ (FROM ➔ TO)' : '1. Jumper Cards (FROM ➔ TO)'}
          </button>
          <button
            onClick={() => setActiveTab('blank_display')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'blank_display'
                ? 'bg-amber-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '2. ബോർഡ് OK / ഡിസ്‌പ്ലേ ബ്ലാങ്ക് ഫിക്സ്' : '2. Board OK / Combo Blank Fix'}
          </button>
          <button
            onClick={() => setActiveTab('fpc_pinout')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'fpc_pinout'
                ? 'bg-purple-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '3. FPC സ്ട്രിപ്പ് പിൻഔട്ട് ഗൈഡ്' : '3. FPC Strip Pinouts'}
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: JUMPER CARDS (FROM ➔ TO) */}
      {activeTab === 'jumpers' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder={isMl ? 'മോഡൽ അല്ലെങ്കിൽ ലൈൻ പേര് സെർച്ച് ചെയ്യുക...' : 'Search model, line name, or symptom...'}
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJumpers.map((j) => (
              <div
                key={j.id}
                className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 hover:border-emerald-500/60 transition shadow-lg"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 font-semibold uppercase">
                      {j.brand}
                    </span>
                    <h5 className="text-sm font-bold text-white mt-1">{j.model}</h5>
                    <p className="text-xs font-mono font-bold text-emerald-400">{j.lineName}</p>
                  </div>
                  <div className="text-right font-mono text-[11px]">
                    <div className="text-cyan-300 font-bold">GR: {j.expectedGR}</div>
                    <div className="text-amber-300 text-[10px]">{j.voltage}</div>
                  </div>
                </div>

                {/* FROM ➔ TO Visual Card */}
                <div className="bg-slate-900/90 rounded-lg p-3 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-mono text-[10px] font-bold">
                      FROM
                    </span>
                    <span className="text-slate-200 font-mono text-[11px] truncate">{j.fromPoint}</span>
                  </div>

                  <div className="flex items-center justify-center text-emerald-400 py-0.5">
                    <ArrowRight className="w-4 h-4 animate-pulse" />
                    <span className="text-[10px] font-mono text-emerald-300 ml-1.5 font-bold">
                      {j.wireGauge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono text-[10px] font-bold">
                      TO
                    </span>
                    <span className="text-slate-200 font-mono text-[11px] truncate">{j.toPoint}</span>
                  </div>
                </div>

                {/* Symptom & Repair Note */}
                <div className="text-xs space-y-1">
                  <p className="text-slate-300">
                    <strong className="text-rose-400">{isMl ? 'തകരാർ:' : 'Symptom:'} </strong>
                    {isMl ? j.symptomMl : j.symptomEn}
                  </p>
                  <p className="text-slate-400 text-[11px]">
                    <strong className="text-cyan-400">{isMl ? 'ബെഞ്ച് ടിപ്പ്:' : 'Bench Tip:'} </strong>
                    {isMl ? j.notesMl : j.notesEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: DEDICATED BOARD OK / COMBO BLANK REPAIR FLOW */}
      {activeTab === 'blank_display' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800 text-xs text-amber-200">
            <strong className="text-white block font-bold mb-1">
              {isMl
                ? 'മദർബോർഡിൽ എല്ലാ വോൾട്ടേജുകളും നോർമൽ, പുതിയ ഫോൾഡർ ഇട്ടിട്ടും സ്ക്രീൻ ബ്ലാങ്ക് ആണോ?'
                : 'Motherboard voltages & diode drops are 100% OK, but new combo screen is still blank?'}
            </strong>
            <p>
              {isMl
                ? 'ഫോൾഡർ ഫ്ലെക്സ് മടക്കുമ്പോൾ പൊട്ടൽ (Fold Crease), LCD_RESET ലൈൻ, LCD_ID റെസിസ്റ്റർ, അല്ലെങ്കിൽ ഇൻസെൽ ബയാസ് പവർ ഐ.സി തകരാറുകൾ താഴെയുള്ള 5 ഘട്ടങ്ങളിലൂടെ കണ്ടെത്തുക.'
                : 'Follow this 5-stage bench test protocol to solve blank display when motherboard diode drops check out fine.'}
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                step: '1',
                titleEn: 'Check Screen Flex Fold Crease & Tail Pinout',
                titleMl: 'ഫോൾഡർ ഫ്ലെക്സ് മടക്കിലുള്ള പൊട്ടൽ പരിശോധിക്കുക',
                descEn: 'Under the microscope, bend the display tail flex back and inspect the copper ribbons under the black tape. 60% of replacement copy screens crack at the 90-degree fold line.',
                descMl: 'മൈക്രോസ്കോപ്പിൽ ഫ്ലെക്സ് ചെറുതായി മടക്കി നോക്കുക. ഡിസ്പ്ലേ കേബിൾ 90 ഡിഗ്രി വളയുന്നിടത്ത് കോപ്പർ ട്രാക്ക് പൊട്ടുന്നത് സാധാരണയാണ്.',
                fixEn: 'If broken, carefully scrape insulation on both sides of fold and bridge with 0.02mm insulated jumper wire + UV mask.',
                fixMl: 'പൊട്ടിയ ഭാഗം ചിരണ്ടി 0.02mm വയർ കൊണ്ട് ജമ്പർ ചെയ്ത് UV ഗ്ലൂ ഇടുക.',
              },
              {
                step: '2',
                titleEn: 'Verify LCD_RESET_N (1.8V Active Low Pulse)',
                titleMl: 'LCD_RESET_N സിഗ്നൽ പരിശോധിക്കുക',
                descEn: 'The display driver IC (DDIC) requires a clean 1.8V reset pulse from the CPU at the exact millisecond the backlight turns on. If permanently held low (0V), DDIC never initializes.',
                descMl: 'ഡിസ്പ്ലേ ഓൺ ആകുമ്പോൾ സി.പി.യുവിൽ നിന്ന് 1.8V റീസെറ്റ് പൾസ് കിട്ടണം. 0V ആണെങ്കിൽ ഡിസ്പ്ലേ ഐ.സി പ്രവർത്തിക്കില്ല.',
                fixEn: 'Locate LCD_RST pull-up resistor (typically 100k to 1.8V). Replace resistor or jumper to VREG_1V8 if line is open.',
                fixMl: '100k പുൾ-അപ്പ് റെസിസ്റ്റർ മാറ്റി സ്ഥാപിക്കുക.',
              },
              {
                step: '3',
                titleEn: 'Display Identification (LCD_ID0 / LCD_ID1)',
                titleMl: 'ഡിസ്പ്ലേ തിരിച്ചറിയൽ ലൈൻ (LCD_ID)',
                descEn: 'Modern Android kernel reads hardware ID resistor on display flex. If screen was swapped from TFT to Incell and ID does not match bootloader config, the kernel disables display driver.',
                descMl: 'ഫോൾഡറിലെ ID റെസിസ്റ്റർ വഴി കേർണൽ ഡിസ്പ്ലേ തിരിച്ചറിയുന്നു. മാച്ച് അല്ലെങ്കിൽ സിപിയു ഡിസ്പ്ലേ ഓഫ് ചെയ്യും.',
                fixEn: 'Measure ID pin diode reading. If reading OL, ensure display flex ground pin is connected securely.',
                fixMl: 'ID പിൻ ഡയോഡ് റീഡിംഗ് ഉറപ്പുവരുത്തുക.',
              },
              {
                step: '4',
                titleEn: 'MIPI Differential Signal Choke Continuity',
                titleMl: 'MIPI ഹൈ സ്പീഡ് ഫിൽട്ടർ കണ്ടിന്യൂയിറ്റി',
                descEn: 'Check the 4 or 5 dual-choke ferrite beads near display connector. Each coil must read 0.00 ohms from left to right. Any open line = 100% blank screen.',
                descMl: 'FPC കണക്ടറിന് അടുത്തുള്ള MIPI ഫിൽട്ടറുകൾ നോക്കുക. ഇരുവശവും 0 ഓംസ് കണ്ടിന്യൂയിറ്റി ഉണ്ടാവണം.',
                fixEn: 'Bridge damaged choke pin 1-to-4 and 2-to-3 straight across with soldering iron.',
                fixMl: 'തകരാറുള്ള ചോക്കുകൾ നേരെ ഷോർട്ട് ചെയ്യുക.',
              },
              {
                step: '5',
                titleEn: 'Display Bias Driver PWM Enable (DISP_EN)',
                titleMl: 'ഡിസ്പ്ലേ ബയാസ് എനേബിൾ സിഗ്നൽ',
                descEn: 'Even if battery voltage reaches the bias IC, it will not output +5.5V and -5.5V unless SoC sends the 1.8V DISP_EN trigger.',
                descMl: 'SoC-യിൽ നിന്ന് 1.8V ട്രിഗ്ഗർ സിഗ്നൽ വരാതെ +5.5V/-5.5V വോൾട്ടേജ് ഉണ്ടാവില്ല.',
                fixEn: 'Check enable pin on bias IC. If missing, check SoC solder balls or jumper 1.8V IO rail for testing.',
                fixMl: 'ബയാസ് ഐ.സിയുടെ എനേബിൾ പിൻ പരിശോധിക്കുക.',
              },
            ].map((s) => (
              <div key={s.step} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <h5 className="text-sm font-bold text-white">
                    {isMl ? s.titleMl : s.titleEn}
                  </h5>
                </div>
                <p className="text-xs text-slate-300 pl-8 leading-relaxed">
                  {isMl ? s.descMl : s.descEn}
                </p>
                <div className="ml-8 p-2 rounded bg-slate-900 border border-slate-800 text-[11px] text-emerald-300 font-mono">
                  <strong className="text-white">Fix: </strong>
                  {isMl ? s.fixMl : s.fixEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: FPC STRIP PINOUT GUIDE */}
      {activeTab === 'fpc_pinout' && (
        <div className="space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <h5 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>{isMl ? 'സ്റ്റാൻഡേർഡ് സ്മാർട്ട്ഫോൺ FPC സ്ട്രിപ്പ് പിൻഔട്ട് മാപ്പിംഗ്' : 'Standard Smartphone FPC Strip Pinout Layout'}</span>
            </h5>
            <p className="text-xs text-slate-400">
              {isMl
                ? 'FPC സോക്കറ്റ് കേടായാൽ ബോർഡിലെ ഏത് ലൈനിലേക്കാണ് ജമ്പർ എടുക്കേണ്ടത് എന്ന് കണ്ടെത്താൻ ഈ റഫറൻസ് സഹായിക്കുന്നു.'
                : 'Universal pin arrangement for display, charging, and battery connectors to identify test pads quickly.'}
            </p>

            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] font-mono border-b border-slate-800">
                  <tr>
                    <th className="p-2">Pin Group</th>
                    <th className="p-2">Standard Lines</th>
                    <th className="p-2">Color Code</th>
                    <th className="p-2">Safe Jumper Test Point</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  <tr>
                    <td className="p-2 font-mono font-bold text-rose-300">Power Input</td>
                    <td className="p-2 font-mono">VBUS_5V, VBAT_4V2, VPH_PWR</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-mono text-[10px]">
                        RED
                      </span>
                    </td>
                    <td className="p-2 text-slate-400">Large SMD Capacitor (+ side) or Test Pad</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono font-bold text-orange-300">Backlight Anode</td>
                    <td className="p-2 font-mono">LED_A (18V-25V)</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-orange-950 text-orange-300 font-mono text-[10px]">
                        ORANGE
                      </span>
                    </td>
                    <td className="p-2 text-slate-400">Schottky Diode Cathode or 50V Capacitor</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono font-bold text-cyan-300">Display Bias</td>
                    <td className="p-2 font-mono">AVDD (+5.5V), AVEE (-5.5V)</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono text-[10px]">
                        CYAN / PURPLE
                      </span>
                    </td>
                    <td className="p-2 text-slate-400">Bias IC Output Filter Capacitors</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono font-bold text-emerald-300">Logic & Touch I2C</td>
                    <td className="p-2 font-mono">SDA, SCL, INT, RST (1.8V)</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono text-[10px]">
                        GREEN / YELLOW
                      </span>
                    </td>
                    <td className="p-2 text-slate-400">2.2kΩ Pull-up Resistors</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono font-bold text-pink-300">MIPI Video Lanes</td>
                    <td className="p-2 font-mono">DSI_CLK_P/N, DSI_D0_P/N</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-pink-950 text-pink-300 font-mono text-[10px]">
                        PINK
                      </span>
                    </td>
                    <td className="p-2 text-slate-400">Dual EMI Choke Filter Beads</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono font-bold text-slate-400">Ground</td>
                    <td className="p-2 font-mono">GND (0.000)</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                        BLACK / GRAY
                      </span>
                    </td>
                    <td className="p-2 text-slate-400">Shield Can Rim / Gold Chassis Ring</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
