import React, { useState } from 'react';
import { Language } from '../../types';
import { BASIC_LESSONS } from '../../data/learningData';
import {
  Calculator,
  Zap,
  Sliders,
  Cpu,
  Layers,
  Thermometer,
  Ruler,
  Info,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

interface ConverterCalcProps {
  lang: Language;
}

export const ConverterCalc: React.FC<ConverterCalcProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  // Calculator Sub-Mode: 'ohms' | 'smd' | 'units'
  const [calcMode, setCalcMode] = useState<'ohms' | 'smd' | 'units'>('ohms');

  // 1. Ohm's Law Calculator State
  const [voltage, setVoltage] = useState<string>('4.20');
  const [current, setCurrent] = useState<string>('2.00');
  const [calcSource, setCalcSource] = useState<'vi' | 'vr' | 'ir'>('vi');
  const [manualRes, setManualRes] = useState<string>('2.10');

  // Calculated Ohm's values
  const vNum = parseFloat(voltage) || 0;
  const iNum = parseFloat(current) || 0;
  const rNum = parseFloat(manualRes) || 0;

  let calculatedR = 0;
  let calculatedP = 0;
  let calculatedV = 0;
  let calculatedI = 0;

  if (calcSource === 'vi') {
    calculatedR = iNum > 0 ? vNum / iNum : 0;
    calculatedP = vNum * iNum;
  } else if (calcSource === 'vr') {
    calculatedI = rNum > 0 ? vNum / rNum : 0;
    calculatedP = calculatedI > 0 ? vNum * calculatedI : 0;
  } else if (calcSource === 'ir') {
    calculatedV = iNum * rNum;
    calculatedP = calculatedV * iNum;
  }

  // 2. SMD Resistor Decoder State
  const [smdInput, setSmdInput] = useState<string>('4R7');

  const decodeSMD = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return { value: '---', tolerance: '---', type: '---' };

    // Decimal 'R' notation (e.g. 4R7 = 4.7 ohms, R22 = 0.22 ohms, 0R01 = 0.01 ohms)
    if (clean.includes('R')) {
      const val = clean.replace('R', '.');
      const num = parseFloat(val);
      if (!isNaN(num)) {
        return {
          value: num < 1 ? `${num} Ω (${num * 1000} mΩ)` : `${num} Ω`,
          tolerance: '± 1% or ± 5%',
          type: clean.length === 3 ? '3-Digit Decimal Code' : '4-Digit High-Precision Code',
        };
      }
    }

    // 3-digit code (e.g. 102 = 10 * 10^2 = 1000 ohms = 1k, 473 = 47k)
    if (/^\d{3}$/.test(clean)) {
      const sig = parseInt(clean.substring(0, 2), 10);
      const mult = Math.pow(10, parseInt(clean.charAt(2), 10));
      const ohms = sig * mult;
      let formatted = `${ohms} Ω`;
      if (ohms >= 1000000) formatted = `${(ohms / 1000000).toFixed(2)} MΩ`;
      else if (ohms >= 1000) formatted = `${(ohms / 1000).toFixed(2)} kΩ`;

      return {
        value: formatted,
        tolerance: '± 5% (Standard Tolerance)',
        type: '3-Digit EIA Standard SMD Code',
      };
    }

    // 4-digit code (e.g. 1001 = 100 * 10^1 = 1000 ohms = 1k, 4702 = 47k)
    if (/^\d{4}$/.test(clean)) {
      const sig = parseInt(clean.substring(0, 3), 10);
      const mult = Math.pow(10, parseInt(clean.charAt(3), 10));
      const ohms = sig * mult;
      let formatted = `${ohms} Ω`;
      if (ohms >= 1000000) formatted = `${(ohms / 1000000).toFixed(2)} MΩ`;
      else if (ohms >= 1000) formatted = `${(ohms / 1000).toFixed(2)} kΩ`;

      return {
        value: formatted,
        tolerance: '± 1% (Precision Tolerance)',
        type: '4-Digit Precision SMD Code',
      };
    }

    // Common EIA-96 codes (e.g. 01A = 100 ohms, 68C = 49.9k)
    const eia96Base: Record<string, number> = {
      '01': 100, '02': 102, '10': 124, '20': 158, '30': 200, '40': 255, '50': 324, '68': 499, '88': 806, '96': 976,
    };
    const eiaMult: Record<string, number> = {
      'Y': 0.01, 'X': 0.1, 'A': 1, 'B': 10, 'C': 100, 'D': 1000, 'E': 10000,
    };

    if (clean.length === 3) {
      const numPart = clean.slice(0, 2);
      const letterPart = clean.slice(2, 3);
      if (eia96Base[numPart] && eiaMult[letterPart] !== undefined) {
        const ohms = eia96Base[numPart] * eiaMult[letterPart];
        let formatted = `${ohms} Ω`;
        if (ohms >= 1000) formatted = `${(ohms / 1000).toFixed(2)} kΩ`;
        return {
          value: formatted,
          tolerance: '± 1% (EIA-96 Precision)',
          type: 'EIA-96 Ultra-Compact 0603/0402 Code',
        };
      }
    }

    return { value: 'Invalid code format', tolerance: '---', type: 'Unrecognized SMD Code' };
  };

  const smdResult = decodeSMD(smdInput);

  // 3. Unit Converter State
  const [resInputVal, setResInputVal] = useState<string>('2.2');
  const [resInputUnit, setResInputUnit] = useState<'ohm' | 'kohm' | 'mohm'>('kohm');

  const [capInputVal, setCapInputVal] = useState<string>('100');
  const [capInputUnit, setCapInputUnit] = useState<'pf' | 'nf' | 'uf'>('nf');

  const [tempC, setTempC] = useState<string>('350');
  const [milVal, setMilVal] = useState<string>('8'); // 8 mil standard PCB trace width

  // Resistance conversion
  const rawOhms = (() => {
    const val = parseFloat(resInputVal) || 0;
    if (resInputUnit === 'ohm') return val;
    if (resInputUnit === 'kohm') return val * 1000;
    return val * 1000000;
  })();

  // Capacitance conversion (base in pF)
  const rawPF = (() => {
    const val = parseFloat(capInputVal) || 0;
    if (capInputUnit === 'pf') return val;
    if (capInputUnit === 'nf') return val * 1000;
    return val * 1000000;
  })();

  // Temp conversion
  const cNum = parseFloat(tempC) || 0;
  const fNum = Math.round((cNum * 9) / 5 + 32);

  // Trace length conversion (mil to mm)
  const milNum = parseFloat(milVal) || 0;
  const mmNum = (milNum * 0.0254).toFixed(3);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/40 text-cyan-400">
              <Calculator className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {isMl ? 'ഇലക്ട്രിക്കൽ കാൽക്കുലേറ്ററുകൾ & കൺവെർട്ടർ' : "Ohm's Law & Bench Converters"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'വോൾട്ടേജ്, ആംപിയർ, വാട്ടേജ്, SMD റെസിസ്റ്റർ കോഡ് ഡീകോഡർ, കപ്പാസിറ്റൻസ് മാറ്റങ്ങൾ'
                  : "Ohm's law wattage, SMD resistor 3/4-digit decoder, and capacitance/resistance unit converters"}
              </p>
            </div>
          </div>

          {/* Sub-Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800">
            <button
              onClick={() => setCalcMode('ohms')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                calcMode === 'ohms'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isMl ? 'ഓംസ് നിയമം & പവർ' : "Ohm's & Power"}
            </button>
            <button
              onClick={() => setCalcMode('smd')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                calcMode === 'smd'
                  ? 'bg-amber-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isMl ? 'SMD കോഡ് ഡീകോഡർ' : 'SMD Decoder'}
            </button>
            <button
              onClick={() => setCalcMode('units')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                calcMode === 'units'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isMl ? 'യൂണിറ്റ് കൺവെർട്ടർ' : 'Unit Shifts'}
            </button>
          </div>
        </div>
      </div>

      {/* 1. OHM'S LAW CALCULATOR VIEW */}
      {calcMode === 'ohms' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Input Panel (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>{isMl ? 'അറിയാവുന്ന അളവുകൾ നൽകുക:' : 'Enter Known Parameters:'}</span>
              </span>

              {/* Mode Selector */}
              <select
                value={calcSource}
                onChange={(e) => setCalcSource(e.target.value as any)}
                className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-cyan-300 font-mono focus:outline-none"
              >
                <option value="vi">V & I (Find R & P)</option>
                <option value="vr">V & R (Find I & P)</option>
                <option value="ir">I & R (Find V & P)</option>
              </select>
            </div>

            {/* Inputs based on source */}
            {(calcSource === 'vi' || calcSource === 'vr') && (
              <div>
                <label className="text-xs text-slate-400 block font-semibold mb-1">
                  {isMl ? 'വോൾട്ടേജ് (V):' : 'Voltage (V):'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    value={voltage}
                    onChange={(e) => setVoltage(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-sm text-cyan-400 focus:outline-none focus:border-cyan-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">Volts (V)</span>
                </div>
              </div>
            )}

            {(calcSource === 'vi' || calcSource === 'ir') && (
              <div>
                <label className="text-xs text-slate-400 block font-semibold mb-1">
                  {isMl ? 'കറന്റ് (I):' : 'Current (I):'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-sm text-emerald-400 focus:outline-none focus:border-emerald-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">Amperes (A)</span>
                </div>
              </div>
            )}

            {(calcSource === 'vr' || calcSource === 'ir') && (
              <div>
                <label className="text-xs text-slate-400 block font-semibold mb-1">
                  {isMl ? 'റെസിസ്റ്റൻസ് (R):' : 'Resistance (R):'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    value={manualRes}
                    onChange={(e) => setManualRes(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-sm text-amber-400 focus:outline-none focus:border-amber-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">Ohms (Ω)</span>
                </div>
              </div>
            )}

            {/* Quick Presets for Mobile Repairs */}
            <div className="pt-2 border-t border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2">
                {isMl ? 'മൊബൈൽ ബെഞ്ച് പ്രീസെറ്റുകൾ:' : 'Mobile Bench Presets:'}
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => {
                    setVoltage('4.20');
                    setCurrent('2.00');
                    setCalcSource('vi');
                  }}
                  className="p-1.5 rounded bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 text-left truncate"
                >
                  4.2V @ 2A (Fast Boot)
                </button>
                <button
                  onClick={() => {
                    setVoltage('5.00');
                    setCurrent('0.05');
                    setCalcSource('vi');
                  }}
                  className="p-1.5 rounded bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 text-left truncate"
                >
                  5.0V @ 50mA (Fake Chg)
                </button>
                <button
                  onClick={() => {
                    setVoltage('1.80');
                    setManualRes('2200');
                    setCalcSource('vr');
                  }}
                  className="p-1.5 rounded bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 text-left truncate"
                >
                  1.8V @ 2.2k (I2C Pullup)
                </button>
                <button
                  onClick={() => {
                    setVoltage('1.20');
                    setCurrent('2.80');
                    setCalcSource('vi');
                  }}
                  className="p-1.5 rounded bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 text-left truncate"
                >
                  1.2V @ 2.8A (Rosin Short)
                </button>
              </div>
            </div>
          </div>

          {/* Results Output (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {isMl ? 'കണക്കുകൂട്ടിയ ഫലങ്ങൾ:' : 'Calculated Electrical Values:'}
              </span>

              {/* Big Metrics Display */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center font-mono">
                  <span className="text-[10px] text-slate-500 uppercase block font-sans font-bold">
                    {calcSource === 'ir' ? 'VOLTAGE (V)' : 'RESISTANCE (R)'}
                  </span>
                  <span className="text-3xl font-black text-cyan-400 py-1 block">
                    {calcSource === 'ir'
                      ? `${calculatedV.toFixed(3)} V`
                      : `${calculatedR.toFixed(3)} Ω`}
                  </span>
                  <span className="text-xs text-slate-500">
                    {calcSource === 'ir' ? 'V = I × R' : 'R = V / I'}
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center font-mono">
                  <span className="text-[10px] text-slate-500 uppercase block font-sans font-bold">
                    POWER / WATTAGE (P)
                  </span>
                  <span className="text-3xl font-black text-amber-400 py-1 block">
                    {calculatedP.toFixed(2)} W
                  </span>
                  <span className="text-xs text-slate-500">P = V × I</span>
                </div>
              </div>

              {/* Practical Bench Interpretation */}
              <div className="p-3.5 rounded-lg bg-cyan-950/40 border border-cyan-800/60 text-xs text-cyan-200 leading-relaxed space-y-1">
                <strong className="text-white block">
                  {isMl ? 'മൊബൈൽ സർക്യൂട്ട് നിഗമനം:' : 'Bench Diagnostic Interpretation:'}
                </strong>
                <p>
                  {calculatedP > 8
                    ? isMl
                      ? 'ഉയർന്ന വാട്ടേജ് (>8W)! ഫാസ്റ്റ് ചാർജ്ജിംഗിലോ പവർ ഇഞ്ചക്ഷനിലോ ഈ പവർ വരുന്നത് കമ്പോണന്റുകൾ പെട്ടെന്ന് ചൂടാക്കും.'
                      : 'High power dissipation (>8W)! If injected onto a shorted line, the faulty capacitor will liquefy rosin frost in under 0.2 seconds.'
                    : calculatedP < 0.2
                    ? isMl
                      ? 'വളരെ കുറഞ്ഞ പവർ. ഇത് സാധാരണ സ്റ്റാൻഡ്‌ബൈ അല്ലെങ്കിൽ ലീക്കേജ് കറന്റാണ്.'
                      : 'Low power state (<0.2W). Typical standby quiescent leakage or disconnected power key line.'
                    : isMl
                    ? 'സാധാരണ മൊബൈൽ ഓപ്പറേറ്റിംഗ് പവർ റേഞ്ച്.'
                    : 'Normal operating power band for smartphone logic circuits.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SMD RESISTOR DECODER VIEW */}
      {calcMode === 'smd' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>{isMl ? 'SMD റെസിസ്റ്റർ കോഡ് നൽകുക:' : 'Enter SMD Marking Code:'}</span>
            </span>

            <div>
              <input
                type="text"
                value={smdInput}
                onChange={(e) => setSmdInput(e.target.value.toUpperCase())}
                placeholder="e.g. 4R7, 102, 1001, 01A..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-lg text-amber-400 text-center tracking-widest focus:outline-none focus:border-amber-500 uppercase"
              />
              <span className="text-[11px] text-slate-500 mt-1 block text-center">
                Supports 3-digit (102), 4-digit (1001), decimal (4R7, R10), and EIA-96 (01A)
              </span>
            </div>

            {/* Quick Chips */}
            <div className="pt-2 border-t border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2">
                {isMl ? 'പതിവായി കാണുന്ന കോഡുകൾ:' : 'Common Motherboard Codes:'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['0R00', '0R01', '4R7', '102', '222', '103', '104', '1001', '01A', '68C'].map((code) => (
                  <button
                    key={code}
                    onClick={() => setSmdInput(code)}
                    className="px-2.5 py-1 rounded bg-slate-950 hover:bg-slate-850 border border-slate-800 text-xs font-mono text-amber-300 transition"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              {isMl ? 'ഡീകോഡ് ചെയ്ത റെസിസ്റ്റൻസ്:' : 'Decoded Resistance & Tolerance:'}
            </span>

            {/* Visual Chip Representation */}
            <div className="bg-slate-950 border-2 border-slate-800 rounded-xl p-6 text-center shadow-inner flex flex-col items-center justify-center">
              <div className="w-36 h-20 bg-neutral-900 border-4 border-neutral-700 rounded-md flex items-center justify-center shadow-2xl relative">
                {/* Silver solder terminal ends */}
                <div className="absolute left-0 top-0 bottom-0 w-3 bg-slate-300 rounded-l-sm border-r border-slate-500" />
                <div className="absolute right-0 top-0 bottom-0 w-3 bg-slate-300 rounded-r-sm border-l border-slate-500" />
                <span className="font-mono text-2xl font-black text-amber-400 tracking-wider">
                  {smdInput.trim() || '---'}
                </span>
              </div>

              <div className="mt-4">
                <span className="text-3xl font-mono font-black text-white block">
                  {smdResult.value}
                </span>
                <span className="text-xs text-amber-400 font-semibold block mt-1">
                  Tolerance: {smdResult.tolerance}
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Standard: {smdResult.type}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
              <strong className="text-white block mb-0.5">
                {isMl ? 'ബെഞ്ച് നുറുങ്ങുകൾ:' : 'Bench Probing Tip:'}
              </strong>
              <p>
                {isMl
                  ? '0R00 അല്ലെങ്കിൽ 0R01 എന്ന് കണ്ടാൽ അത് കറന്റ് സെൻസിംഗ് റെസിസ്റ്ററോ സീറോ-ഓം ജമ്പറോ ആണ്. ബസ്സർ മോഡിൽ ബീപ്പ് കേൾക്കണം.'
                  : '0R00 or 0R01 marks a low-resistance current sense resistor or 0-ohm bridge. It must read near 0.0Ω and beep continuously on continuity mode.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. UNITS CONVERTER (RESISTANCE, CAPACITANCE, LENGTH, TEMP) */}
      {calcMode === 'units' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Resistance Conversion */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow space-y-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>{isMl ? 'റെസിസ്റ്റൻസ് (Ω ↔ kΩ ↔ MΩ)' : 'Resistance Unit Shifts'}</span>
            </span>

            <div className="flex gap-2">
              <input
                type="number"
                value={resInputVal}
                onChange={(e) => setResInputVal(e.target.value)}
                className="w-2/3 bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-sm text-cyan-400 focus:outline-none"
              />
              <select
                value={resInputUnit}
                onChange={(e) => setResInputUnit(e.target.value as any)}
                className="w-1/3 bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-xs text-slate-300 focus:outline-none"
              >
                <option value="ohm">Ω (Ohms)</option>
                <option value="kohm">kΩ (Kilo)</option>
                <option value="mohm">MΩ (Mega)</option>
              </select>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs space-y-1 text-slate-300">
              <div className="flex justify-between">
                <span>Ohms (Ω):</span>
                <span className="text-cyan-400 font-bold">{rawOhms.toLocaleString()} Ω</span>
              </div>
              <div className="flex justify-between">
                <span>Kilo-Ohms (kΩ):</span>
                <span className="text-cyan-400 font-bold">{(rawOhms / 1000).toFixed(3)} kΩ</span>
              </div>
              <div className="flex justify-between">
                <span>Mega-Ohms (MΩ):</span>
                <span className="text-cyan-400 font-bold">{(rawOhms / 1000000).toFixed(6)} MΩ</span>
              </div>
            </div>
          </div>

          {/* Capacitance Conversion */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow space-y-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>{isMl ? 'കപ്പാസിറ്റൻസ് (pF ↔ nF ↔ µF)' : 'Capacitance Unit Shifts'}</span>
            </span>

            <div className="flex gap-2">
              <input
                type="number"
                value={capInputVal}
                onChange={(e) => setCapInputVal(e.target.value)}
                className="w-2/3 bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-sm text-emerald-400 focus:outline-none"
              />
              <select
                value={capInputUnit}
                onChange={(e) => setCapInputUnit(e.target.value as any)}
                className="w-1/3 bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-xs text-slate-300 focus:outline-none"
              >
                <option value="pf">pF (Pico)</option>
                <option value="nf">nF (Nano)</option>
                <option value="uf">µF (Micro)</option>
              </select>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs space-y-1 text-slate-300">
              <div className="flex justify-between">
                <span>Pico-Farads (pF):</span>
                <span className="text-emerald-400 font-bold">{rawPF.toLocaleString()} pF</span>
              </div>
              <div className="flex justify-between">
                <span>Nano-Farads (nF):</span>
                <span className="text-emerald-400 font-bold">{(rawPF / 1000).toFixed(3)} nF</span>
              </div>
              <div className="flex justify-between">
                <span>Micro-Farads (µF):</span>
                <span className="text-emerald-400 font-bold">{(rawPF / 1000000).toFixed(6)} µF</span>
              </div>
            </div>
          </div>

          {/* Temperature Conversion */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow space-y-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Thermometer className="w-4 h-4 text-rose-400" />
              <span>{isMl ? 'താപനില (°C ↔ °F)' : 'SMD Station Temperature'}</span>
            </span>

            <div className="relative">
              <input
                type="number"
                value={tempC}
                onChange={(e) => setTempC(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-sm text-rose-400 focus:outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">Celsius (°C)</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs text-center">
              <span className="text-xl font-black text-rose-400">{fNum} °F</span>
              <span className="text-[10px] text-slate-500 block">Equivalent Fahrenheit</span>
            </div>
          </div>

          {/* Trace Length Conversion (Mil to mm) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow space-y-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Ruler className="w-4 h-4 text-purple-400" />
              <span>{isMl ? 'ട്രാക്ക് കനം (mil ↔ mm)' : 'PCB Trace Width (Mil ↔ mm)'}</span>
            </span>

            <div className="relative">
              <input
                type="number"
                value={milVal}
                onChange={(e) => setMilVal(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-sm text-purple-400 focus:outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">mil (thou)</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs text-center">
              <span className="text-xl font-black text-purple-400">{mmNum} mm</span>
              <span className="text-[10px] text-slate-500 block">Metric Width ({parseFloat(mmNum) * 1000} µm)</span>
            </div>
          </div>
        </div>
      )}

      {/* Basic Electronics Cards (Permanent Bench Guides) */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>{isMl ? 'അടിസ്ഥാന ഇലക്ട്രോണിക്സ് & സർക്യൂട്ട് നിയമങ്ങൾ' : 'Basic Electronics & Board Principles'}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BASIC_LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow space-y-2 hover:border-slate-700 transition"
            >
              <h4 className="text-xs font-bold text-cyan-300">
                {isMl ? lesson.titleMl : lesson.titleEn}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isMl ? lesson.summaryMl : lesson.summaryEn}
              </p>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 font-mono text-[11px] text-emerald-400">
                <strong>Rule: </strong>{isMl ? lesson.keyRuleMl : lesson.keyRuleEn}
              </div>
              <p className="text-[11px] text-slate-400 italic">
                {isMl ? lesson.benchExampleMl : lesson.benchExampleEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
