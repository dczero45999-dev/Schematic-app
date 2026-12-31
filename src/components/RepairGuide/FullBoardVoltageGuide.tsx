import React, { useState } from 'react';
import { Language } from '../../types';
import {
  Activity,
  Zap,
  Cpu,
  Tv,
  Power,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
  Layers,
} from 'lucide-react';

interface FullBoardVoltageGuideProps {
  lang: Language;
}

export const FullBoardVoltageGuide: React.FC<FullBoardVoltageGuideProps> = ({ lang }) => {
  const isMl = lang === 'ml';
  const [activeSection, setActiveSection] = useState<'boot' | 'charging' | 'pmic' | 'display'>('boot');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-800 text-cyan-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>{isMl ? 'ഫുൾ-ബോർഡ് വോൾട്ടേജ് & ലോജിക് സിഗ്നൽ മാസ്റ്റർ ഗൈഡ്' : 'Full-Board Voltage & Logic Signal Master Guide'}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold uppercase">
                Multimeter / Scope
              </span>
            </h4>
            <p className="text-xs text-slate-400">
              {isMl
                ? 'പവർ കീ ബൂട്ട് വോൾട്ടേജ്, ചാർജ്ജിംഗ് പാത്ത്, PMIC ബക്ക്/LDO റെയിലുകൾ, ഡിസ്പ്ലേ ബയാസ് സിഗ്നലുകൾ'
                : 'Power key sequence, complete charging tree, PMIC buck/LDO levels & display bias logic signals'}
            </p>
          </div>
        </div>

        {/* Section Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveSection('boot')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSection === 'boot'
                ? 'bg-amber-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            <span>{isMl ? '1. ബൂട്ട് സീക്വൻസ്' : '1. Boot Sequence'}</span>
          </button>

          <button
            onClick={() => setActiveSection('charging')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSection === 'charging'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{isMl ? '2. ചാർജ്ജിംഗ് പാത്ത്' : '2. Charging Path'}</span>
          </button>

          <button
            onClick={() => setActiveSection('pmic')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSection === 'pmic'
                ? 'bg-cyan-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{isMl ? '3. PMIC Buck/LDO' : '3. PMIC Buck/LDO'}</span>
          </button>

          <button
            onClick={() => setActiveSection('display')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSection === 'display'
                ? 'bg-purple-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span>{isMl ? '4. ഡിസ്‌പ്ലേ & ടച്ച്' : '4. Display & Touch'}</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: POWER KEY & BOOT SEQUENCE */}
      {activeSection === 'boot' && (
        <div className="space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <h5 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Power className="w-4 h-4" />
              <span>{isMl ? 'പവർ കീ സിഗ്നൽ & ഫോൺ ഓണാകുന്ന ഘട്ടങ്ങൾ (Boot Progression):' : 'Power Key Trigger & Phone Boot Progression:'}</span>
            </h5>
            <p className="text-xs text-slate-400">
              {isMl
                ? 'ഫോൺ ഓണാക്കാൻ പവർ കീ അമർത്തുമ്പോൾ വോൾട്ടേജ് മാറുന്ന രീതിയും സിപിയു ഹാൻഡ്-ഓവറും:'
                : 'DC voltmeter probe on Power Key pad during boot triggers:'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">State A: Idle Standby</span>
                <strong className="text-cyan-300 text-base">1.80V / 3.70V</strong>
                <p className="text-slate-400 font-sans text-[11px] mt-1">
                  {isMl ? 'സ്വിച്ച് അമർത്താത്ത അവസ്ഥ. പുൾ-അപ്പ് വോൾട്ടേജ് ഉണ്ടായിരിക്കണം.' : 'Switch released. Pulled high by PMIC pull-up resistor.'}
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-amber-900/60">
                <span className="text-amber-400 block text-[10px] uppercase">State B: Button Pressed</span>
                <strong className="text-amber-300 text-base">0.00V (GND)</strong>
                <p className="text-slate-400 font-sans text-[11px] mt-1">
                  {isMl ? 'സ്വിച്ച് അമർത്തുമ്പോൾ ഗ്രൗണ്ടിലേക്ക് താഴും. PMIC സ്റ്റാർട്ട് ട്രിഗ്ഗർ ചെയ്യും.' : 'Drains to 0V ground. Triggers PMIC oscillator & sequence generator.'}
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-emerald-900/60">
                <span className="text-emerald-400 block text-[10px] uppercase">State C: PS_HOLD Handover</span>
                <strong className="text-emerald-300 text-base">1.80V Steady</strong>
                <p className="text-slate-400 font-sans text-[11px] mt-1">
                  {isMl ? 'സിപിയു ബൂട്ട് ചെയ്ത് പവർ പിടിച്ചു നിർത്തുന്നു. ഇത് ഇല്ലെങ്കിൽ ഫോൺ റീബൂട്ട് ആകും.' : 'CPU asserts PS_HOLD / AP_BIAS to lock PMIC alive. If missing, phone shuts off.'}
                </p>
              </div>
            </div>

            {/* Table of Boot Logic Signals */}
            <div className="overflow-x-auto rounded-lg border border-slate-800 mt-2">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 font-mono uppercase text-[10px] text-slate-400">
                  <tr>
                    <th className="p-2.5">Signal Name</th>
                    <th className="p-2.5">Idle Voltage</th>
                    <th className="p-2.5">Active Voltage</th>
                    <th className="p-2.5">Fault Symptom</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">PWR_KEY / AP_PWR_BTN_L</td>
                    <td className="p-2.5 font-mono text-cyan-300">1.8V / 3.7V</td>
                    <td className="p-2.5 font-mono text-amber-300">0.0V (Pulse)</td>
                    <td className="p-2.5 text-slate-300">Dead phone, no current draw when pressing power key</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">PS_HOLD / AP_TO_PMIC_RESET</td>
                    <td className="p-2.5 font-mono text-slate-500">0.0V</td>
                    <td className="p-2.5 font-mono text-emerald-300">1.8V Steady</td>
                    <td className="p-2.5 text-slate-300">Phone draws 80mA-120mA while pressing key, drops to 0mA on release</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">CLK_32K (Sleep Crystal)</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.9V DC Bias</td>
                    <td className="p-2.5 font-mono text-purple-300">32.768 kHz Sine</td>
                    <td className="p-2.5 text-slate-300">Phone restarts repeatedly or freezes immediately upon screen sleep</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">RESET_L (SoC Master Reset)</td>
                    <td className="p-2.5 font-mono text-rose-400">0.0V (Reset Active)</td>
                    <td className="p-2.5 font-mono text-emerald-300">1.8V (Released)</td>
                    <td className="p-2.5 text-slate-300">If held at 0V, CPU remains permanently frozen in reset state</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: COMPLETE CHARGING PATH */}
      {activeSection === 'charging' && (
        <div className="space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <h5 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>{isMl ? 'കംപ്ലീറ്റ് ചാർജ്ജിംഗ് പാത്ത് വോൾട്ടേജ് ചെക്ക്‌ലിസ്റ്റ്:' : 'Complete Charging Path Voltage Tree:'}</span>
            </h5>

            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 font-mono uppercase text-[10px] text-slate-400">
                  <tr>
                    <th className="p-2.5">Stage & Test Point</th>
                    <th className="p-2.5">Normal Voltage</th>
                    <th className="p-2.5">Diode GR Value</th>
                    <th className="p-2.5">If Missing / 0V (Fix)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">1. Type-C VBUS Pin A4/B4</td>
                    <td className="p-2.5 font-mono text-amber-300">5.0V - 5.2V (QC: 9V)</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.540</td>
                    <td className="p-2.5 text-slate-300">Clean lint from port or solder new Type-C receptacle</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">2. Sub Flex Main Interconnect</td>
                    <td className="p-2.5 font-mono text-amber-300">5.0V - 5.2V</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.540</td>
                    <td className="p-2.5 text-slate-300">Replace Sub-to-Main flex cable or jumper 5V wire</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">3. OVP IC Input Pad</td>
                    <td className="p-2.5 font-mono text-amber-300">5.0V</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.540</td>
                    <td className="p-2.5 text-slate-300">Torn trace leading to motherboard. Solder 0.1mm jumper.</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">4. OVP IC Output Pad</td>
                    <td className="p-2.5 font-mono text-emerald-300">5.0V (Same as In)</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.540</td>
                    <td className="p-2.5 text-rose-300 font-bold">OVP IC blown! Jumper In cap to Out cap.</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">5. VPH_PWR Inductor (Charging IC)</td>
                    <td className="p-2.5 font-mono text-cyan-300">3.7V - 4.2V</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.380</td>
                    <td className="p-2.5 text-slate-300">Replace PMI632/SM5714 charging buck IC</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">6. Battery Connector (VBAT+)</td>
                    <td className="p-2.5 font-mono text-emerald-300">4.20V - 4.35V</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.425</td>
                    <td className="p-2.5 text-slate-300">Check battery sense FET / current sense resistor</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">7. USB_DP & USB_DM (D+ / D-)</td>
                    <td className="p-2.5 font-mono text-purple-300">0.0V idle / 3.3V burst</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.640 (Matched pair)</td>
                    <td className="p-2.5 text-slate-300">Slow 0.45A charging or no PC detect. Check ESD protection diodes.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: PMIC BUCK & LDO RAILS */}
      {activeSection === 'pmic' && (
        <div className="space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <h5 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>{isMl ? 'പ്രൈമറി & സെക്കൻഡറി PMIC ബക്ക് / LDO വോൾട്ടേജ് ലെവലുകൾ:' : 'Primary & Secondary PMIC Buck / LDO Rails:'}</span>
            </h5>

            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 font-mono uppercase text-[10px] text-slate-400">
                  <tr>
                    <th className="p-2.5">Power Rail Name</th>
                    <th className="p-2.5">Voltage</th>
                    <th className="p-2.5">Tolerance</th>
                    <th className="p-2.5">Target Subsystem</th>
                    <th className="p-2.5">Normal Diode GR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">VREG_S1A / VCORE</td>
                    <td className="p-2.5 font-mono text-amber-300">0.85V</td>
                    <td className="p-2.5 font-mono text-slate-400">±20mV</td>
                    <td className="p-2.5 text-slate-300">CPU Little/Big Cores</td>
                    <td className="p-2.5 font-mono text-amber-300">0.110 (Low resistance normal)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">VREG_S2A / VGPU</td>
                    <td className="p-2.5 font-mono text-amber-300">0.80V</td>
                    <td className="p-2.5 font-mono text-slate-400">±25mV</td>
                    <td className="p-2.5 text-slate-300">Adreno / Mali GPU Graphics</td>
                    <td className="p-2.5 font-mono text-amber-300">0.120</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">VREG_S4A / VREG_1V8</td>
                    <td className="p-2.5 font-mono text-emerald-300">1.80V</td>
                    <td className="p-2.5 font-mono text-slate-400">±10mV</td>
                    <td className="p-2.5 text-slate-300">Master IO & Sensor Pull-ups</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.410</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">VREG_S3A / RAM_VDD</td>
                    <td className="p-2.5 font-mono text-cyan-300">1.10V</td>
                    <td className="p-2.5 font-mono text-slate-400">±15mV</td>
                    <td className="p-2.5 text-slate-300">LPDDR4 / LPDDR4X Memory</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.280</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">VCC_UFS / VCC_EMMC</td>
                    <td className="p-2.5 font-mono text-purple-300">2.95V - 3.30V</td>
                    <td className="p-2.5 font-mono text-slate-400">±50mV</td>
                    <td className="p-2.5 text-slate-300">NAND Flash Memory Core</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.450</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold text-white">VCCQ_UFS / VCCQ_EMMC</td>
                    <td className="p-2.5 font-mono text-emerald-300">1.80V / 1.20V</td>
                    <td className="p-2.5 font-mono text-slate-400">±15mV</td>
                    <td className="p-2.5 text-slate-300">NAND Flash IO Controller</td>
                    <td className="p-2.5 font-mono text-cyan-300">0.420</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: DISPLAY & TOUCH VOLTAGES */}
      {activeSection === 'display' && (
        <div className="space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <h5 className="text-sm font-bold text-purple-300 flex items-center gap-2">
              <Tv className="w-4 h-4" />
              <span>{isMl ? 'ഡിസ്‌പ്ലേ, ബാക്ക്‌ലൈറ്റ് & ടച്ച് പവർ റഫറൻസ്:' : 'Display, Backlight & Touch Voltage Reference:'}</span>
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-orange-400 font-bold block">LED_A Backlight Boost (LCD)</span>
                <div className="font-mono text-sm text-white">18.0V - 25.0V DC</div>
                <p className="text-slate-400 text-[11px]">
                  Boosted by coil & Schottky diode. If reading 3.7V, backlight driver is not switching.
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-cyan-400 font-bold block">AVDD (+5.5V) & AVEE (-5.5V) Bias</span>
                <div className="font-mono text-sm text-white">+5.5V / -5.5V Symmetrical</div>
                <p className="text-slate-400 text-[11px]">
                  Power rails for TFT liquid crystal alignment. Generated by Display Bias PMIC (e.g. TPS65132).
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-purple-400 font-bold block">ELVDD (+4.6V) & ELVSS (-4.0V) OLED</span>
                <div className="font-mono text-sm text-white">+4.6V / -4.0V Sub-pixel</div>
                <p className="text-slate-400 text-[11px]">
                  For AMOLED / Super AMOLED displays. If ELVSS shorted to GND, screen turns pitch black.
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-yellow-400 font-bold block">Touch VDD & I2C Pull-ups</span>
                <div className="font-mono text-sm text-white">3.0V Power / 1.8V SDA & SCL</div>
                <p className="text-slate-400 text-[11px]">
                  Digitizer IC requires continuous 3.0V supply and 1.8V I2C pull-ups to communicate touch events.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
