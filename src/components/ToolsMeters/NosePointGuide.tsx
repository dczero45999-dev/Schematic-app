import React, { useState } from 'react';
import { Language } from '../../types';
import {
  CheckCircle2,
  XCircle,
  Eye,
  AlertTriangle,
  RotateCw,
  Sparkles,
  Info,
} from 'lucide-react';

interface NosePointGuideProps {
  lang: Language;
}

export const NosePointGuide: React.FC<NosePointGuideProps> = ({ lang }) => {
  const isMl = lang === 'ml';
  const [selectedComponent, setSelectedComponent] = useState<'bga' | 'diode' | 'tantalum' | 'mic'>('bga');
  const [showSilkscreen, setShowSilkscreen] = useState(true);
  const [showWarning, setShowWarning] = useState(true);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
            <RotateCw className="w-4 h-4 text-emerald-400" />
            <span>{isMl ? 'നോസ് പോയിന്റ് & പിൻ-1 ഓറിയന്റേഷൻ ഗൈഡ്' : 'Nose Point & Pin-1 Component Orientation Guide'}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700 uppercase">
              Microscope Visual
            </span>
          </h4>
          <p className="text-xs text-slate-400">
            {isMl
              ? 'BGA ഐ.സി പിൻ-1 ഡോട്ട്, ഡയോഡ് സ്ട്രൈപ്പ്, ടാന്റലം കപ്പാസിറ്റർ പോളാരിറ്റി, മൈക്ക് പൊസിഷനിംഗ്'
              : 'Pin-1 orientation dot on BGA ICs, diode cathode stripes, tantalum polarity & SMD mic alignment'}
          </p>
        </div>

        {/* Component Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedComponent('bga')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedComponent === 'bga'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '1. BGA IC പിൻ-1' : '1. BGA IC Pin-1'}
          </button>
          <button
            onClick={() => setSelectedComponent('diode')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedComponent === 'diode'
                ? 'bg-cyan-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '2. ഡയോഡ് സ്ട്രൈപ്പ്' : '2. Diode Cathode'}
          </button>
          <button
            onClick={() => setSelectedComponent('tantalum')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedComponent === 'tantalum'
                ? 'bg-amber-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '3. ടാന്റലം (+)' : '3. Tantalum (+)'}
          </button>
          <button
            onClick={() => setSelectedComponent('mic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedComponent === 'mic'
                ? 'bg-purple-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {isMl ? '4. SMD മൈക്ക്' : '4. SMD Mic Hole'}
          </button>
        </div>
      </div>

      {/* Interactive Toggles */}
      <div className="flex items-center gap-3 text-xs bg-slate-950 p-2.5 rounded-lg border border-slate-800">
        <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
          <input
            type="checkbox"
            checked={showSilkscreen}
            onChange={(e) => setShowSilkscreen(e.target.checked)}
            className="rounded border-slate-700 text-emerald-600 bg-slate-900 focus:ring-0"
          />
          <span>{isMl ? 'ബോർഡ് സിൽക്ക്സ്ക്രീൻ കാണിക്കുക' : 'Show PCB Silkscreen'}</span>
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
          <input
            type="checkbox"
            checked={showWarning}
            onChange={(e) => setShowWarning(e.target.checked)}
            className="rounded border-slate-700 text-rose-600 bg-slate-900 focus:ring-0"
          />
          <span>{isMl ? 'തെറ്റായ ഘടനാ മുന്നറിയിപ്പ് (Wrong Placement)' : 'Show Wrong Placement Warning'}</span>
        </label>
      </div>

      {/* Visual Canvas */}
      <div className="bg-[#0b1120] border border-slate-800 rounded-xl p-4 sm:p-5 flex items-center justify-center">
        {/* 1. BGA IC Pin 1 */}
        {selectedComponent === 'bga' && (
          <div className="w-full max-w-lg space-y-4">
            <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
              {/* Correct Side */}
              <g transform="translate(30, 20)">
                {/* PCB Silkscreen Outline */}
                {showSilkscreen && (
                  <rect x="0" y="0" width="180" height="180" rx="8" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="4,2" />
                )}
                {/* Silkscreen Pin-1 Dot / Triangle */}
                {showSilkscreen && (
                  <circle cx="15" cy="15" r="5" fill="#22c55e" />
                )}

                {/* BGA IC Body */}
                <rect x="15" y="15" width="150" height="150" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                {/* IC Laser Pin-1 Dot */}
                <circle cx="32" cy="32" r="7" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
                <text x="32" y="35" fill="#000000" fontSize="7" fontWeight="black" textAnchor="middle">1</text>

                {/* IC Text */}
                <text x="90" y="85" fill="#cbd5e1" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  PMI632
                </text>
                <text x="90" y="105" fill="#64748b" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  QUALCOMM
                </text>

                {/* Success Badge */}
                <rect x="40" y="130" width="100" height="24" rx="12" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
                <text x="90" y="146" fill="#4ade80" fontSize="10" fontWeight="bold" textAnchor="middle">
                  ✓ CORRECT (A1 Dot)
                </text>
              </g>

              {/* Wrong Side */}
              {showWarning && (
                <g transform="translate(280, 20)">
                  {/* PCB Silkscreen */}
                  {showSilkscreen && (
                    <rect x="0" y="0" width="180" height="180" rx="8" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2" />
                  )}
                  {showSilkscreen && (
                    <circle cx="15" cy="15" r="5" fill="#22c55e" />
                  )}

                  {/* Rotated 90° IC Body */}
                  <rect x="15" y="15" width="150" height="150" rx="6" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
                  {/* Wrong Pin 1 location */}
                  <circle cx="148" cy="32" r="7" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
                  <text x="148" y="35" fill="#ffffff" fontSize="7" fontWeight="black" textAnchor="middle">1</text>

                  <text x="90" y="85" fill="#cbd5e1" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    PMI632
                  </text>
                  <text x="90" y="105" fill="#64748b" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    QUALCOMM
                  </text>

                  {/* Red Cross Badge */}
                  <rect x="35" y="130" width="110" height="24" rx="12" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
                  <text x="90" y="146" fill="#f87171" fontSize="10" fontWeight="bold" textAnchor="middle">
                    ✕ REVERSED 90° (SHORT)
                  </text>
                </g>
              )}
            </svg>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
              <strong className="text-emerald-400 block mb-1">
                {isMl ? 'BGA ഐ.സി ഘടനാ നിയമം:' : 'BGA Pin-1 Golden Rule:'}
              </strong>
              <p>
                {isMl
                  ? 'ഐ.സിയുടെ മുകളിലെ ലേസർ ഡോട്ട് (Pin A1) ബോർഡിലെ സിൽക്ക്സ്ക്രീൻ ഡോട്ടിലോ ത്രികോണത്തിലോ കൃത്യമായി വരണം. തെറ്റായി 90° അല്ലെങ്കിൽ 180° തിരിഞ്ഞുപോയാൽ വിഫാസ് (VPH) ഗ്രൗണ്ടിലേക്ക് ഷോർട്ടാവുകയും സിപിയു കത്തിപ്പോവുകയും ചെയ്യും.'
                  : 'Always align laser dot on top of IC (Ball A1) with the PCB silkscreen corner dot or triangle mark. Rotating an IC by 90° or 180° connects primary power directly into sensitive CPU logic lines, permanently killing the phone.'}
              </p>
            </div>
          </div>
        )}

        {/* 2. Diode Cathode */}
        {selectedComponent === 'diode' && (
          <div className="w-full max-w-lg space-y-4">
            <svg viewBox="0 0 500 180" className="w-full h-auto select-none">
              <g transform="translate(50, 20)">
                {/* Diode Body */}
                <rect x="20" y="30" width="160" height="70" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                {/* Cathode Band Stripe */}
                <rect x="35" y="30" width="22" height="70" fill="#f8fafc" />
                <text x="46" y="70" fill="#000000" fontSize="9" fontWeight="black" textAnchor="middle">K</text>
                <text x="110" y="72" fill="#cbd5e1" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  SCHOTTKY
                </text>
                {/* Terminals */}
                <rect x="0" y="48" width="20" height="34" rx="2" fill="#94a3b8" />
                <rect x="180" y="48" width="20" height="34" rx="2" fill="#94a3b8" />

                <text x="10" y="125" fill="#f87171" fontSize="10" fontWeight="bold" textAnchor="middle">
                  Cathode (-)
                </text>
                <text x="190" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                  Anode (+)
                </text>
              </g>

              {/* Schematic symbol */}
              <g transform="translate(300, 35)">
                <path d="M 20 40 L 70 40 M 110 40 L 160 40" stroke="#38bdf8" strokeWidth="3" />
                <polygon points="70,15 70,65 110,40" fill="#38bdf8" />
                <line x1="110" y1="15" x2="110" y2="65" stroke="#f87171" strokeWidth="4" />
                <text x="90" y="100" fill="#cbd5e1" fontSize="10" fontWeight="bold" textAnchor="middle">
                  CURRENT FLOW: A ➔ K
                </text>
              </g>
            </svg>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
              <strong className="text-cyan-400 block mb-1">
                {isMl ? 'ഡയോഡ് സ്ട്രൈപ്പ് ഓർമ്മിക്കുക:' : 'Diode Cathode Stripe Rule:'}
              </strong>
              <p>
                {isMl
                  ? 'വെളുത്ത വരയുള്ള ഭാഗമാണ് കാഥോഡ് (Cathode / K). ബാക്ക്‌ലൈറ്റ് ബൂസ്റ്റ് സർക്യൂട്ടിൽ ഈ വര ഡിസ്പ്ലേ കണക്ടറിലേക്കും ഔട്ട്പുട്ട് കപ്പാസിറ്ററിലേക്കും തിരിഞ്ഞിരിക്കണം.'
                  : 'The white line / silver stripe indicates the CATHODE (-) terminal. In backlight circuits, this stripe MUST point towards the Display FPC / Output 50V capacitor.'}
              </p>
            </div>
          </div>
        )}

        {/* 3. Tantalum (+) */}
        {selectedComponent === 'tantalum' && (
          <div className="w-full max-w-lg space-y-4">
            <svg viewBox="0 0 500 180" className="w-full h-auto select-none">
              <g transform="translate(140, 20)">
                <rect x="20" y="30" width="180" height="75" rx="8" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
                {/* Yellow / Gold Stripe on Positive Terminal */}
                <rect x="25" y="30" width="30" height="75" fill="#facc15" />
                <text x="40" y="72" fill="#000000" fontSize="14" fontWeight="black" textAnchor="middle">+</text>

                <text x="125" y="65" fill="#fef08a" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  330 µF
                </text>
                <text x="125" y="85" fill="#fde68a" fontSize="10" fontFamily="monospace" textAnchor="middle">
                  POSCAP / 6.3V
                </text>

                {/* Terminals */}
                <rect x="0" y="48" width="20" height="40" rx="3" fill="#cbd5e1" />
                <rect x="200" y="48" width="20" height="40" rx="3" fill="#cbd5e1" />

                <text x="10" y="130" fill="#facc15" fontSize="11" fontWeight="black" textAnchor="middle">
                  POSITIVE (+)
                </text>
                <text x="210" y="130" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle">
                  GND (-)
                </text>
              </g>
            </svg>

            <div className="bg-slate-950 p-3 rounded-lg border border-amber-900/60 text-xs text-amber-200">
              <strong className="text-amber-300 block mb-1">
                {isMl ? '⚠️ വളരെ പ്രധാനം: ടാന്റലം കപ്പാസിറ്റർ പോളാരിറ്റി' : '⚠️ Crucial: Tantalum vs Electrolytic Polarity'}
              </strong>
              <p>
                {isMl
                  ? 'സാധാരണ അലുമിനിയം കപ്പാസിറ്ററുകളിൽ വര നെഗറ്റീവ് (-) ആണ്. എന്നാൽ ടാന്റലം/പോസ്ക്യാപ് (POSCAP) കപ്പാസിറ്ററുകളിൽ വര പോസിറ്റീവ് (+) ആണ്! ഇത് തിരിഞ്ഞുപോയാൽ കപ്പാസിറ്റർ പൊട്ടിത്തെറിക്കും.'
                  : 'WARNING: Unlike cylindrical aluminum capacitors where the stripe is Negative (-), on SMD Tantalum & POSCAP capacitors, the stripe indicates POSITIVE (+)! Installing in reverse will cause instant catastrophic blowout.'}
              </p>
            </div>
          </div>
        )}

        {/* 4. SMD Mic */}
        {selectedComponent === 'mic' && (
          <div className="w-full max-w-lg space-y-4">
            <svg viewBox="0 0 500 180" className="w-full h-auto select-none">
              <g transform="translate(140, 20)">
                {/* Mic Golden Housing */}
                <rect x="20" y="25" width="180" height="85" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
                {/* Acoustic Sound Hole */}
                <circle cx="60" cy="68" r="14" fill="#020617" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="60" cy="68" r="4" fill="#475569" />

                <text x="135" y="62" fill="#fef08a" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  MEMS MIC
                </text>
                <text x="135" y="80" fill="#fde68a" fontSize="9" textAnchor="middle">
                  Bottom Acoustic Port
                </text>

                {/* Alignment Corner Chamfer */}
                <polygon points="180,25 200,25 200,45" fill="#f59e0b" />
              </g>
            </svg>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
              <strong className="text-purple-400 block mb-1">
                {isMl ? 'മൈക്ക് ഫിറ്റിംഗ് & ഹീറ്റ് പ്രൊട്ടക്ഷൻ:' : 'Microphone Sound Hole Alignment & Heat Rule:'}
              </strong>
              <p>
                {isMl
                  ? '1. മൈക്കിന്റെ അടിയിലെ തുള ബോർഡിലെ തുളയുമായി കൃത്യമായി യോജിച്ചിരിക്കണം. 2. മൈക്കിന്റെ മുകളിലൂടെ നേരിട്ട് ഹോട്ട് എയർ അടിക്കരുത് (ഡയഫ്രം ഉരുകും). ബോർഡിന്റെ അടിവശത്ത് നിന്ന് 280°C ചൂടിൽ മാത്രം സോൾഡർ ചെയ്യുക. ഫ്ലക്സ് തുളയ്ക്കുള്ളിൽ കയറരുത്.'
                  : '1. Align acoustic port with PCB through-hole. 2. NEVER blow hot air directly into the microphone sound hole (it melts the silicon diaphragm). Heat strictly from the underside of the PCB at 280°C. Keep liquid flux away from the hole.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
