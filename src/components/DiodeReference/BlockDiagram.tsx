import React, { useState } from 'react';
import { PlatformType, Language } from '../../types';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Info,
  Zap,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { AndroidLogo } from '../BrandLogos';

interface BlockDiagramProps {
  platform?: PlatformType;
  onChangePlatform?: (p: PlatformType) => void;
  lang: Language;
}

interface CircuitBlock {
  id: string;
  nameEn: string;
  nameMl: string;
  subEn: string;
  subMl: string;
  x: number;
  y: number;
  width: number;
  height: number;
  category: 'power' | 'logic' | 'display' | 'io' | 'rf';
  voltages: string;
  diodeDrop: string;
  testPointsEn: string;
  testPointsMl: string;
  failureSymptomsEn: string;
  failureSymptomsMl: string;
  benchTipsEn: string;
  benchTipsMl: string;
}

export const BlockDiagram: React.FC<BlockDiagramProps> = ({
  platform,
  onChangePlatform,
  lang,
}) => {
  const [selectedBlockId, setSelectedBlockId] = useState<string>('pmic');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const blocks: CircuitBlock[] = [
    {
      id: 'port',
      nameEn: 'USB-C Port & OVP IC',
      nameMl: 'യു.എസ്.ബി-സി പോർട്ട് & OVP ഐ.സി',
      subEn: 'VBUS 5.0V-9.0V, CC1/CC2',
      subMl: '5V VBUS & CC ലൈനുകൾ',
      x: 30,
      y: 60,
      width: 170,
      height: 70,
      category: 'power',
      voltages: '5.0V - 9.0V (QC/PD Fast Charge)',
      diodeDrop: '0.520V - 0.640V (CC1/CC2 ~0.590V)',
      testPointsEn: 'Input capacitor on OVP chip (C_VBUS), CC1/CC2 pins on Type-C socket.',
      testPointsMl: 'OVP ഐ.സിയുടെ ഇൻപുട്ട് കപ്പാസിറ്റർ, ടൈപ്പ്-സി CC1/CC2 പിന്നുകൾ.',
      failureSymptomsEn: 'Draws 0.00A on USB meter, no fast charging, PC connection fails.',
      failureSymptomsMl: 'യു.എസ്.ബി മീറ്ററിൽ 0.00A റീഡിംഗ്, ചാർജ്ജ് ആവാതിരിക്കുക, കമ്പ്യൂട്ടറിൽ കണക്റ്റ് ആവാതിരിക്കുക.',
      benchTipsEn: 'If OVP chip is burnt, bypass input cap to output cap to verify charging IC before replacing.',
      benchTipsMl: 'OVP ചിപ്പ് കേടായാൽ ഇൻപുട്ട് കപ്പാസിറ്ററിൽ നിന്ന് ഔട്ട്പുട്ടിലേക്ക് താൽക്കാലിക ജമ്പർ ചെയ്തു ടെസ്റ്റ് ചെയ്യാം.',
    },
    {
      id: 'charger',
      nameEn: 'Charging IC (SMB / BQ / MTK)',
      nameMl: 'ചാർജ്ജിംഗ് ഐ.സി (SMB / BQ)',
      subEn: 'Generates VPH_PWR / VSYS',
      subMl: 'VPH_PWR ഉത്പാദിപ്പിക്കുന്നു',
      x: 230,
      y: 60,
      width: 180,
      height: 70,
      category: 'power',
      voltages: '3.7V - 4.35V (VPH_PWR / VDD_MAIN)',
      diodeDrop: '0.380V - 0.440V',
      testPointsEn: 'Main system inductor (LX coil) and primary bootstrap capacitor.',
      testPointsMl: 'മെയിൻ സിസ്റ്റം കോയിൽ (LX Coil), ബൂട്ട്സ്ട്രാപ്പ് കപ്പാസിറ്റർ.',
      failureSymptomsEn: 'Phone completely dead, high battery drain (heating charging IC), fake charging.',
      failureSymptomsMl: 'ഫോൺ പൂർണ്ണമായി ഡെഡ് ആവുക, ഐ.സി അമിതമായി ചൂടാവുക, ഫേക്ക് ചാർജ്ജിംഗ്.',
      benchTipsEn: 'Measure diode mode on main coil. If 0.000V, inject 3.8V at 2A using rosin flux to find shorted capacitor.',
      benchTipsMl: 'മെയിൻ കോയിലിൽ GR നോക്കുക. 0.000V ആണെങ്കിൽ റോസിൻ പുക ഉപയോഗിച്ച് 3.8V ഇഞ്ചക്റ്റ് ചെയ്യുക.',
    },
    {
      id: 'battery',
      nameEn: 'Battery & BMS Gauge',
      nameMl: 'ബാറ്ററി & BMS സെൻസിംഗ്',
      subEn: 'VBAT, BATT_ID, NTC',
      subMl: 'VBAT, തെർമിസ്റ്റർ ലൈൻ',
      x: 30,
      y: 170,
      width: 170,
      height: 70,
      category: 'power',
      voltages: '3.8V - 4.4V (Nominal 3.85V)',
      diodeDrop: 'VBAT: 0.425V | ID/NTC: 0.620V - 0.710V',
      testPointsEn: 'Battery FPC positive pad, NTC thermistor pull-up resistor.',
      testPointsMl: 'ബാറ്ററി FPC പോസിറ്റീവ് പിൻ, NTC തെർമിസ്റ്റർ റെസിസ്റ്റർ.',
      failureSymptomsEn: 'Temperature error warning, restarts every 3 minutes, battery percent stuck at 1%.',
      failureSymptomsMl: 'ബാറ്ററി ടെമ്പറേച്ചർ എറർ, 3 മിനിറ്റിനുള്ളിൽ റീസ്റ്റാർട്ട് ആവുക, ശതമാനം കൂടാതിരിക്കുക.',
      benchTipsEn: 'Check 0-Ohm battery BMS fuse (R010) inside battery protection flex if phone shuts down under load.',
      benchTipsMl: 'ലോഡ് വരുമ്പോൾ ഫോൺ ഓഫ് ആവുകയാണെങ്കിൽ ബാറ്ററി ബോർഡിലെ R010 ഫ്യൂസ് ജമ്പർ ചെയ്യുക.',
    },
    {
      id: 'pmic',
      nameEn: 'Main PMIC (Qualcomm / MediaTek)',
      nameMl: 'മെയിൻ PMIC (ക്വാൽകോം/MTK)',
      subEn: 'Buck 0.8V Core, LDO 1.8V IO',
      subMl: 'ബക്ക് 0.8V കോർ, LDO 1.8V IO',
      x: 440,
      y: 110,
      width: 190,
      height: 90,
      category: 'power',
      voltages: '0.8V Core, 1.1V RAM, 1.8V IO, 2.8V Sensor',
      diodeDrop: 'Core: 0.035V | 1.8V: 0.415V | 2.8V: 0.520V',
      testPointsEn: 'Surrounding Buck Coils (L1 to L6) and 1.8V Always-On LDO capacitors.',
      testPointsMl: 'PMIC-ന് ചുറ്റുമുള്ള ബക്ക് കോയിലുകൾ, 1.8V LDO കപ്പാസിറ്ററുകൾ.',
      failureSymptomsEn: 'Short to ground on secondary rails, 0.05A stuck on DC power supply, dead boot.',
      failureSymptomsMl: 'ഡിസി സപ്ലൈയിൽ 0.05A ൽ സ്റ്റക്ക് ആവുക, സിപിയു ഓൺ ആവാതിരിക്കുക, സെക്കൻഡറി ഷോർട്ട്.',
      benchTipsEn: 'Core rails naturally measure low resistance (0.025-0.050V) due to CPU silicon. Do not mistake for short!',
      benchTipsMl: 'സിപിയു കോർ കോയിലുകളിൽ കുറഞ്ഞ റീഡിംഗ് (0.035V) സാധാരണമാണ്. അത് ഷോർട്ട് ആയി തെറ്റിദ്ധരിക്കരുത്!',
    },
    {
      id: 'cpu',
      nameEn: 'Snapdragon / MediaTek SoC',
      nameMl: 'സ്നാപ്ഡ്രാഗൺ / മീഡിയാടെക് SoC',
      subEn: 'Application Processor + LPDDR',
      subMl: 'പ്രോസസ്സർ & റാം ചിപ്പ്',
      x: 660,
      y: 110,
      width: 190,
      height: 90,
      category: 'logic',
      voltages: '0.75V - 0.95V VDD_APC, 1.1V LPDDR4X/5',
      diodeDrop: '0.025V - 0.045V (CPU Core low ohms)',
      testPointsEn: 'Oscillator crystal (19.2MHz / 38.4MHz), PS_HOLD / AP_RESET test point.',
      testPointsMl: 'ക്രിസ്റ്റൽ ഓസിലേറ്റർ, PS_HOLD ടെസ്റ്റ് പോയിന്റ്.',
      failureSymptomsEn: 'Dead boot, stuck on 0.15A-0.25A on DC supply, camera/audio missing after drop.',
      failureSymptomsMl: 'താഴെ വീണ ശേഷം ഫോൺ ഡെഡ് ആവുക, ഓഡിയോ/ക്യാമറ വർക്ക് ചെയ്യാതിരിക്കുക (ഡ്രൈ സോൾഡർ).',
      benchTipsEn: 'Poco X3 and Redmi Note 10 frequently require CPU/RAM reballing due to cracked solder balls beneath BGA.',
      benchTipsMl: 'പോകോ X3, റെഡ്മി നോട്ട് 10 എന്നിവയിൽ സിപിയു റീബോളിംഗ് ആവശ്യമായി വരാറുണ്ട്.',
    },
    {
      id: 'storage',
      nameEn: 'UFS / eMMC Flash Storage',
      nameMl: 'UFS / eMMC സ്റ്റോറേജ് ചിപ്പ്',
      subEn: 'System ROM, OS & User Data',
      subMl: 'സിസ്റ്റം മെമ്മറി & OS',
      x: 880,
      y: 110,
      width: 170,
      height: 70,
      category: 'logic',
      voltages: '1.8V VCCQ, 2.95V VCC, 1.2V VCCQ2',
      diodeDrop: '1.8V: 0.420V | 2.9V: 0.510V | CLK: 0.480V',
      testPointsEn: 'VCC and VCCQ decoupling capacitors adjacent to flash chip.',
      testPointsMl: 'ഫ്ലാഷ് ചിപ്പിന് അരികിലെ VCC, VCCQ കപ്പാസിറ്ററുകൾ.',
      failureSymptomsEn: 'Stuck in 9008 EDL mode, BROM crash loop, restart on brand logo.',
      failureSymptomsMl: 'ഫോൺ 9008 EDL മോഡിൽ മാത്രം കാണിക്കുക, ലോഗോയിൽ റീസ്റ്റാർട്ട്.',
      benchTipsEn: 'If storage VCC 2.9V capacitor is shorted, the CPU will fail to load the kernel and loop forever.',
      benchTipsMl: '2.9V ലൈനിലെ കപ്പാസിറ്റർ ഷോർട്ട് ആയാൽ ഫോൺ തുടർച്ചയായി റീസ്റ്റാർട്ട് ആവും.',
    },
    {
      id: 'display',
      nameEn: 'Display & Backlight Driver',
      nameMl: 'ഡിസ്‌പ്ലേ & ബാക്ക്‌ലൈറ്റ് ഡ്രൈവർ',
      subEn: 'Backlight Coil & Bias PMIC',
      subMl: 'ബൂസ്റ്റ് കോയിൽ & ബയാസ് പവർ',
      x: 440,
      y: 240,
      width: 190,
      height: 75,
      category: 'display',
      voltages: 'LCD: 20V-32V Boost | OLED: +4.6V / -4.4V',
      diodeDrop: 'LED+: 0.550V | Bias: 0.520V | MIPI: 0.380V',
      testPointsEn: 'Backlight boost diode anode/cathode, display connector MIPI filter chokes.',
      testPointsMl: 'ബാക്ക്‌ലൈറ്റ് ബൂസ്റ്റ് ഡയോഡ്, ഡിസ്‌പ്ലേ കണക്ടറിലെ MIPI ഫിൽട്ടറുകൾ.',
      failureSymptomsEn: 'Black screen with incoming call vibration, torch shows faint logo, pink screen lines.',
      failureSymptomsMl: 'കോൾ വരുമ്പോൾ വൈബ്രേഷൻ ഉണ്ട് പക്ഷെ ഡിസ്‌പ്ലേ ബ്ലാക്ക്, ടോർച്ച് അടിച്ചാൽ ചിത്രം കാണാം.',
      benchTipsEn: 'Always check the 4-pin or 6-pin dual-choke MIPI noise filters. If one choke is open, you get no picture.',
      benchTipsMl: 'MIPI കോയിലുകൾ ഓപ്പൺ (OL) ആയാൽ ഡിസ്‌പ്ലേയിൽ ചിത്രം വരില്ല.',
    },
    {
      id: 'touch',
      nameEn: 'Touch Digitizer Controller',
      nameMl: 'ടച്ച് സ്ക്രീൻ കൺട്രോളർ',
      subEn: 'I2C SDA/SCL, INT, 1.8V/3.0V',
      subMl: 'I2C ഡാറ്റാ, ക്ലോക്ക് & പവർ',
      x: 660,
      y: 240,
      width: 190,
      height: 75,
      category: 'io',
      voltages: '1.8V VDD_IO, 3.0V VDD_A',
      diodeDrop: 'SCL/SDA: 0.620V | INT: 0.610V | RST: 0.520V',
      testPointsEn: 'Touch I2C pull-up resistors (2.2k Ohm to 1.8V line), FPC latch pins.',
      testPointsMl: 'ടച്ച് I2C പുൾ-അപ്പ് റെസിസ്റ്ററുകൾ, കണക്ടർ പിന്നുകൾ.',
      failureSymptomsEn: 'Touch not working anywhere, ghost touch, touch freezes after 10 seconds of usage.',
      failureSymptomsMl: 'ടച്ച് ഒട്ടും പ്രവർത്തിക്കാതിരിക്കുക, തനിയെ ഞെങ്ങുക (ഘോസ്റ്റ് ടച്ച്), ഇടയ്ക്കിടെ ഫ്രീസ് ആവുക.',
      benchTipsEn: 'SCL and SDA lines must measure near identical GR values (~0.620V). If one is OL, touch controller is dead or line cut.',
      benchTipsMl: 'SCL, SDA ലൈനുകളിൽ ഒരേ വാല്യൂ (0.620V) ഉണ്ടെന്ന് ഉറപ്പാക്കുക.',
    },
    {
      id: 'camera',
      nameEn: 'Camera PMIC & Sensor Bus',
      nameMl: 'ക്യാമറ പവർ & MIPI CSI ബസ്',
      subEn: '2.8V AVDD, 1.05V DVDD, CSI',
      subMl: 'ക്യാമറ വോൾട്ടേജുകൾ & സിഗ്നൽ',
      x: 880,
      y: 220,
      width: 170,
      height: 75,
      category: 'io',
      voltages: '2.8V Analog, 1.05V Core, 1.8V IO',
      diodeDrop: 'AVDD: 0.520V | DVDD: 0.390V | CSI: 0.380V',
      testPointsEn: 'Camera FPC power pins, MIPI CSI differential pairs.',
      testPointsMl: 'ക്യാമറ FPC പവർ പിന്നുകൾ, MIPI CSI ലൈനുകൾ.',
      failureSymptomsEn: 'Camera app immediately crashes or closes, black screen on 0.6x ultrawide or 1x.',
      failureSymptomsMl: 'ക്യാമറ ആപ്പ് ഓപ്പൺ ചെയ്യുമ്പോൾ ഉടൻ ക്ലോസ് ആവുക, ബ്ലാക്ക് സ്ക്രീൻ.',
      benchTipsEn: 'A shorted 2.8V camera line can pull down shared 1.8V rails and prevent phone from booting.',
      benchTipsMl: 'ക്യാമറ ലൈൻ ഷോർട്ട് ആയാൽ ഫോൺ ഓൺ ആവാതെ റീബൂട്ട് ലൂപ്പിൽ പെടാം.',
    },
    {
      id: 'audio',
      nameEn: 'Audio Codec & Speaker PA',
      nameMl: 'ഓഡിയോ കോഡെക് & സ്പീക്കർ PA',
      subEn: 'WCD / Class-D Boosted PA',
      subMl: 'സ്പീക്കർ ആംപ്ലിഫയർ ഐ.സി',
      x: 440,
      y: 350,
      width: 190,
      height: 75,
      category: 'io',
      voltages: '1.8V Logic, 5.0V - 8.5V Boosted PA VDD',
      diodeDrop: 'SPK+: 0.490V | SPK-: 0.490V | MIC: 0.510V',
      testPointsEn: 'Speaker output inductors, microphone bias capacitor.',
      testPointsMl: 'സ്പീക്കർ കോയിലുകൾ, മൈക്ക് കപ്പാസിറ്ററുകൾ.',
      failureSymptomsEn: 'No ringtone, speaker crackling, mic not recording voice notes.',
      failureSymptomsMl: 'റിംഗ് സൗണ്ട് ഇല്ലാതിരിക്കുക, മൈക്കിൽ ശബ്ദം കേൾക്കാതിരിക്കുക.',
      benchTipsEn: 'Check 0-ohm series coils on SPK+ / SPK- audio output and verify 1.8V analog bias to WCD audio codec.',
      benchTipsMl: 'സ്പീക്കർ കോയിലുകൾ പരിശോധിക്കുക; 1.8V ബയാസ് വോൾട്ടേജ് ഉറപ്പാക്കുക.',
    },
    {
      id: 'rf',
      nameEn: 'RF Transceiver & Power Amp (PA)',
      nameMl: 'നെറ്റ്‌വർക്ക് ട്രാൻസീവർ & പവർ ആംപ് (PA)',
      subEn: 'WTR/SDR, Baseband PMIC, FEM',
      subMl: 'WTR/SDR, ബേസ്‌ബാൻഡ് PMIC',
      x: 660,
      y: 350,
      width: 250,
      height: 75,
      category: 'rf',
      voltages: '1.0V BB_CORE, 1.8V BB_IO, VPA_APT (0.5V-3.4V)',
      diodeDrop: 'Transceiver rails: 0.380V - 0.480V',
      testPointsEn: 'Baseband PMIC inductors, antenna switch coupler pads.',
      testPointsMl: 'ബേസ്‌ബാൻഡ് കോയിലുകൾ, ആന്റിന സ്വിച്ച് പാഡുകൾ.',
      failureSymptomsEn: 'No Service, Emergency Calls Only, Baseband Unknown (*#06# shows blank IMEI).',
      failureSymptomsMl: 'നോ സർവീസ്, എമർജൻസി കോൾസ് ഒൺലി, ഐഎംഇഐ (IMEI) കാണിക്കാതിരിക്കുക.',
      benchTipsEn: 'If IMEI is missing (*#06# empty), reball or replace WTR transceiver or Baseband PMIC (PMD9645/PMD9655).',
      benchTipsMl: '*#06# അടിച്ചാൽ IMEI നമ്പർ കാണുന്നില്ലെങ്കിൽ WTR ഐ.സി അല്ലെങ്കിൽ ബേസ്‌ബാൻഡ് PMIC മാറ്റണം.',
    },
  ];

  const activeBlock = blocks.find((b) => b.id === selectedBlockId) || blocks[3];

  return (
    <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-xl">
      {/* Platform Header & Zoom Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-cyan-950/70 border border-cyan-800 text-cyan-400">
              <Activity className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-white text-base">
              {lang === 'ml' ? 'ആൻഡ്രോയിഡ് ആർക്കിടെക്ചർ ബ്ലോക്ക് ഡയഗ്രം' : 'Android SoC & Power Block Diagram'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {lang === 'ml'
              ? 'ക്ലിക്ക് ചെയ്ത് ഓരോ ഐ.സിയുടെയും വോൾട്ടേജ്, ഡയോഡ് റീഡിംഗ്, ടെസ്റ്റിംഗ് ടിപ്പുകൾ പരിശോധിക്കുക.'
              : 'Interactive motherboard schematic flow: Click any block to inspect rail voltages, diode values & test points.'}
          </p>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400 text-xs font-semibold">
            <AndroidLogo className="w-3.5 h-3.5" />
            <span>Android Architecture</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono text-slate-300 px-1">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive SVG Diagram Viewport */}
      <div className="relative overflow-x-auto overflow-y-hidden bg-slate-950/80 rounded-xl border border-slate-800 p-3 min-h-[360px] flex items-center justify-center">
        <div
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
            width: '1080px',
            height: '450px',
          }}
          className="relative flex-shrink-0"
        >
          <svg
            viewBox="0 0 1080 450"
            className="w-full h-full select-none"
          >
            <defs>
              <linearGradient id="busGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
              </marker>
            </defs>

            {/* Circuit Grid Background */}
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.5" />
            </pattern>
            <rect width="1080" height="450" fill="url(#grid)" opacity="0.6" />

            {/* Connecting Bus Lines with Arrows */}
            <g stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8">
              {/* Port -> Charger */}
              <path d="M 200 95 L 230 95" markerEnd="url(#arrow)" />
              {/* Battery -> Charger */}
              <path d="M 115 170 L 115 145 L 280 145 L 280 130" markerEnd="url(#arrow)" />
              {/* Charger -> PMIC (VPH_PWR / VDD_MAIN) */}
              <path d="M 410 95 L 440 140" markerEnd="url(#arrow)" />
              {/* PMIC -> CPU */}
              <path d="M 630 155 L 660 155" markerEnd="url(#arrow)" />
              {/* CPU -> Storage */}
              <path d="M 850 155 L 880 155" markerEnd="url(#arrow)" />
              {/* PMIC -> Display */}
              <path d="M 535 200 L 535 240" markerEnd="url(#arrow)" />
              {/* CPU -> Display (MIPI) */}
              <path d="M 720 200 L 720 225 L 630 270" markerEnd="url(#arrow)" stroke="#10b981" />
              {/* CPU -> Touch (I2C) */}
              <path d="M 755 200 L 755 240" markerEnd="url(#arrow)" stroke="#f59e0b" />
              {/* PMIC -> Touch (1.8V) */}
              <path d="M 630 250 L 660 250" markerEnd="url(#arrow)" />
              {/* CPU -> Camera (CSI) */}
              <path d="M 850 180 L 965 180 L 965 220" markerEnd="url(#arrow)" stroke="#10b981" />
              {/* PMIC -> Audio Codec */}
              <path d="M 490 200 L 490 350" markerEnd="url(#arrow)" />
              {/* PMIC & CPU -> RF Baseband */}
              <path d="M 780 200 L 780 350" markerEnd="url(#arrow)" stroke="#a855f7" />
            </g>

            {/* Bus Labels */}
            <text x="215" y="85" fill="#38bdf8" fontSize="10" fontFamily="monospace">VBUS 5V</text>
            <text x="395" y="115" fill="#10b981" fontSize="10" fontFamily="monospace">VPH / VDD_MAIN</text>
            <text x="635" y="145" fill="#38bdf8" fontSize="10" fontFamily="monospace">0.8V CORE</text>
            <text x="855" y="145" fill="#f59e0b" fontSize="10" fontFamily="monospace">UFS / NVMe</text>

            {/* Circuit Blocks */}
            {blocks.map((b) => {
              const isSelected = selectedBlockId === b.id;

              let strokeColor = '#334155';
              let fillColor = '#0f172a';
              let accentColor = '#38bdf8';

              if (b.category === 'power') accentColor = '#38bdf8';
              if (b.category === 'logic') accentColor = '#10b981';
              if (b.category === 'display') accentColor = '#06b6d4';
              if (b.category === 'io') accentColor = '#f59e0b';
              if (b.category === 'rf') accentColor = '#a855f7';

              if (isSelected) {
                strokeColor = accentColor;
                fillColor = '#1e293b';
              }

              return (
                <g
                  key={b.id}
                  onClick={() => setSelectedBlockId(b.id)}
                  className="cursor-pointer transition-all duration-200"
                >
                  {/* Outer glow when selected */}
                  {isSelected && (
                    <rect
                      x={b.x - 3}
                      y={b.y - 3}
                      width={b.width + 6}
                      height={b.height + 6}
                      rx="14"
                      fill="none"
                      stroke={accentColor}
                      strokeWidth="2"
                      opacity="0.5"
                    />
                  )}

                  {/* Block Body */}
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.width}
                    height={b.height}
                    rx="10"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    className="hover:stroke-slate-500 transition"
                  />

                  {/* Category Accent Stripe */}
                  <rect
                    x={b.x + 3}
                    y={b.y + 3}
                    width="4"
                    height={b.height - 6}
                    rx="2"
                    fill={accentColor}
                  />

                  {/* Title & Subtitle */}
                  <text
                    x={b.x + 16}
                    y={b.y + 24}
                    fill="#f8fafc"
                    fontWeight="700"
                    fontSize="12.5"
                    fontFamily="sans-serif"
                  >
                    {lang === 'ml' ? b.nameMl : b.nameEn}
                  </text>
                  <text
                    x={b.x + 16}
                    y={b.y + 44}
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {lang === 'ml' ? b.subMl : b.subEn}
                  </text>

                  {/* Voltage badge */}
                  <text
                    x={b.x + 16}
                    y={b.y + 60}
                    fill={accentColor}
                    fontWeight="600"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {b.voltages.split(',')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Block Inspector Panel */}
      {activeBlock && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <h4 className="font-bold text-white text-sm">
                {lang === 'ml' ? activeBlock.nameMl : activeBlock.nameEn}
              </h4>
              <span className="text-xs text-slate-400 font-mono">
                ({lang === 'ml' ? activeBlock.subMl : activeBlock.subEn})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300">
                Operating Voltage: {activeBlock.voltages}
              </span>
            </div>
          </div>

          {/* Test Points, Expected Diode Drop, & Symptoms */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-cyan-400 block font-semibold">
                Expected Diode Drop (GR)
              </span>
              <p className="text-slate-100 font-mono font-bold mt-1 text-sm">
                {activeBlock.diodeDrop}
              </p>
              <span className="text-[11px] text-slate-400 block mt-1">
                Red probe on GND, Black probe on rail.
              </span>
            </div>

            <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-emerald-400 block font-semibold">
                Critical Test Points
              </span>
              <p className="text-slate-300 mt-1 leading-relaxed">
                {lang === 'ml' ? activeBlock.testPointsMl : activeBlock.testPointsEn}
              </p>
            </div>

            <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-amber-400 block font-semibold">
                Common Bench Failure Symptoms
              </span>
              <p className="text-slate-300 mt-1 leading-relaxed">
                {lang === 'ml' ? activeBlock.failureSymptomsMl : activeBlock.failureSymptomsEn}
              </p>
            </div>
          </div>

          {/* Technician Bench Tip */}
          <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-800/60 flex items-start gap-2 text-xs text-cyan-200">
            <Zap className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-cyan-300 font-semibold">
                {lang === 'ml' ? 'ടെക്നീഷ്യൻ ടിപ്പ്:' : 'Bench Repair Tip:'}
              </strong>{' '}
              <span>{lang === 'ml' ? activeBlock.benchTipsMl : activeBlock.benchTipsEn}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
