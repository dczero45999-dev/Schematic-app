import React, { useState } from 'react';
import { Language } from '../../types';
import {
  Tv,
  Sun,
  Fingerprint,
  Zap,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Info,
} from 'lucide-react';

interface ComboFpcDiagramProps {
  lang: Language;
}

interface ComponentNode {
  id: string;
  name: string;
  type: 'cap' | 'filter' | 'diode';
  value: string;
  rating: string;
  fpcPin: number;
  netName: string;
  netColor: string;
  expectedGR: string;
  normalVoltage: string;
  symptomEn: string;
  symptomMl: string;
  shortEffectEn: string;
  shortEffectMl: string;
  fixGuideEn: string;
  fixGuideMl: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export const ComboFpcDiagram: React.FC<ComboFpcDiagramProps> = ({ lang }) => {
  const isMl = lang === 'ml';
  const [selectedComponentId, setSelectedComponentId] = useState<string>('c_bl1');

  // Key capacitors & filters below display FPC connector
  const components: ComponentNode[] = [
    {
      id: 'c_bl1',
      name: 'C_BL1',
      type: 'cap',
      value: '10 µF',
      rating: '50V X5R (0402)',
      fpcPin: 2,
      netName: 'LED_A (BL_ANODE)',
      netColor: '#f97316', // Orange
      expectedGR: '0.580',
      normalVoltage: '18V - 25V DC',
      symptomEn: 'No Display Backlight (Torch light shows Android brand logo on screen, but dark)',
      symptomMl: 'ഡിസ്‌പ്ലേ ബാക്ക്‌ലൈറ്റ് പൂർണ്ണമായും കത്തുന്നില്ല (ടോർച്ച് അടിച്ചാൽ ലോഗോ കാണാം, എന്നാൽ വെളിച്ചമില്ല)',
      shortEffectEn: 'Shorted to GND: Kills backlight driver, burns boost coil L1, phone boots normally without light.',
      shortEffectMl: 'ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ആയാൽ ബാക്ക്‌ലൈറ്റ് ഡ്രൈവർ നിലയ്ക്കും, ബൂസ്റ്റ് കോയിൽ കരിയും.',
      fixGuideEn: 'Check with diode mode. If reading 0.000 (short), remove capacitor. Replace with 50V rated cap from donor board backlight section. Do not jumper!',
      fixGuideMl: 'ഡയോഡ് മോഡിൽ 0.000 ആണെങ്കിൽ കപ്പാസിറ്റർ മാറ്റുക. ഡോണർ ബോർഡിൽ നിന്ന് 50V കപ്പാസിറ്റർ മാറ്റി സ്ഥാപിക്കുക. ജമ്പർ ഇടരുത്!',
      x: 60,
      y: 190,
      w: 48,
      h: 28,
    },
    {
      id: 'fl_bl',
      name: 'FL1',
      type: 'filter',
      value: '0 Ω / 120 Ω@100MHz',
      rating: 'Ferrite Bead',
      fpcPin: 2,
      netName: 'LED_A_FILT',
      netColor: '#f97316',
      expectedGR: '0.580',
      normalVoltage: '18V - 25V DC',
      symptomEn: 'Intermittent Light or Complete Black Screen after water damage',
      symptomMl: 'ഇടയ്ക്കിടെ വെളിച്ചം വരികയോ വെള്ളം കയറിയ ശേഷം ലൈറ്റ് പൂർണ്ണമായി പോകുകയോ ചെയ്യുക',
      shortEffectEn: 'Burnt/Blown Open: Open circuit (OL) on FPC Pin 2, while capacitor side still has 20V boost.',
      shortEffectMl: 'കരിഞ്ഞ് ഓപ്പൺ (OL) ആയാൽ FPC പിൻ 2-ൽ വോൾട്ടേജ് എത്തില്ല.',
      fixGuideEn: 'Test continuity across FL1. If open (OL), bridge with a 0.02mm insulated jumper wire.',
      fixGuideMl: 'കണ്ടിന്യൂയിറ്റി നോക്കുക. ഓപ്പൺ ആണെങ്കിൽ 0.02mm ജമ്പർ വയർ ഉപയോഗിച്ച് ഷോർട്ട് ചെയ്യുക.',
      x: 60,
      y: 130,
      w: 48,
      h: 22,
    },
    {
      id: 'c_bl2',
      name: 'C_BL2',
      type: 'cap',
      value: '2.2 µF',
      rating: '25V (0201)',
      fpcPin: 4,
      netName: 'LED_K (CATHODE)',
      netColor: '#fb923c',
      expectedGR: '0.620',
      normalVoltage: '0.6V - 2.5V PWM',
      symptomEn: 'Backlight Dim / Cannot Increase Brightness slider in Settings',
      symptomMl: 'ഡിസ്പ്ലേ വെളിച്ചം വളരെ കുറഞ്ഞിരിക്കുക, ബ്രൈറ്റ്നസ്സ് കൂട്ടാൻ കഴിയാതിരിക്കുക',
      shortEffectEn: 'Leakage pulls current sense line low, causing PMIC/Driver to enter thermal protection shutdown.',
      shortEffectMl: 'ലീക്കേജ് കാരണം ബാക്ക്‌ലൈറ്റ് ഐ.സി പ്രൊട്ടക്ഷൻ മോഡിലേക്ക് പോയി ഷട്ട്ഡൗൺ ആകും.',
      fixGuideEn: 'Inspect cathode return line. If GR is below 0.200, replace C_BL2 or check driver cathode ball.',
      fixGuideMl: 'കാഥോഡ് ലൈനിലെ ഡയോഡ് ഡ്രോപ്പ് പരിശോധിക്കുക. 0.200-ൽ കുറവാണെങ്കിൽ കപ്പാസിറ്റർ മാറ്റുക.',
      x: 130,
      y: 190,
      w: 48,
      h: 28,
    },
    {
      id: 'c_avdd',
      name: 'C_AVDD',
      type: 'cap',
      value: '4.7 µF',
      rating: '10V (0402)',
      fpcPin: 8,
      netName: 'LCD_AVDD (+5.5V / +5.0V)',
      netColor: '#06b6d4', // Cyan
      expectedGR: '0.510',
      normalVoltage: '+5.50V DC',
      symptomEn: 'No Display Graphics / Blue Screen / White Screen / Blank LCD',
      symptomMl: 'ഗ്രാഫിക്സ് ഇല്ല / ബ്ലാങ്ക് സ്ക്രീൻ / ബ്ലൂ സ്ക്രീൻ / വെള്ള ഡിസ്പ്ലേ മാത്രം',
      shortEffectEn: 'Direct dead short on +5.5V bias generator. Display bias IC overheats instantly upon screen turn-on.',
      shortEffectMl: '+5.5V ലൈൻ ഡെഡ് ഷോർട്ട് ആകും, സ്ക്രീൻ ഓണാക്കുമ്പോൾ ബയാസ് ഐ.സി ചൂടാകും.',
      fixGuideEn: 'Inject 4.0V on C_AVDD pad with thermal camera or rosin smoke. Defective capacitor will instantly melt rosin.',
      fixGuideMl: 'റോസിൻ സ്മോക്ക് ഉപയോഗിച്ച് 4.0V നൽകുക. ഷോർട്ടായ കപ്പാസിറ്റർ പെട്ടെന്ന് പുകഞ്ഞുരുകും.',
      x: 210,
      y: 190,
      w: 52,
      h: 28,
    },
    {
      id: 'c_avee',
      name: 'C_AVEE',
      type: 'cap',
      value: '4.7 µF',
      rating: '10V Inverting (0402)',
      fpcPin: 10,
      netName: 'LCD_AVEE (-5.5V Negative)',
      netColor: '#a855f7', // Purple
      expectedGR: '0.510 (Reverse)',
      normalVoltage: '-5.50V DC',
      symptomEn: 'Flickering Screen / Ghost Touch / Distorted Graphics / Negative Colors',
      symptomMl: 'സ്ക്രീൻ വിറയ്ക്കുക (Flicker), തെറ്റായ കളർ, ഗോസ്റ്റ് ടച്ച് തകരാർ',
      shortEffectEn: 'Negative charge pump collapsing. Without -5.5V gate bias, TFT liquid crystal molecules cannot align.',
      shortEffectMl: 'നെഗറ്റീവ് വോൾട്ടേജ് ഇല്ലാത്തതിനാൽ ലിക്വിഡ് ക്രിസ്റ്റലുകൾ തിരിയാതെ കളർ തെറ്റും.',
      fixGuideEn: 'Measure -5.5V with DC Voltmeter while display wakes up. If 0V, replace C_AVEE or reball Display Bias IC.',
      fixGuideMl: 'ഡിസ്പ്ലേ ഓണാക്കി -5.5V വരുന്നുണ്ടോ എന്ന് നോക്കുക. ഇല്ലെങ്കിൽ കപ്പാസിറ്റർ മാറ്റുക.',
      x: 280,
      y: 190,
      w: 52,
      h: 28,
    },
    {
      id: 'c_tp',
      name: 'C_TP',
      type: 'cap',
      value: '2.2 µF',
      rating: '6.3V (0201)',
      fpcPin: 16,
      netName: 'TP_VDD_3V0',
      netColor: '#eab308', // Yellow
      expectedGR: '0.480',
      normalVoltage: '3.00V DC',
      symptomEn: 'Touch Screen Not Working / Partial Touch Dead Zones / Touch Freeze',
      symptomMl: 'ടച്ച് സ്ക്രീൻ ഒട്ടും പ്രവർത്തിക്കാതിരിക്കുക അല്ലെങ്കിൽ ചില ഭാഗങ്ങൾ മാത്രം പ്രവർത്തിക്കാതിരിക്കുക',
      shortEffectEn: 'Touch IC in display digitizer flex receives no power. I2C communication hangs.',
      shortEffectMl: 'ഡിസ്പ്ലേയിലെ ടച്ച് കൺട്രോളർ ഐ.സിക്ക് പവർ കിട്ടാതെ ടച്ച് മരവിച്ചു പോകും.',
      fixGuideEn: 'Verify 3.0V presence when screen is unlocked. Replace C_TP if reading short (0.000).',
      fixGuideMl: 'സ്ക്രീൻ അൺലോക്ക് ചെയ്യുമ്പോൾ 3.0V വരുന്നുണ്ടോ എന്ന് പരിശോധിക്കുക.',
      x: 350,
      y: 190,
      w: 48,
      h: 28,
    },
    {
      id: 'c_vio',
      name: 'C_VIO',
      type: 'cap',
      value: '1.0 µF',
      rating: '6.3V (0201)',
      fpcPin: 20,
      netName: 'VREG_LDO_1V8',
      netColor: '#22c55e', // Green
      expectedGR: '0.410',
      normalVoltage: '1.80V DC',
      symptomEn: 'Display Blank / Phone Gets Stuck on Logo or Reboots Every 2 Minutes',
      symptomMl: 'ഡിസ്പ്ലേ ബ്ലാങ്ക്, ഫോൺ ലോഗോയിൽ തങ്ങുകയോ റീബൂട്ട് ആവുകയോ ചെയ്യുക',
      shortEffectEn: '1.8V IO master bus pulled down. Main PMIC cuts power or CPU cannot read panel ID.',
      shortEffectMl: '1.8V സിസ്റ്റം റെയിൽ നിലയ്ക്കുകയും പ്രധാന PMIC തകരാർ കാരണം ഷട്ട്ഡൗൺ ആവുകയും ചെയ്യും.',
      fixGuideEn: 'Check 1.8V rail diode reading. If shorted, clear C_VIO.',
      fixGuideMl: '1.8V റെയിൽ പരിശോധിക്കുക. ഷോർട്ട് മാറ്റാൻ C_VIO മാറ്റുക.',
      x: 415,
      y: 190,
      w: 48,
      h: 28,
    },
    {
      id: 'fl_mipi',
      name: 'FL2 / FL3',
      type: 'filter',
      value: 'Choke 4-pin',
      rating: 'MIPI EMI Filter',
      fpcPin: 26,
      netName: 'MIPI_DSI_CLK_P/N',
      netColor: '#ec4899', // Pink
      expectedGR: '0.385 (Both pins)',
      normalVoltage: '1.2V High Speed',
      symptomEn: 'White Screen, Colored Vertical Stripes, Glitched Screen or No Graphics',
      symptomMl: 'വെളുത്ത വരകൾ, കളർ സ്ട്രൈപ്പുകൾ, ഗ്രാഫിക്സ് തെറ്റി വരിക',
      shortEffectEn: 'Open choke breaks high-speed clock/data packet to LCD Driver IC.',
      shortEffectMl: 'ഫിൽട്ടർ തകരാറായാൽ SoC-യിൽ നിന്നുള്ള ഹൈ-സ്പീഡ് ഡാറ്റ ഡിസ്പ്ലേയിലേക്ക് എത്തില്ല.',
      fixGuideEn: 'Measure Diode drop on both sides of filter. If one side is OL, jumper pin 1 to 4 and 2 to 3 straight across.',
      fixGuideMl: 'ഫിൽട്ടറിന്റെ ഇരുവശവും ഡയോഡ് ഡ്രോപ്പ് നോക്കുക. ഒരു വശം OL ആണെങ്കിൽ നേരെ ജമ്പർ ചെയ്യുക.',
      x: 485,
      y: 130,
      w: 52,
      h: 24,
    },
  ];

  const selectedNode = components.find((c) => c.id === selectedComponentId) || components[0];

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-950/80 border border-amber-800 text-amber-400">
            <Tv className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>{isMl ? 'കോംബോ ഡിസ്പ്ലേ FPC & കപ്പാസിറ്റർ കണക്ഷൻ ഡയഗ്രം' : 'Combo Display FPC & Capacitor Breakdown Diagram'}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-900/60 text-amber-300 border border-amber-700 uppercase">
                Interactive
              </span>
            </h4>
            <p className="text-xs text-slate-400">
              {isMl
                ? 'താഴെയുള്ള കപ്പാസിറ്ററുകളിൽ ക്ലിക്ക് ചെയ്ത് തകരാർ ലക്ഷണവും ജമ്പർ ഫിക്സും കാണുക (ബാക്ക്‌ലൈറ്റ്, പവർ, ടച്ച് ലൈനുകൾ)'
                : 'Click any below-connector capacitor or EMI filter to inspect its fault complaint & jumper fix'}
            </p>
          </div>
        </div>

        {/* Legend pills */}
        <div className="flex items-center gap-2 text-[11px] font-mono flex-wrap">
          <span className="flex items-center gap-1 text-orange-400">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" /> Backlight (LED_A)
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block" /> +5.5V / -5.5V Bias
          </span>
          <span className="flex items-center gap-1 text-yellow-400">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" /> Touch 3V
          </span>
          <span className="flex items-center gap-1 text-pink-400">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block" /> MIPI Data
          </span>
        </div>
      </div>

      {/* Interactive Vector SVG Diagram */}
      <div className="bg-[#0b1120] border border-slate-800 rounded-xl p-3 sm:p-4 overflow-x-auto shadow-inner relative">
        <svg
          viewBox="0 0 600 270"
          className="w-full min-w-[560px] h-auto select-none filter drop-shadow-md"
        >
          <defs>
            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <pattern id="pcbGridSub" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#162238" strokeWidth="0.5" />
            </pattern>
          </defs>

          {/* PCB Canvas background */}
          <rect x="10" y="10" width="580" height="250" rx="14" fill="#07131e" stroke="#1e293b" strokeWidth="1.5" />
          <rect x="10" y="10" width="580" height="250" rx="14" fill="url(#pcbGridSub)" opacity="0.8" />

          {/* DISPLAY FPC CONNECTOR HOUSING AT TOP */}
          <g>
            <rect x="40" y="25" width="520" height="50" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
            <rect x="45" y="30" width="510" height="40" rx="4" fill="#020617" stroke="#1e293b" strokeWidth="1" />
            <text x="300" y="46" fill="#64748b" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="1">
              DISPLAY & TOUCH FPC CONNECTOR (J1801 / J4500)
            </text>

            {/* FPC Pins Row */}
            {Array.from({ length: 28 }).map((_, i) => {
              const pinNum = (i + 1) * 2; // Even pins 2 to 56
              const px = 55 + i * 18;
              const isMatchedPin = components.some((c) => c.fpcPin === pinNum);
              return (
                <g key={i}>
                  <rect
                    x={px}
                    y={52}
                    width={10}
                    height={14}
                    rx={2}
                    fill={isMatchedPin ? '#f59e0b' : '#334155'}
                    stroke={isMatchedPin ? '#fbbf24' : '#475569'}
                    strokeWidth="1"
                  />
                  {i % 4 === 0 && (
                    <text x={px + 5} y={49} fill="#94a3b8" fontSize="6" fontFamily="monospace" textAnchor="middle">
                      {pinNum}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Colored Traces connecting FPC to Components */}
          {/* 1. Pin 2 (LED_A) -> FL1 -> C_BL1 */}
          <path d="M 64 66 L 64 100 L 84 100 L 84 130" fill="none" stroke="#f97316" strokeWidth="2.5" />
          <path d="M 84 152 L 84 190" fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3,2" />

          {/* 2. Pin 4 (LED_K) -> C_BL2 */}
          <path d="M 82 66 L 82 100 L 154 100 L 154 190" fill="none" stroke="#fb923c" strokeWidth="2" />

          {/* 3. Pin 8 (AVDD) -> C_AVDD */}
          <path d="M 118 66 L 118 110 L 236 110 L 236 190" fill="none" stroke="#06b6d4" strokeWidth="2" />

          {/* 4. Pin 10 (AVEE) -> C_AVEE */}
          <path d="M 136 66 L 136 110 L 306 110 L 306 190" fill="none" stroke="#a855f7" strokeWidth="2" />

          {/* 5. Pin 16 (TP_VDD) -> C_TP */}
          <path d="M 190 66 L 190 120 L 374 120 L 374 190" fill="none" stroke="#eab308" strokeWidth="2" />

          {/* 6. Pin 20 (VIO_1V8) -> C_VIO */}
          <path d="M 226 66 L 226 120 L 439 120 L 439 190" fill="none" stroke="#22c55e" strokeWidth="2" />

          {/* 7. Pin 26 (MIPI) -> FL2/FL3 */}
          <path d="M 280 66 L 280 105 L 511 105 L 511 130" fill="none" stroke="#ec4899" strokeWidth="2" />

          {/* GROUND PLANE BUS AT BOTTOM */}
          <rect x="40" y="235" width="520" height="15" rx="3" fill="#1e293b" stroke="#334155" strokeWidth="1" />
          <text x="300" y="246" fill="#64748b" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            CHASSIS GROUND RETURN PLANE (GND / 0.000V)
          </text>

          {/* Ground return lines from capacitors */}
          {[84, 154, 236, 306, 374, 439].map((cx, idx) => (
            <path key={idx} d={`M ${cx} 218 L ${cx} 235`} fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="2,2" />
          ))}

          {/* INTERACTIVE COMPONENT BOXES */}
          {components.map((comp) => {
            const isSelected = selectedComponentId === comp.id;
            const isCap = comp.type === 'cap';
            const isFilter = comp.type === 'filter';

            return (
              <g
                key={comp.id}
                onClick={() => setSelectedComponentId(comp.id)}
                className="cursor-pointer transition-all duration-150"
                filter={isSelected ? 'url(#glowEffect)' : undefined}
              >
                {/* Component Body */}
                <rect
                  x={comp.x}
                  y={comp.y}
                  width={comp.w}
                  height={comp.h}
                  rx={4}
                  fill={isCap ? (isSelected ? '#7c2d12' : '#451a03') : isSelected ? '#1e1b4b' : '#0f172a'}
                  stroke={isSelected ? '#38bdf8' : comp.netColor}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                />

                {/* Silver End Caps for Ceramic Capacitors */}
                {isCap && (
                  <>
                    <rect x={comp.x} y={comp.y} width={7} height={comp.h} rx={2} fill="#94a3b8" />
                    <rect x={comp.x + comp.w - 7} y={comp.y} width={7} height={comp.h} rx={2} fill="#94a3b8" />
                  </>
                )}

                {/* Text Label */}
                <text
                  x={comp.x + comp.w / 2}
                  y={comp.y + comp.h / 2 + 3}
                  fill={isSelected ? '#ffffff' : '#f8fafc'}
                  fontSize={comp.w > 50 ? '9' : '8'}
                  fontWeight="bold"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {comp.name}
                </text>

                {/* Pin indicator badge */}
                <circle
                  cx={comp.x + comp.w / 2}
                  cy={comp.y - 7}
                  r={isSelected ? 6 : 5}
                  fill={comp.netColor}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 1.5 : 0.5}
                />
                <text
                  x={comp.x + comp.w / 2}
                  y={comp.y - 4}
                  fill="#000000"
                  fontSize="7"
                  fontWeight="black"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {comp.fpcPin}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Component Diagnostic & Jumper Card */}
      <div className="bg-slate-900 border-2 border-cyan-500/70 rounded-xl p-4 sm:p-5 shadow-2xl space-y-3 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <span
              className="w-3.5 h-3.5 rounded-full animate-ping"
              style={{ backgroundColor: selectedNode.netColor }}
            />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-black text-white font-mono">{selectedNode.name}</h4>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300">
                  FPC PIN #{selectedNode.fpcPin}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold">
                  {selectedNode.value} · {selectedNode.rating}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Rail: <strong className="text-white">{selectedNode.netName}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Expected Diode</span>
              <strong className="text-cyan-300 text-sm">{selectedNode.expectedGR}</strong>
            </div>
            <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Operating Voltage</span>
              <strong className="text-emerald-300 text-sm">{selectedNode.normalVoltage}</strong>
            </div>
          </div>
        </div>

        {/* Complaint & Fault Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-950/80 p-3 rounded-lg border border-rose-900/60 space-y-1">
            <span className="text-rose-400 font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{isMl ? 'തകരാർ ലക്ഷണം (Complaint Symptom):' : 'Complaint Symptom:'}</span>
            </span>
            <p className="text-rose-200 font-medium leading-relaxed">
              {isMl ? selectedNode.symptomMl : selectedNode.symptomEn}
            </p>
            <div className="pt-1.5 border-t border-slate-800/80 text-[11px] text-slate-300">
              <strong className="text-amber-400">{isMl ? 'ഷോർട്ട് ഇംപാക്റ്റ്:' : 'Short Impact:'} </strong>
              {isMl ? selectedNode.shortEffectMl : selectedNode.shortEffectEn}
            </div>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-lg border border-emerald-900/60 space-y-1">
            <span className="text-emerald-400 font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isMl ? 'പ്രാക്ടിക്കൽ ബെഞ്ച് പരിഹാരം (Bench Fix):' : 'Practical Bench Repair:'}</span>
            </span>
            <p className="text-emerald-200 leading-relaxed font-sans">
              {isMl ? selectedNode.fixGuideMl : selectedNode.fixGuideEn}
            </p>
            <div className="pt-1.5 border-t border-slate-800/80 text-[11px] text-slate-400">
              <span className="text-cyan-300 font-semibold">{isMl ? 'പ്രോബിംഗ് നിർദ്ദേശം:' : 'Probing Rule:'} </span>
              {isMl
                ? 'റെഡ് പ്രോബ് GND-ലും ബ്ലാക്ക് പ്രോബ് ടെസ്റ്റ് പോയിന്റിലും വച്ച് ഡയോഡ് റീഡിംഗ് എടുക്കുക.'
                : 'Red probe to GND, Black probe to test pad. 0.000 indicates dead short.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
