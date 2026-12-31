import React, { useState } from 'react';
import { Language } from '../../types';
import {
  Zap,
  Sun,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Info,
  Maximize2,
  Sparkles,
} from 'lucide-react';

interface ComplaintDiagramsProps {
  lang: Language;
}

export const ComplaintDiagrams: React.FC<ComplaintDiagramsProps> = ({ lang }) => {
  const isMl = lang === 'ml';
  const [activeDiagram, setActiveDiagram] = useState<'charging' | 'backlight' | 'water_damage'>('charging');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Top Selector Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>{isMl ? 'വിഷ്വൽ കംപ്ലയിന്റ് ഫ്ലോ ഡയഗ്രംസ്' : 'Visual Complaint & Circuit Flow Diagrams'}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700">
              Vector SVG
            </span>
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {isMl
              ? 'ചാർജ്ജിംഗ്, ബാക്ക്‌ലൈറ്റ് ബൂസ്റ്റ്, വാട്ടർ ഡാമേജ് ട്രാക്ക് ബ്രേക്ക് ഘട്ടങ്ങൾ നേരിട്ട് കാണുക'
              : 'Direct vector circuit flows for Charging, Backlight Boost, and Water-Damage Track Breaker'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveDiagram('charging')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeDiagram === 'charging'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{isMl ? '1. ചാർജ്ജിംഗ് സർക്യൂട്ട്' : '1. Charging Path'}</span>
          </button>

          <button
            onClick={() => setActiveDiagram('backlight')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeDiagram === 'backlight'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>{isMl ? '2. ബാക്ക്‌ലൈറ്റ് ബൂസ്റ്റ്' : '2. Backlight Boost'}</span>
          </button>

          <button
            onClick={() => setActiveDiagram('water_damage')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeDiagram === 'water_damage'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{isMl ? '3. വാട്ടർ ഡാമേജ് ട്രാക്ക്' : '3. Water Damage Break'}</span>
          </button>
        </div>
      </div>

      {/* 1. CHARGING PATH DIAGRAM */}
      {activeDiagram === 'charging' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-[#0b1120] border border-slate-800 rounded-xl p-4 overflow-x-auto">
            <svg viewBox="0 0 700 220" className="w-full min-w-[650px] h-auto select-none">
              <defs>
                <linearGradient id="vbusGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>

              {/* Step 1: Sub Type-C */}
              <rect x="20" y="50" width="100" height="110" rx="8" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
              <text x="70" y="80" fill="#f87171" fontSize="11" fontWeight="bold" textAnchor="middle">
                TYPE-C PORT
              </text>
              <text x="70" y="100" fill="#cbd5e1" fontSize="9" textAnchor="middle">
                Pin A4/B4, A9/B9
              </text>
              <text x="70" y="125" fill="#facc15" fontSize="12" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                5.0V / 9.0V
              </text>
              <text x="70" y="145" fill="#64748b" fontSize="8" textAnchor="middle">
                Sub-Board In
              </text>

              {/* Arrow 1 */}
              <path d="M 120 105 L 165 105" fill="none" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowRed)" />
              <text x="142" y="95" fill="#fca5a5" fontSize="8" fontFamily="monospace" textAnchor="middle">
                VBUS
              </text>

              {/* Step 2: Main Interconnect FPC */}
              <rect x="170" y="65" width="85" height="80" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
              <text x="212" y="95" fill="#6ee7b7" fontSize="10" fontWeight="bold" textAnchor="middle">
                SUB-TO-MAIN
              </text>
              <text x="212" y="112" fill="#a7f3d0" fontSize="9" textAnchor="middle">
                FPC Flex
              </text>
              <text x="212" y="130" fill="#facc15" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                5.0V Pass
              </text>

              {/* Arrow 2 */}
              <path d="M 255 105 L 300 105" fill="none" stroke="#ef4444" strokeWidth="3" />

              {/* Step 3: OVP IC (Over-Voltage Protection) */}
              <rect x="305" y="55" width="105" height="100" rx="8" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
              <text x="357" y="80" fill="#a5b4fc" fontSize="11" fontWeight="bold" textAnchor="middle">
                OVP IC (12-Pin)
              </text>
              <text x="357" y="98" fill="#cbd5e1" fontSize="9" textAnchor="middle">
                e.g. SGM40561
              </text>
              <text x="357" y="120" fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                IN: 5.0V / OUT: 5.0V
              </text>
              <text x="357" y="140" fill="#f87171" fontSize="8" fontWeight="bold" textAnchor="middle">
                *Jumper Pin A1 to B1
              </text>

              {/* Arrow 3 */}
              <path d="M 410 105 L 455 105" fill="none" stroke="#f59e0b" strokeWidth="3" />
              <text x="432" y="95" fill="#fde68a" fontSize="8" fontFamily="monospace" textAnchor="middle">
                5.0V
              </text>

              {/* Step 4: Charging IC (PMIC / Sub-PMIC) */}
              <rect x="460" y="45" width="115" height="120" rx="8" fill="#312e81" stroke="#818cf8" strokeWidth="2.5" />
              <text x="517" y="70" fill="#c7d2fe" fontSize="11" fontWeight="bold" textAnchor="middle">
                CHARGING IC
              </text>
              <text x="517" y="88" fill="#94a3b8" fontSize="8" textAnchor="middle">
                PMI632 / BQ25601 / SM5714
              </text>
              {/* VPH Coil */}
              <rect x="480" y="98" width="74" height="26" rx="4" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="517" y="115" fill="#fef08a" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                L_VPH 3.8V
              </text>
              <text x="517" y="148" fill="#34d399" fontSize="9" fontWeight="bold" textAnchor="middle">
                Buck Regulator
              </text>

              {/* Arrow 4 */}
              <path d="M 575 105 L 615 105" fill="none" stroke="#10b981" strokeWidth="3" />

              {/* Step 5: Battery Connector */}
              <rect x="620" y="55" width="70" height="100" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
              <text x="655" y="85" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">
                BATTERY
              </text>
              <text x="655" y="105" fill="#facc15" fontSize="11" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                4.20V
              </text>
              <text x="655" y="125" fill="#6ee7b7" fontSize="8" textAnchor="middle">
                1.5A - 3.0A
              </text>
              <text x="655" y="142" fill="#94a3b8" fontSize="8" textAnchor="middle">
                VBAT+
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <strong className="text-cyan-400 block mb-1">
                {isMl ? '1. സബ്-ബോർഡ് പരിശോധന:' : '1. Sub-Board Check:'}
              </strong>
              <p className="text-slate-300">
                {isMl
                  ? 'ചാർജ്ജർ കുത്തുമ്പോൾ Type-C ഔട്ട്പുട്ട് പിൻ A4/B4-ൽ 5.0V വരുന്നുണ്ടോ എന്ന് നോക്കുക. വോൾട്ടേജ് ഇല്ലെങ്കിൽ പോർട്ട് മാറ്റുക.'
                  : 'Plug charger and probe VBUS test pad on sub-board. Should measure steady 5.0V (or 9V PD/QC).'}
              </p>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <strong className="text-amber-400 block mb-1">
                {isMl ? '2. OVP ഐ.സി ടെസ്റ്റിംഗ്:' : '2. OVP IC Test & Bypass:'}
              </strong>
              <p className="text-slate-300">
                {isMl
                  ? 'OVP ഇൻപുട്ടിൽ 5V ഉണ്ടാവുകയും ഔട്ട്പുട്ടിൽ 0V ആവുകയും ചെയ്താൽ OVP കേടാണ്. ഇൻപുട്ട് കപ്പാസിറ്ററിൽ നിന്ന് ഔട്ട്പുട്ട് കപ്പാസിറ്ററിലേക്ക് ഡയറക്ട് ജമ്പർ നൽകുക.'
                  : 'If OVP input has 5V but output capacitor has 0V, OVP is blown. Bridge input cap to output cap directly with insulated jumper wire.'}
              </p>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <strong className="text-emerald-400 block mb-1">
                {isMl ? '3. VPH & VBAT ചാർജ്ജിംഗ്:' : '3. VPH & VBAT Current:'}
              </strong>
              <p className="text-slate-300">
                {isMl
                  ? 'VPH കോയിലിൽ 3.8V-4.0V ഉണ്ടായിരിക്കണം. ബാറ്ററിയിൽ 4.2V എത്തുന്നില്ലെങ്കിൽ ചാർജ്ജിംഗ് ഐ.സി റീബോൾ ചെയ്യുകയോ മാറ്റുകയോ ചെയ്യുക.'
                  : 'VPH coil must generate 3.7V-4.2V. If battery terminal stays below 3.7V without current draw, replace charging IC.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. BACKLIGHT BOOST CIRCUIT DIAGRAM */}
      {activeDiagram === 'backlight' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-[#0b1120] border border-slate-800 rounded-xl p-4 overflow-x-auto">
            <svg viewBox="0 0 700 230" className="w-full min-w-[650px] h-auto select-none">
              {/* VPH Power Source */}
              <rect x="20" y="70" width="90" height="90" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <text x="65" y="105" fill="#7dd3fc" fontSize="11" fontWeight="bold" textAnchor="middle">
                VPH_PWR
              </text>
              <text x="65" y="125" fill="#facc15" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                3.8V DC
              </text>
              <text x="65" y="142" fill="#94a3b8" fontSize="8" textAnchor="middle">
                Input Supply
              </text>

              {/* Wire to Boost Coil */}
              <path d="M 110 115 L 160 115" fill="none" stroke="#f59e0b" strokeWidth="3" />

              {/* Boost Coil (L1 4.7uH - 10uH) */}
              <rect x="160" y="60" width="105" height="110" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="212" y="90" fill="#fef08a" fontSize="11" fontWeight="black" textAnchor="middle">
                BOOST COIL (L1)
              </text>
              <text x="212" y="110" fill="#fde68a" fontSize="9" fontFamily="monospace" textAnchor="middle">
                4.7 µH / 10 µH
              </text>
              <text x="212" y="130" fill="#cbd5e1" fontSize="8" textAnchor="middle">
                High Current Coil
              </text>
              <text x="212" y="152" fill="#fca5a5" fontSize="8" fontWeight="bold" textAnchor="middle">
                *Often burns / cracks
              </text>

              {/* Wire to Switching Node */}
              <path d="M 265 115 L 315 115" fill="none" stroke="#f59e0b" strokeWidth="3" />

              {/* Backlight Driver IC (Switching FET) */}
              <rect x="290" y="15" width="130" height="70" rx="6" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
              <text x="355" y="40" fill="#c7d2fe" fontSize="10" fontWeight="bold" textAnchor="middle">
                BL DRIVER / PMIC
              </text>
              <text x="355" y="58" fill="#a5b4fc" fontSize="8" textAnchor="middle">
                PWM Switch (1.2 MHz)
              </text>
              <path d="M 355 85 L 355 115" fill="none" stroke="#818cf8" strokeWidth="2" strokeDasharray="3,2" />

              {/* Schottky Boost Diode (D1) */}
              <rect x="340" y="95" width="100" height="50" rx="6" fill="#0f172a" stroke="#e11d48" strokeWidth="2" />
              <text x="390" y="120" fill="#fda4af" fontSize="10" fontWeight="bold" textAnchor="middle">
                DIODE (D1)
              </text>
              <text x="390" y="135" fill="#fecdd3" fontSize="8" textAnchor="middle">
                Schottky (Cathode ❯|)
              </text>

              {/* High Voltage Boost Wire */}
              <path d="M 440 120 L 490 120" fill="none" stroke="#f97316" strokeWidth="3.5" />
              <text x="465" y="110" fill="#fdba74" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                18V - 25V
              </text>

              {/* Filter Capacitors (50V rated) */}
              <rect x="490" y="70" width="85" height="100" rx="6" fill="#431407" stroke="#ea580c" strokeWidth="2" />
              <text x="532" y="100" fill="#ffedd5" fontSize="10" fontWeight="bold" textAnchor="middle">
                OUTPUT CAP
              </text>
              <text x="532" y="118" fill="#fed7aa" fontSize="9" fontFamily="monospace" textAnchor="middle">
                10 µF 50V
              </text>
              <text x="532" y="140" fill="#fca5a5" fontSize="8" textAnchor="middle">
                C_BL1 / C_BL2
              </text>
              <text x="532" y="155" fill="#fdba74" fontSize="7" textAnchor="middle">
                Ground return
              </text>

              {/* Wire to LCD FPC */}
              <path d="M 575 120 L 615 120" fill="none" stroke="#f97316" strokeWidth="3.5" />

              {/* LCD FPC Anode Pin */}
              <rect x="615" y="60" width="75" height="120" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
              <text x="652" y="95" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">
                LCD FPC
              </text>
              <text x="652" y="115" fill="#facc15" fontSize="11" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                LED_A
              </text>
              <text x="652" y="135" fill="#f87171" fontSize="9" fontWeight="bold" textAnchor="middle">
                18V-25V
              </text>
              <text x="652" y="155" fill="#a7f3d0" fontSize="8" textAnchor="middle">
                GR: 0.580
              </text>
            </svg>
          </div>

          <div className="bg-amber-950/40 border border-amber-800/80 p-3 rounded-lg text-xs text-amber-200">
            <strong className="text-amber-300 block mb-1">
              {isMl ? 'ബാക്ക്‌ലൈറ്റ് ഫോൾട്ട് ഫിക്സ് റൂൾ:' : 'Backlight Failure Bench Rule:'}
            </strong>
            <p>
              {isMl
                ? '1. ബൂസ്റ്റ് വോൾട്ടേജ് ഇല്ലാതെ വെറും 3.7V മാത്രം LED_A-ൽ നിൽക്കുന്നുവെങ്കിൽ ബൂസ്റ്റിംഗ് നടക്കുന്നില്ല. കോയിൽ (L1), ഡയോഡ് (D1), ഡ്രൈവർ ഐ.സി എന്നിവ പരിശോധിക്കുക. 2. LED_A ഗ്രൗണ്ടിലേക്ക് 0.000 ഷോർട്ട് ആണെങ്കിൽ 50V കപ്പാസിറ്റർ മാറ്റി സ്ഥാപിക്കുക.'
                : '1. If LED_A has only 3.7V battery voltage and does NOT jump to 18V-25V when screen wakes, boosting failed: replace coil L1 and diode D1. 2. If LED_A reads 0.000 (short to GND), remove shorted 50V output capacitor.'}
            </p>
          </div>
        </div>
      )}

      {/* 3. WATER DAMAGE CORROSION BREAK & JUMPER TECHNIQUE */}
      {activeDiagram === 'water_damage' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-[#0b1120] border border-slate-800 rounded-xl p-4 overflow-x-auto">
            <svg viewBox="0 0 700 230" className="w-full min-w-[650px] h-auto select-none">
              {/* Copper Track Before Break */}
              <rect x="30" y="95" width="180" height="20" rx="3" fill="#b45309" stroke="#f59e0b" strokeWidth="1" />
              <text x="120" y="110" fill="#fef3c7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                HEALTHY COPPER TRACK
              </text>

              {/* Water Corrosion Green/Black Spot */}
              <rect x="220" y="75" width="100" height="60" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth="2" strokeDasharray="4,2" />
              <circle cx="270" cy="105" r="16" fill="#14532d" stroke="#84cc16" strokeWidth="2" />
              <text x="270" y="100" fill="#f87171" fontSize="9" fontWeight="black" textAnchor="middle">
                BREAK
              </text>
              <text x="270" y="115" fill="#facc15" fontSize="8" fontWeight="bold" textAnchor="middle">
                CORROSION
              </text>
              <text x="270" y="145" fill="#a7f3d0" fontSize="8" textAnchor="middle">
                Pitted / Eaten Pad
              </text>

              {/* Open Pad leading to component */}
              <rect x="330" y="95" width="140" height="20" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
              <text x="400" y="110" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                DEAD END (OL)
              </text>

              {/* Enamelled Micro Jumper Wire Bypass (Bright Green Curved Arch) */}
              <path
                d="M 170 95 C 220 15, 330 15, 390 95"
                fill="none"
                stroke="#22c55e"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="170" cy="95" r="5" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="390" cy="95" r="5" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />

              {/* Jumper Tag */}
              <rect x="210" y="15" width="160" height="28" rx="6" fill="#14532d" stroke="#22c55e" strokeWidth="1.5" />
              <text x="290" y="33" fill="#dcfce7" fontSize="10" fontWeight="bold" textAnchor="middle">
                0.02mm ENAMEL JUMPER WIRE
              </text>

              {/* UV Green Solder Mask Cure */}
              <rect x="490" y="65" width="180" height="100" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
              <text x="580" y="95" fill="#86efac" fontSize="11" fontWeight="bold" textAnchor="middle">
                UV GREEN MASK CURE
              </text>
              <text x="580" y="115" fill="#dcfce7" fontSize="9" textAnchor="middle">
                Lock jumper wire tightly
              </text>
              <text x="580" y="135" fill="#facc15" fontSize="8" textAnchor="middle">
                Cure with UV Torch (10 sec)
              </text>
              <text x="580" y="152" fill="#6ee7b7" fontSize="8" fontWeight="bold" textAnchor="middle">
                Prevents future shorting
              </text>
            </svg>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 space-y-1">
            <strong className="text-emerald-400 block font-bold">
              {isMl ? 'മൈക്രോ ജമ്പർ & UV മാസ്ക് നിർദ്ദേശങ്ങൾ:' : 'Water Damage Jumpering Protocol:'}
            </strong>
            <p>
              {isMl
                ? '1. തുരുമ്പിച്ച ഭാഗം സർജിക്കൽ ബ്ലേഡ് (11#) ഉപയോഗിച്ച് മൃദുവായി ചിരണ്ടി കോപ്പർ തിളക്കം വരുത്തുക. 2. ഫ്ലക്സും ലെഡഡ് സോൾഡറും (183°C) പുരട്ടി പുതിയ പാഡ് നിർമ്മിക്കുക. 3. 0.02mm ഇൻസുലേറ്റഡ് ജമ്പർ വയർ സോൾഡർ ചെയ്ത് UV ഗ്രീൻ ഓയിൽ ഇട്ട് ലൈറ്റ് അടിച്ച് ലോക്ക് ചെയ്യുക.'
                : '1. Scrape corroded copper track gently with #11 scalpel blade until shiny copper reveals. 2. Tin the exposed trace with 183°C leaded solder. 3. Run a 0.02mm insulated jumper wire and seal with UV curing mask to withstand vibration.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
