import React, { useState } from 'react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import { TOOLS_METERS_DATA, ToolItem } from '../../data/toolsMetersData';
import {
  Activity,
  Zap,
  Gauge,
  Flame,
  Radio,
  Eye,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info,
  ChevronRight,
  ShieldAlert,
  Sliders,
  Thermometer,
} from 'lucide-react';

interface ToolsMetersViewProps {
  lang: Language;
}

export const ToolsMetersView: React.FC<ToolsMetersViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  const [activeToolId, setActiveToolId] = useState<string>('tool_multimeter');
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Simulator States
  // 1. Multimeter mode simulation
  const [meterMode, setMeterMode] = useState<'diode' | 'voltage' | 'continuity' | 'resistance' | 'capacitance'>('diode');

  // 2. DC Power Supply simulation
  const [dcState, setDcState] = useState<'dead' | 'short' | 'pmic_stuck' | 'cpu_stuck' | 'normal'>('normal');

  // 3. USB Tester simulation
  const [usbState, setUsbState] = useState<'dead' | 'fake' | 'normal_5v' | 'qc_9v' | 'pd_12v'>('qc_9v');

  // 4. SMD Station target
  const [smdTarget, setSmdTarget] = useState<'glue' | 'fpc' | 'mic' | 'smd' | 'shield' | 'bga' | 'cpu_cut' | 'cpu_lift'>('bga');

  const activeTool = TOOLS_METERS_DATA.find((t) => t.id === activeToolId) || TOOLS_METERS_DATA[0];

  const toolIcons: Record<string, React.ReactNode> = {
    tool_multimeter: <Activity className="w-4 h-4 text-cyan-400" />,
    tool_power_supply: <Zap className="w-4 h-4 text-amber-400" />,
    tool_usb_meter: <Gauge className="w-4 h-4 text-emerald-400" />,
    tool_smd_station: <Flame className="w-4 h-4 text-rose-400" />,
    tool_oscilloscope: <Radio className="w-4 h-4 text-purple-400" />,
    tool_thermal_rosin: <Eye className="w-4 h-4 text-indigo-400" />,
  };

  // DC Power state specs
  const dcPresets = {
    dead: {
      voltage: '4.20 V',
      current: '0.000 A',
      statusEn: 'No Current Draw (Dead Line)',
      statusMl: 'കറന്റ് എടുക്കുന്നില്ല (ഡെഡ് ലൈൻ)',
      descEn: 'Power key track broken, 1.8V PWR_KEY missing from PMIC, or battery connector trace open.',
      descMl: 'പവർ കീ ട്രാക്ക് കട്ട്, PMIC-ൽ നിന്ന് 1.8V പവർ കീ വോൾട്ട് ഇല്ല, അല്ലെങ്കിൽ ബാറ്ററി കണക്ടർ തകരാർ.',
      badge: 'alert',
    },
    short: {
      voltage: '1.20 V',
      current: '2.850 A',
      statusEn: 'Direct Short / Current Limit Hit',
      statusMl: 'ഡയറക്റ്റ് ഷോർട്ട് / കറന്റ് ലിമിറ്റ് അടിക്കുന്നു',
      descEn: 'Primary rail short: VBAT / VPH_PWR filter capacitor or Charging IC shorted to ground.',
      descMl: 'പ്രൈമറി ലൈൻ ഷോർട്ട്: VBAT / VPH_PWR കപ്പാസിറ്ററോ ചാർജ്ജിംഗ് ഐ.സിയോ ഗ്രൗണ്ടിലേക്ക് ഷോർട്ടായി.',
      badge: 'short',
    },
    pmic_stuck: {
      voltage: '4.20 V',
      current: '0.035 A',
      statusEn: 'Stuck Low (0.010A - 0.050A)',
      statusMl: 'കുറഞ്ഞ ആംപിയറിൽ കുടുങ്ങി (0.035A)',
      descEn: 'PMIC cannot complete power-on reset, 32.768kHz sleep crystal defective, or secondary buck rail short.',
      descMl: 'PMIC ഇനിഷ്യലൈസേഷൻ പരാജയം, 32.768kHz ക്രിസ്റ്റൽ തകരാർ, അല്ലെങ്കിൽ സെക്കൻഡറി ലൈൻ ഷോർട്ട്.',
      badge: 'leakage',
    },
    cpu_stuck: {
      voltage: '4.20 V',
      current: '0.145 A',
      statusEn: 'Stuck Mid (0.080A - 0.180A)',
      statusMl: 'സി.പിയു / മെമ്മറി ഹാംഗ് (0.145A)',
      descEn: 'PMIC outputs healthy, but CPU cannot communicate with eMMC/UFS flash memory, or RAM cold solder.',
      descMl: 'പവർ ഐ.സി ശരിയായി വോൾട്ട് നൽകുന്നുണ്ട്, എന്നാൽ സി.പിയുവും ഇ.എം.എം.സി മെമ്മറിയും തമ്മിലുള്ള ബന്ധം നഷ്ടപ്പെട്ടു.',
      badge: 'alert',
    },
    normal: {
      voltage: '4.20 V',
      current: '0.840 A',
      statusEn: 'Healthy Booting Oscillation',
      statusMl: 'സാധാരണ ബൂട്ടിംഗ് ആംപിയർ വേവ്',
      descEn: 'Normal boot sequence: 0.150A → 0.450A (logo) → 0.840A (OS loading) → drops to 0.020A in sleep.',
      descMl: 'സാധാരണ ബൂട്ടിംഗ്: 0.15A → 0.45A (ലോഗോ വരുന്നു) → 0.84A (സിസ്റ്റം ലോഡ്) → സ്ലീപ്പ് മോഡിൽ 0.02A.',
      badge: 'normal',
    },
  };

  // USB Tester Presets
  const usbPresets = {
    dead: {
      volts: '5.08 V',
      amps: '0.000 A',
      watts: '0.00 W',
      proto: 'NO DRAW',
      diagEn: 'Broken Type-C center tongue, burned VBUS pin, or blown OVP IC.',
      diagMl: 'ടൈപ്പ്-സി പോർട്ട് പൊട്ടി, VBUS ട്രാക്ക് കട്ടായി, അല്ലെങ്കിൽ OVP ഐ.സി കത്തിപ്പോയി.',
    },
    fake: {
      volts: '5.02 V',
      amps: '0.045 A',
      watts: '0.22 W',
      proto: 'FALSE CHARGE',
      diagEn: 'UI shows lightning bolt icon, but battery percentage drains or does not increase. Bad Charging IC.',
      diagMl: 'ഫോണിൽ ചാർജ്ജ് ആകുന്നത് കാണാം, എന്നാൽ ആംപിയർ ഇല്ല. ചാർജ്ജിംഗ് ഐ.സി തകരാറിലാണ്.',
    },
    normal_5v: {
      volts: '4.95 V',
      amps: '0.980 A',
      watts: '4.85 W',
      proto: 'DCP 5V 1A',
      diagEn: 'Standard slow charging. If stuck here on fast phones, D+/D- data lines or CC pins are disconnected.',
      diagMl: 'സാധാരണ സ്ലോ ചാർജ്ജിംഗ്. ഫാസ്റ്റ് ചാർജ്ജ് ആകാത്തതിൽ D+/D- ഡാറ്റ ലൈനുകൾ പരിശോധിക്കുക.',
    },
    qc_9v: {
      volts: '9.15 V',
      amps: '1.820 A',
      watts: '16.65 W',
      proto: 'QC 3.0 / FAST',
      diagEn: 'Qualcomm Quick Charge active. CC handshake and Charging IC fully functional.',
      diagMl: 'ഫാസ്റ്റ് ചാർജ്ജിംഗ് ആക്ടീവ്. ചാർജ്ജിംഗ് ഐ.സിയും CC ലൈനുകളും പൂർണ്ണ പ്രവർത്തനക്ഷമമാണ്.',
    },
    pd_12v: {
      volts: '12.08 V',
      amps: '2.450 A',
      watts: '29.59 W',
      proto: 'USB-PD 3.0 TURBO',
      diagEn: 'High-speed USB-PD Super Charge handshake complete. Full charging logic verified.',
      diagMl: 'ഹൈ-സ്പീഡ് ടർബോ ചാർജ്ജിംഗ് ഹാൻഡ്‌ഷേക്ക് വിജയകരം. ഫോൺ വേഗത്തിൽ ചാർജ്ജാകുന്നു.',
    },
  };

  // SMD station presets
  const smdPresets = {
    glue: {
      temp: '85°C - 95°C',
      air: 'N/A (Hot Plate)',
      nozzle: 'Silicone Mat',
      alloy: 'None',
      nameEn: 'Screen Glue & Battery Adhesive',
      nameMl: 'ഡിസ്‌പ്ലേ ഗ്ലൂ & ബാറ്ററി സെപ്പറേഷൻ',
      cautionEn: 'Do not exceed 100°C on LCD panels to protect backlight polarization.',
      cautionMl: 'എൽ.സി.ഡി ഡിസ്പ്ലേകളിൽ 100°C-ൽ കൂടരുത്; ബാക്ക്‌ലൈറ്റ് കേടാകും.',
    },
    fpc: {
      temp: '260°C - 280°C',
      air: 'Airflow 2 - 3 (Low)',
      nozzle: '6mm Straight',
      alloy: '138°C Low-Melt Paste',
      nameEn: 'Plastic FPC Connectors',
      nameMl: 'പ്ലാസ്റ്റിക് കണക്ടറുകൾ',
      cautionEn: 'Heat primarily from board underside to prevent melting plastic pins.',
      cautionMl: 'പ്ലാസ്റ്റിക് ഉരുകിപ്പോകാതിരിക്കാൻ അടിവശത്ത് നിന്ന് ചൂടാക്കുക.',
    },
    mic: {
      temp: '270°C - 290°C',
      air: 'Airflow 2 (Very Gentle)',
      nozzle: '6mm Straight',
      alloy: '138°C or 183°C',
      nameEn: 'Digital SMD Microphones',
      nameMl: 'ഡിജിറ്റൽ മൈക്രോഫോണുകൾ',
      cautionEn: 'Cover sound hole with Kapton tape; avoid liquid flux entering hole.',
      cautionMl: 'മൈക്കിന്റെ ഹോളിലേക്ക് ഫ്ലക്സോ ചൂടോ കയറാതെ കാപ്റ്റൺ ടേപ്പ് ഒട്ടിക്കുക.',
    },
    smd: {
      temp: '310°C - 330°C',
      air: 'Airflow 2 - 3',
      nozzle: '4mm Bent',
      alloy: '183°C Leaded Solder',
      nameEn: 'Small SMD Resistors & Capacitors (0201/0402)',
      nameMl: 'ചെറിയ SMD കപ്പാസിറ്ററുകളും റെസിസ്റ്ററുകളും',
      cautionEn: 'Keep airflow low so adjacent microscopic components do not fly off PCB.',
      cautionMl: 'അടുത്തുള്ള ചെറിയ കമ്പോണന്റുകൾ പറന്നുപോകാതിരിക്കാൻ എയർഫ്ലോ കുറച്ച് വെയ്ക്കുക.',
    },
    shield: {
      temp: '350°C - 380°C',
      air: 'Airflow 5 - 6 (High)',
      nozzle: '10mm Large',
      alloy: 'Low-Melt Alloy on Joint Corners',
      nameEn: 'Metal RF Shields & Cans',
      nameMl: 'മെറ്റൽ ഷീൽഡുകൾ നീക്കം ചെയ്യൽ',
      cautionEn: 'Never pry cold; wait for perimeter alloy to liquefy completely.',
      cautionMl: 'തനിയെ ഉരുകുന്നതിന് മുമ്പ് ബലം പ്രയോഗിച്ച് വലിക്കരുത്.',
    },
    bga: {
      temp: '335°C - 355°C',
      air: 'Airflow 3 - 4',
      nozzle: '6mm or 8mm Straight',
      alloy: '183°C Reballing Paste',
      nameEn: 'Standard BGA ICs (Audio, Wi-Fi, PMIC)',
      nameMl: 'സാധാരണ BGA ഐ.സികൾ (പവർ, ഓഡിയോ, വൈഫൈ)',
      cautionEn: 'Nudge gently; when IC self-centers on solder balls, lift cleanly.',
      cautionMl: 'ട്വീസർ കൊണ്ട് തട്ടുമ്പോൾ ഐ.സി തിരികെ സെന്ററിലേക്ക് സ്പ്രിംഗ് ചെയ്താൽ ഉയർത്താം.',
    },
    cpu_cut: {
      temp: '220°C - 240°C',
      air: 'Airflow 3',
      nozzle: '4mm Bent 45°',
      alloy: 'N/A (Glue Scraping)',
      nameEn: 'CPU Underfill Glue Cleaning',
      nameMl: 'സി.പിയു ബ്ലാക്ക് ഗ്ലൂ ക്ലീനിംഗ്',
      cautionEn: 'Keep blade angled at 30°; do not gouge outer PCB copper tracks.',
      cautionMl: 'ബ്ലേഡ് 30° ചെരിച്ച് പിടിക്കുക; ബോർഡിലെ ട്രാക്കുകൾ വരഞ്ഞുപൊട്ടരുത്.',
    },
    cpu_lift: {
      temp: '345°C - 365°C',
      air: 'Airflow 4 - 5',
      nozzle: '8mm Straight',
      alloy: '183°C Solder Wire',
      nameEn: 'Underfilled CPU / eMMC Separation',
      nameMl: 'സി.പിയു & മെമ്മറി ചിപ്പ് വേർപെടുത്തൽ',
      cautionEn: 'Slide 0.05mm blade gently beneath corner; never apply vertical prying force.',
      cautionMl: '0.05mm ബ്ലേഡ് ഒരു കോർണറിലൂടെ പതുക്കെ കയറ്റുക; ഒരിക്കലും മുകളിലേക്ക് വലിക്കരുത്.',
    },
  };

  const [toolsSubTab, setToolsSubTab] = useState<'instruments' | 'heat_chart'>('instruments');

  return (
    <div className="space-y-6">
      {/* Top Header Banner with Sub-tab Switcher */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-800 text-cyan-400">
                <Sliders className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {isMl ? 'ടൂൾസ് & താപനില ഗൈഡ്' : 'Tools & Heat Settings Master Guide'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isMl
                    ? 'മൾട്ടിമീറ്റർ, ഡിസി പവർ സപ്ലൈ, യു.എസ്.ബി മീറ്റർ, SMD കൃത്യമായ ഹീറ്റ് & എയർഫ്ലോ ചാർട്ട്'
                    : 'Interactive operation guide, waveforms, current draw sequences, and exact bench heat settings'}
                </p>
              </div>
            </div>
          </div>

          {/* Sub-tab Switcher (Instruments vs Heat Settings Chart) */}
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
            <button
              onClick={() => setToolsSubTab('instruments')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                toolsSubTab === 'instruments'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{isMl ? 'ഉപകരണങ്ങൾ (Instruments)' : 'Bench Instruments'}</span>
            </button>
            <button
              onClick={() => setToolsSubTab('heat_chart')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                toolsSubTab === 'heat_chart'
                  ? 'bg-rose-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{isMl ? 'ഹീറ്റ് & എയർ ചാർട്ട്' : 'Heat & Airflow Chart'}</span>
            </button>
          </div>
        </div>

        {/* Quick Tool Selector Pills (Only shown in instruments mode) */}
        {toolsSubTab === 'instruments' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none pt-2 border-t border-slate-800/80">
            {TOOLS_METERS_DATA.map((tool) => {
              const isSelected = activeToolId === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveToolId(tool.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    isSelected
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {toolIcons[tool.id]}
                  <span>{isMl ? tool.titleMl.split(' ')[0] : tool.titleEn.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* VIEW 2: HEAT & AIRFLOW QUICK CHART */}
      {toolsSubTab === 'heat_chart' && (
        <div className="space-y-6">
          {/* Quick Heat Chart Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-400">
                  <Flame className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {isMl ? 'കൃത്യമായ ഹീറ്റ് & എയർഫ്ലോ ചാർട്ട് (Exact Heat Chart)' : 'Exact Heat & Airflow Quick Reference Chart'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {isMl ? 'മൈക്രോസോൾഡറിംഗ് ജോലികൾക്കുള്ള കൃത്യമായ ഡിജിറ്റൽ സ്റ്റേഷൻ അളവുകൾ' : 'Standard bench settings for Quick 861DW, Atten, Sugon, and standard rework stations'}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2 py-1 rounded bg-rose-950 border border-rose-800 text-rose-300 font-bold self-start sm:self-auto">
                PRE-CALIBRATED BENCH
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 font-mono uppercase text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">Task / Component</th>
                    <th className="px-3 py-2.5">Target Temp (°C)</th>
                    <th className="px-3 py-2.5">Airflow Range</th>
                    <th className="px-3 py-2.5">Recommended Nozzle</th>
                    <th className="px-3 py-2.5">Technique & Malayalam Bench Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  {[
                    {
                      taskEn: 'Digital SMD Microphone (Bottom / Top)',
                      taskMl: 'ഡിജിറ്റൽ SMD മൈക്രോഫോൺ',
                      temp: '260°C - 290°C',
                      air: 'Air 2.0 - 3.0 (Low)',
                      nozzle: '6mm Straight / Heat from Bottom',
                      noteEn: 'Apply heat strictly from underside of PCB or cover sound hole with Kapton tape. Never let liquid flux enter hole.',
                      noteMl: 'മദർബോർഡിന്റെ അടിഭാഗത്ത് നിന്ന് മാത്രം ചൂടാക്കുക; മൈക്കിന്റെ ഹോളിലേക്ക് ഫ്ലക്സോ നേരിട്ടുള്ള കാറ്റോ അടിക്കരുത്.',
                    },
                    {
                      taskEn: 'Charging Port / Pin (Micro-USB / Type-C)',
                      taskMl: 'ചാർജ്ജിംഗ് പിൻ / ടൈപ്പ്-സി സോക്കറ്റ്',
                      temp: '300°C - 340°C',
                      air: 'Air 4.0 - 6.0 (Medium-High)',
                      nozzle: '8mm Straight Nozzle',
                      noteEn: 'Pre-tin anchor legs with 183°C leaded solder wire first to drop factory 217°C melting point. Pull gently once all 4 legs melt.',
                      noteMl: 'ആദ്യം 183°C ലെഡ് സോൾഡർ വെച്ച് ഗ്രൗണ്ട് ലെഗ്ഗുകൾ ടിൻ ചെയ്യുക. 4 ലെഗ്ഗുകളും ഉരുകുമ്പോൾ ട്വീസർ കൊണ്ട് എടുക്കുക.',
                    },
                    {
                      taskEn: 'Plastic FPC Connector (Display, Batt, Camera)',
                      taskMl: 'പ്ലാസ്റ്റിക് FPC കണക്ടറുകൾ',
                      temp: '260°C - 290°C',
                      air: 'Air 2.0 - 3.0 (Low)',
                      nozzle: 'Underside PCB or Shield',
                      noteEn: 'Never blow hot air onto plastic face from top. Heat bottom copper plane or use low-melt 138°C bismuth alloy.',
                      noteMl: 'പ്ലാസ്റ്റിക്കിലേക്ക് മുകളിൽ നിന്ന് ചൂടടിക്കരുത്! ബോർഡിന്റെ അടിഭാഗത്ത് നിന്ന് ചൂടാക്കി മാറ്റുക.',
                    },
                    {
                      taskEn: 'Small SMD Components (0201 / 0402 Caps, Resistors)',
                      taskMl: 'ചെറിയ SMD കപ്പാസിറ്ററുകൾ, റെസിസ്റ്ററുകൾ',
                      temp: '300°C - 330°C',
                      air: 'Air 2.5 - 3.5 (Gentle)',
                      nozzle: '4mm or 6mm Straight',
                      noteEn: 'High airflow will blow away adjacent 0201 decoupling caps. Secure component with fine curved tweezers.',
                      noteMl: 'കാറ്റ് കൂടിയാൽ അടുത്തുള്ള ചെറിയ കപ്പാസിറ്ററുകൾ പറന്നുപോകും. ഫൈൻ ട്വീസർ ഉപയോഗിച്ച് പിടിക്കുക.',
                    },
                    {
                      taskEn: 'BGA ICs (Power PMIC, Audio Codec, Wi-Fi)',
                      taskMl: 'BGA ഐ.സികൾ (PMIC, ഓഡിയോ, വൈഫൈ)',
                      temp: '330°C - 360°C',
                      air: 'Air 3.5 - 5.0 (Even)',
                      nozzle: '8mm Straight Nozzle',
                      noteEn: 'Apply Kingbo/Amtech flux. Maintain continuous circular hand motion 1.5cm above IC. Nudge edge lightly to confirm floating.',
                      noteMl: 'സർക്കുലർ മോഷനിൽ ചൂടാക്കുക. ഐ.സിയുടെ അരികിൽ പതുക്കെ തട്ടുമ്പോൾ തിരികെ വരുന്നുണ്ടെങ്കിൽ (Float) ഇളക്കുക.',
                    },
                    {
                      taskEn: 'CPU & eMMC Black Edge Glue Cutting',
                      taskMl: 'സി.പിയു & മെമ്മറി ബ്ലാക്ക് ഗ്ലൂ കട്ടിംഗ്',
                      temp: '220°C - 250°C',
                      air: 'Air 3.0 - 4.0',
                      nozzle: '4mm Angled or Thin Blade 007',
                      noteEn: 'Low heat softens polyurethane black glue without melting internal solder balls under CPU. Never scratch motherboard copper.',
                      noteMl: '220-250°C ചൂടിൽ ഗ്ലൂ മൃദുവാകും. ബ്ലേഡ് 30° ചെരിച്ച് പിടിക്കുക; മദർബോർഡിലെ പ്രിന്റ് വരയരുത്.',
                    },
                    {
                      taskEn: 'CPU / SoC Double-Decker (CPU + RAM) Separation',
                      taskMl: 'സി.പിയു / റാം ഡബിൾ ഡെക്കർ വേർതിരിക്കൽ (BGA)',
                      temp: '340°C - 370°C',
                      air: 'Air 5.0 - 6.0',
                      nozzle: '8mm or 10mm Large Nozzle',
                      noteEn: 'Pre-heat entire SoC zone uniformly. Insert 0.05mm ultra-thin blade corner gently once molten; never lever upward.',
                      noteMl: 'സി.പിയു പ്രദേശം മുഴുവൻ തുല്യമായി ചൂടാക്കുക. ടിൻ ഉരുകുമ്പോൾ മാത്രം 0.05mm ബ്ലേഡ് കടത്തുക; മുകളിലേക്ക് കുത്തരുത്.',
                    },
                    {
                      taskEn: 'Soldering Iron (SMD Micro-Jumpering 0.01mm)',
                      taskMl: 'സോൾഡറിംഗ് അയൺ (മൈക്രോ ജമ്പർ 0.01mm)',
                      temp: '320°C - 350°C',
                      air: 'Stationary Tip (C210 / T12-I)',
                      nozzle: 'Ultra-fine conical needle',
                      noteEn: 'Ideal for 0.01mm insulated copper jumper wire and pad repair under microscope. Clean tip with brass wool frequently.',
                      noteMl: 'മൈക്രോസ്കോപ്പിൽ ജമ്പർ ഇടാൻ അനുയോജ്യം. ബ്രാസ് വൂൾ ഉപയോഗിച്ച് ടിപ്പ് എപ്പോഴും വൃത്തിയായി സൂക്ഷിക്കുക.',
                    },
                    {
                      taskEn: 'Soldering Iron (Heavy Ground Plane / Shield)',
                      taskMl: 'സോൾഡറിംഗ് അയൺ (ഗ്രൗണ്ട് പ്ലേറ്റ് / ഷീൽഡ്)',
                      temp: '350°C - 380°C',
                      air: 'Stationary Tip (C245 / K-Knife)',
                      nozzle: 'Chisel or Knife (K) tip',
                      noteEn: 'Ground copper planes rapidly sink heat away. Use high-thermal mass chisel tip to avoid dry cold joints.',
                      noteMl: 'ഗ്രൗണ്ട് കോപ്പർ പ്ലേൻ ചൂട് വലിച്ചെടുക്കും. കട്ടിയുള്ള K-ടിപ്പ് ഉപയോഗിച്ച് 360-380°C വെക്കുക.',
                    },
                    {
                      taskEn: 'Screen Separator Hot Bed (Glass / OLED)',
                      taskMl: 'സ്ക്രീൻ സെപ്പറേറ്റർ മെഷീൻ (ഗ്ലാസ് / ഒഎൽഇഡി)',
                      temp: '80°C - 100°C',
                      air: 'Vacuum Suction Bed',
                      nozzle: '0.03mm Molybdenum Wire',
                      noteEn: '80°C for OLED screens; 90°C-95°C for standard LCD glass separation. Do not let temperature sit above 100°C.',
                      noteMl: 'OLED സ്ക്രീനുകളിൽ 80-85°C; സാധാരണ LCD-യിൽ 90-95°C. 0.03mm വയർ വെച്ച് വേർപെടുത്തുക.',
                    },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-850/50 transition">
                      <td className="px-3 py-2.5">
                        <div className="font-bold text-white">{row.taskEn}</div>
                        <div className="text-[11px] text-slate-400">{row.taskMl}</div>
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold text-rose-400 whitespace-nowrap">
                        {row.temp}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-cyan-300 whitespace-nowrap">
                        {row.air}
                      </td>
                      <td className="px-3 py-2.5 text-slate-300 font-mono whitespace-nowrap">
                        {row.nozzle}
                      </td>
                      <td className="px-3 py-2.5 text-slate-200">
                        <div className="text-[11px] font-medium text-emerald-300 mb-0.5">{row.noteEn}</div>
                        <div className="text-[11px] text-slate-400">{row.noteMl}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Solder Alloy Melting Points Reference */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-400 uppercase">LOW-TEMP ALLOY</span>
                <span className="text-xs font-mono font-black text-cyan-300 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800">
                  138°C Melt
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">Sn42 / Bi58 (Bismuth)</h4>
              <p className="text-xs text-slate-300">
                {isMl
                  ? 'പ്ലാസ്റ്റിക് കണക്ടറുകൾ മാറ്റാനും, മിഡിൽ ഫ്രെയിം ലെവൽ ജോലികൾക്കും ഉപയോഗിക്കുന്നു. പെട്ടെന്ന് ഉരുകും.'
                  : 'Used for sensitive plastic connectors, display ribbons, and middle-layer reballing without melting internal chips.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-amber-400 uppercase">STANDARD LEADED</span>
                <span className="text-xs font-mono font-black text-amber-300 px-2 py-0.5 rounded bg-amber-950 border border-amber-800">
                  183°C Melt
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">Sn63 / Pb37 (Mechanic / Relife)</h4>
              <p className="text-xs text-slate-300">
                {isMl
                  ? 'മൊബൈൽ സർവീസിംഗിലെ ബെസ്റ്റ് സോൾഡർ പേസ്റ്റ്. ഐ.സി റീബോളിംഗ്, ജമ്പർ കണക്ഷൻ എന്നിവ തിളക്കമുള്ളതാക്കുന്നു.'
                  : 'The technician benchmark for reballing BGA ICs, jump wires, and charging pin replacement. Smooth and flexible.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-rose-400 uppercase">FACTORY LEAD-FREE</span>
                <span className="text-xs font-mono font-black text-rose-300 px-2 py-0.5 rounded bg-rose-950 border border-rose-800">
                  217°C Melt
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">SAC305 (Sn96.5 / Ag3.0 / Cu0.5)</h4>
              <p className="text-xs text-slate-300">
                {isMl
                  ? 'ഫാക്ടറിയിൽ നിന്ന് വരുന്ന ഫോണുകളിലെ ലെഡ്-ഫ്രീ സോൾഡർ. ഇളക്കാൻ കൂടുതൽ ഹീറ്റ് വേണം (340-360°C).'
                  : 'OEM factory solder applied on all new phones. Requires higher heat or mixing with 183°C to remove safely.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Selected Tool Dashboard (Only shown in instruments mode) */}
      {toolsSubTab === 'instruments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Interactive Simulator / Tool Screen (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* 1. Multimeter Live Probing Simulator */}
          {activeTool.toolType === 'multimeter' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  {isMl ? 'മൾട്ടിമീറ്റർ ലൈവ് സിമുലേറ്റർ' : 'DMM Probing Simulator'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold uppercase">
                  {meterMode.toUpperCase()} MODE
                </span>
              </div>

              {/* Digital Meter Screen */}
              <div className="bg-slate-950 border-2 border-slate-800 rounded-xl p-4 shadow-inner text-center font-mono">
                <div className="text-[10px] text-slate-500 flex justify-between tracking-wider">
                  <span>AUTO RANGE</span>
                  <span>HOLD · TRUE RMS</span>
                </div>
                <div className="text-4xl sm:text-5xl font-black text-cyan-400 tracking-wider py-4">
                  {meterMode === 'diode' && '0.452 V'}
                  {meterMode === 'voltage' && '3.840 V'}
                  {meterMode === 'continuity' && '0.002 Ω'}
                  {meterMode === 'resistance' && '2.21 kΩ'}
                  {meterMode === 'capacitance' && '10.2 µF'}
                </div>
                <div className="text-xs font-sans text-slate-400 flex items-center justify-center gap-2 pt-2 border-t border-slate-900">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
                  <span>
                    {meterMode === 'diode' ? (isMl ? 'റെഡ് പ്രോബ് ഗ്രൗണ്ടിൽ (GND)' : 'Red Probe on GND') : (isMl ? 'റെഡ് പ്രോബ് പോസിറ്റീവിൽ' : 'Red Probe on Positive')}
                  </span>
                  <span>·</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" />
                  <span>
                    {meterMode === 'diode' ? (isMl ? 'ബ്ലാക്ക് പ്രോബ് പിന്നിൽ' : 'Black Probe on Pin') : (isMl ? 'ബ്ലാക്ക് പ്രോബ് ഗ്രൗണ്ടിൽ' : 'Black Probe on GND')}
                  </span>
                </div>
              </div>

              {/* Dial Mode Buttons */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'diode', label: isMl ? 'ഡയോഡ് (GR)' : 'Diode (GR)' },
                  { id: 'voltage', label: isMl ? 'DC വോൾട്ട്' : 'DC Volts (V)' },
                  { id: 'continuity', label: isMl ? 'ബസ്സർ' : 'Buzzer (Cont)' },
                  { id: 'resistance', label: isMl ? 'റെസിസ്റ്റൻസ്' : 'Ohms (Ω)' },
                  { id: 'capacitance', label: isMl ? 'കപ്പാസിറ്റർ' : 'Cap (µF)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMeterMode(m.id as any)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition ${
                      meterMode === m.id
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {/* Probing Rule Card */}
              <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-800/60 text-xs text-cyan-200 leading-relaxed">
                <strong className="text-white block mb-1">
                  {isMl ? 'ഡയോഡ് മോഡ് ബെഞ്ച് റൂൾ:' : 'Diode Mode Golden Rule:'}
                </strong>
                {isMl
                  ? 'റെഡ് പ്രോബ് മദർബോർഡ് ഷീൽഡിലോ ഗ്രൗണ്ടിലോ (GND) വെക്കുക. ബ്ലാക്ക് പ്രോബ് ടെസ്റ്റ് പോയിന്റിലോ പിന്നിലോ വെക്കുക. ചിപ്പിലെ സിലിക്കൺ ഡ്രോപ്പ് മീറ്ററിൽ കാണാം.'
                  : 'Red probe goes to Ground (GND). Black probe goes to the line test point. This measures reverse-bias PN junction diode drop inside the IC silicon.'}
              </div>
            </div>
          )}

          {/* 2. DC Power Supply Interactive Boot Sequence */}
          {activeTool.toolType === 'power_supply' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  {isMl ? 'ഡിസി പവർ സപ്ലൈ സ്ക്രീൻ' : 'DC Regulated Power Supply'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300 font-bold uppercase">
                  4-DIGIT METER
                </span>
              </div>

              {/* LED 7-Segment Screen Display */}
              <div className="bg-slate-950 border-2 border-slate-800 rounded-xl p-4 shadow-inner font-mono">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-900/90 rounded-lg p-3 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block uppercase">OUTPUT VOLTAGE</span>
                    <span className="text-3xl font-black text-rose-500 tracking-wider">
                      {dcPresets[dcState].voltage}
                    </span>
                  </div>
                  <div className="bg-slate-900/90 rounded-lg p-3 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block uppercase">CURRENT DRAW</span>
                    <span
                      className={`text-3xl font-black tracking-wider ${
                        dcPresets[dcState].badge === 'short'
                          ? 'text-red-400 animate-pulse'
                          : dcPresets[dcState].badge === 'normal'
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {dcPresets[dcState].current}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    {isMl ? dcPresets[dcState].statusMl : dcPresets[dcState].statusEn}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      dcPresets[dcState].badge === 'short'
                        ? 'bg-red-950 text-red-300 border border-red-800'
                        : dcPresets[dcState].badge === 'normal'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {dcPresets[dcState].badge}
                  </span>
                </div>
              </div>

              {/* Clickable Boot Scenarios */}
              <div className="space-y-1.5">
                <span className="text-xs text-slate-400 block font-semibold">
                  {isMl ? 'ബൂട്ട് ആംപിയർ നില തിരഞ്ഞെടുക്കുക:' : 'Select Boot Condition to Diagnose:'}
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setDcState('dead')}
                    className={`p-2 rounded-lg text-left transition ${
                      dcState === 'dead'
                        ? 'bg-amber-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    0.000A {isMl ? 'യാതൊരു അനക്കവുമില്ല' : 'Dead No Draw'}
                  </button>
                  <button
                    onClick={() => setDcState('short')}
                    className={`p-2 rounded-lg text-left transition ${
                      dcState === 'short'
                        ? 'bg-red-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Full Short {isMl ? 'ഫുൾ ഷോർട്ട്' : 'Direct Short'}
                  </button>
                  <button
                    onClick={() => setDcState('pmic_stuck')}
                    className={`p-2 rounded-lg text-left transition ${
                      dcState === 'pmic_stuck'
                        ? 'bg-amber-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    0.035A {isMl ? 'PMIC തകരാർ' : 'PMIC Low Stuck'}
                  </button>
                  <button
                    onClick={() => setDcState('cpu_stuck')}
                    className={`p-2 rounded-lg text-left transition ${
                      dcState === 'cpu_stuck'
                        ? 'bg-purple-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    0.145A {isMl ? 'CPU / മെമ്മറി' : 'CPU / eMMC Stuck'}
                  </button>
                  <button
                    onClick={() => setDcState('normal')}
                    className={`p-2 rounded-lg text-left col-span-2 transition ${
                      dcState === 'normal'
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Normal Boot (0.15A → 0.45A → 0.84A) {isMl ? 'സാധാരണ ബൂട്ട്' : 'Normal Wave'}
                  </button>
                </div>
              </div>

              {/* Diagnosis box */}
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                <p className="leading-relaxed">
                  {isMl ? dcPresets[dcState].descMl : dcPresets[dcState].descEn}
                </p>
              </div>
            </div>
          )}

          {/* 3. USB Tester Interactive Readings */}
          {activeTool.toolType === 'usb_meter' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-emerald-400" />
                  {isMl ? 'യു.എസ്.ബി പവർ മീറ്റർ ലൈവ്' : 'USB Power Meter Readout'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 font-bold uppercase">
                  TYPE-C / USB-A
                </span>
              </div>

              {/* OLED Meter Screen Graphic */}
              <div className="bg-black border-2 border-emerald-900/60 rounded-xl p-4 font-mono shadow-inner">
                <div className="flex justify-between items-center text-xs text-emerald-500/80 mb-2 border-b border-emerald-950 pb-1">
                  <span>PROTOCOL:</span>
                  <span className="text-emerald-300 font-bold">{usbPresets[usbState].proto}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center py-2">
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase">VBUS</span>
                    <span className="text-xl font-black text-cyan-400">{usbPresets[usbState].volts}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase">AMPS</span>
                    <span className="text-xl font-black text-emerald-400">{usbPresets[usbState].amps}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase">POWER</span>
                    <span className="text-xl font-black text-amber-400">{usbPresets[usbState].watts}</span>
                  </div>
                </div>
              </div>

              {/* Scenario buttons */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'dead', label: isMl ? '0.000A (ഡെഡ്)' : '0.000A (Dead Port)' },
                  { id: 'fake', label: isMl ? 'ഫേക്ക് ചാർജ്ജ്' : 'Fake Charge (0.05A)' },
                  { id: 'normal_5v', label: isMl ? '5V 1A സ്ലോ' : '5V Normal (1.0A)' },
                  { id: 'qc_9v', label: isMl ? '9V QC ഫാസ്റ്റ്' : '9V QC 3.0 Fast' },
                  { id: 'pd_12v', label: isMl ? '12V PD ടർബോ' : '12V PD Turbo 30W' },
                ].map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setUsbState(u.id as any)}
                    className={`p-2 rounded-lg text-left transition ${
                      usbState === u.id
                        ? 'bg-emerald-600 text-white font-bold shadow'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-200">
                <p>{isMl ? usbPresets[usbState].diagMl : usbPresets[usbState].diagEn}</p>
              </div>
            </div>
          )}

          {/* 4. SMD Hot Air & Soldering Station Planner */}
          {activeTool.toolType === 'smd_station' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-rose-400" />
                  {isMl ? 'താപനില & നോസിൽ പ്ലാനർ' : 'SMD Thermal & Nozzle Planner'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-300 font-bold uppercase">
                  PRECISION BENCH
                </span>
              </div>

              {/* Station Dial Card */}
              <div className="bg-slate-950 border-2 border-slate-800 rounded-xl p-4 shadow-inner text-center font-mono">
                <span className="text-xs text-slate-400 block uppercase font-sans font-semibold">
                  {isMl ? smdPresets[smdTarget].nameMl : smdPresets[smdTarget].nameEn}
                </span>
                <div className="text-4xl font-black text-rose-400 py-3 tracking-wider">
                  {smdPresets[smdTarget].temp}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-left pt-2 border-t border-slate-900 font-sans">
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase">{isMl ? 'എയർഫ്ലോ' : 'Airflow'}</span>
                    <span className="text-slate-200 font-semibold">{smdPresets[smdTarget].air}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase">{isMl ? 'നോസിൽ' : 'Nozzle'}</span>
                    <span className="text-slate-200 font-semibold">{smdPresets[smdTarget].nozzle}</span>
                  </div>
                </div>
              </div>

              {/* Target chips */}
              <div className="space-y-1.5">
                <span className="text-xs text-slate-400 block font-semibold">
                  {isMl ? 'വർക്ക് ടാസ്ക് തിരഞ്ഞെടുക്കുക:' : 'Select Repair Task:'}
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {[
                    { id: 'glue', label: isMl ? 'ഡിസ്‌പ്ലേ ഗ്ലൂ' : 'Screen Glue' },
                    { id: 'fpc', label: isMl ? 'പ്ലാസ്റ്റിക് കണക്ടർ' : 'Plastic FPC' },
                    { id: 'mic', label: isMl ? 'ഡിജിറ്റൽ മൈക്ക്' : 'SMD Mic' },
                    { id: 'smd', label: isMl ? 'ചെറിയ SMD' : '0201/0402 SMD' },
                    { id: 'shield', label: isMl ? 'മെറ്റൽ ഷീൽഡ്' : 'Metal Shield' },
                    { id: 'bga', label: isMl ? 'BGA ഐ.സികൾ' : 'BGA ICs' },
                    { id: 'cpu_cut', label: isMl ? 'ഗ്ലൂ കട്ടിംഗ്' : 'CPU Glue Cut' },
                    { id: 'cpu_lift', label: isMl ? 'സി.പിയു ലിഫ്റ്റ്' : 'CPU IC Lift' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSmdTarget(item.id as any)}
                      className={`p-2 rounded-lg text-left transition ${
                        smdTarget === item.id
                          ? 'bg-rose-600 text-white font-bold'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-800/60 text-xs text-rose-200">
                <p>
                  <strong>{isMl ? 'ശ്രദ്ധിക്കുക: ' : 'Caution: '}</strong>
                  {isMl ? smdPresets[smdTarget].cautionMl : smdPresets[smdTarget].cautionEn}
                </p>
              </div>
            </div>
          )}

          {/* 5. Oscilloscope Waveform Graphic */}
          {activeTool.toolType === 'oscilloscope' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-purple-400" />
                {isMl ? 'ഓസിലോസ്കോപ്പ് തരംഗങ്ങൾ' : 'Waveform Reference View'}
              </h3>

              {/* SVG Oscilloscope Screen */}
              <div className="bg-slate-950 border-2 border-slate-800 rounded-xl p-3 shadow-inner">
                <div className="text-[10px] text-slate-500 flex justify-between font-mono mb-1">
                  <span>CH1: 1.00V / DIV</span>
                  <span>TIME: 5.00µs / DIV</span>
                </div>
                <svg viewBox="0 0 300 120" className="w-full h-32 bg-slate-950 rounded border border-purple-900/40">
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="300" y2="30" stroke="#334155" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="0" y1="60" x2="300" y2="60" stroke="#334155" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="0" y1="90" x2="300" y2="90" stroke="#334155" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="75" y1="0" x2="75" y2="120" stroke="#334155" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="150" y1="0" x2="150" y2="120" stroke="#334155" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="225" y1="0" x2="225" y2="120" stroke="#334155" strokeWidth="0.5" strokeDasharray="2,2" />

                  {/* SCL Clock Square Wave */}
                  <path
                    d="M 10 40 L 40 40 L 40 80 L 70 80 L 70 40 L 100 40 L 100 80 L 130 80 L 130 40 L 160 40 L 160 80 L 190 80 L 190 40 L 220 40 L 220 80 L 250 80 L 250 40 L 280 40"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="2.5"
                  />
                  {/* SDA Data toggling */}
                  <path
                    d="M 10 95 L 60 95 L 60 110 L 140 110 L 140 95 L 200 95 L 200 110 L 280 110"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="2"
                  />
                </svg>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-2">
                  <span className="text-purple-400">■ SCL Clock (400kHz)</span>
                  <span className="text-cyan-400">■ SDA Data Stream</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-purple-950/40 border border-purple-800/60 text-xs text-purple-200">
                <p>
                  {isMl
                    ? 'I2C ബസുകളിൽ SDA ലൈൻ എപ്പോഴും 0V ആയി ലോക്കായി കിടക്കുകയാണെങ്കിൽ ആ ലൈനിലുള്ള ഏതെങ്കിലും ഒരു ഐ.സി കേടാണ്. ഓസിലോസ്കോപ്പിൽ സിഗ്നൽ പൾസുകൾ നേരിട്ട് കാണാം.'
                    : 'If the SDA data line stays permanently clamped low at 0V, a connected IC has crashed or internally shorted. The oscilloscope proves live chip handshake.'}
                </p>
              </div>
            </div>
          )}

          {/* 6. Thermal Camera / Rosin Smoke Hotspot Diagram */}
          {activeTool.toolType === 'thermal_rosin' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-400" />
                {isMl ? 'റോസിൻ പുക & തെർമൽ ഹോട്ട്‌സ്പോട്ട്' : 'Rosin Vapor vs Thermal View'}
              </h3>

              <div className="bg-slate-950 border-2 border-slate-800 rounded-xl p-4 text-center font-mono space-y-3">
                <div className="relative rounded-lg overflow-hidden border border-slate-800 p-4 bg-slate-900/60 flex items-center justify-around">
                  {/* Normal Frosted Cap */}
                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto rounded border-2 border-slate-400 bg-slate-200/80 shadow flex items-center justify-center">
                      <span className="text-[9px] text-slate-800 font-bold">C101</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      {isMl ? 'വെളുത്ത പുക (OK)' : 'Frosted (OK)'}
                    </span>
                  </div>

                  {/* Hotspot Cap melting */}
                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto rounded border-2 border-red-500 bg-amber-500/90 shadow-lg shadow-red-500/30 flex items-center justify-center animate-pulse">
                      <span className="text-[9px] text-white font-bold">C102</span>
                    </div>
                    <span className="text-[10px] text-red-400 font-bold mt-1 block">
                      {isMl ? 'ഉരുകി സുതാര്യമായി (SHORT)' : 'Melts First (SHORT)'}
                    </span>
                  </div>

                  {/* Normal IC */}
                  <div className="text-center">
                    <div className="w-14 h-10 mx-auto rounded border-2 border-slate-500 bg-slate-300/80 shadow flex items-center justify-center">
                      <span className="text-[9px] text-slate-800 font-bold">PMIC</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      {isMl ? 'വെളുത്ത പുക' : 'Frosted'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 font-sans text-left leading-relaxed">
                  {isMl
                    ? 'വോൾട്ടേജ് നൽകിയ ഉടൻ ആദ്യം പുക ഉരുകി സുതാര്യമാകുന്ന കപ്പാസിറ്ററാണ് ഷോർട്ട്. ചുറ്റുമുള്ളവ വെളുത്തുതന്നെ നിൽക്കും.'
                    : 'The exact shorted capacitor liquefies its frosty white coating in under 0.2s, exposing the bare brown ceramic die while neighbors remain cold.'}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-800/60 text-xs text-indigo-200">
                <strong className="text-white block mb-0.5">{isMl ? 'വോൾട്ടേജ് ഇൻജക്ഷൻ റൂൾ:' : 'Safe Voltage Injection Rule:'}</strong>
                {isMl
                  ? 'പ്രൈമറി ലൈനിൽ (VBAT/VPH) 1.2V-ൽ തുടങ്ങുക. ഒരിക്കലും സെക്കൻഡറി ലൈനുകളിൽ 1.0V-ൽ കൂടുതൽ നൽകരുത്.'
                  : 'Start at ~1.2V with a 2A limit on VBAT/VPH. NEVER exceed 1.0V on secondary CPU/logic rails.'}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Detailed Modes, Specs & Bench Guidelines (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Tool Card Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-400 font-bold uppercase tracking-wider">
                  {isMl ? activeTool.tagMl : activeTool.tagEn}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  {isMl ? activeTool.titleMl : activeTool.titleEn}
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {isMl ? activeTool.summaryMl : activeTool.summaryEn}
            </p>

            {/* Key Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {activeTool.keySpecs.map((spec, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-medium text-slate-400 block truncate">
                    {isMl ? spec.labelMl : spec.labelEn}
                  </span>
                  <span className="text-xs font-bold text-slate-200 block truncate mt-0.5">
                    {isMl ? spec.valueMl : spec.valueEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Bench Modes & Testing Sequences */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{isMl ? 'പ്രധാന പരിശോധനാ രീതികളും റേഞ്ചുകളും' : 'Key Operating Modes & Measurement Guidelines'}</span>
            </h4>

            <div className="space-y-2.5">
              {activeTool.modesOrSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-2 hover:border-slate-700 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] text-cyan-300 font-mono">
                        {idx + 1}
                      </span>
                      {isMl ? step.nameMl : step.nameEn}
                    </span>

                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300 self-start sm:self-auto">
                      {step.rangeOrValue}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pl-6">
                    {isMl ? step.techniqueMl : step.techniqueEn}
                  </p>

                  <div className="pl-6 pt-1">
                    <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-[11px] text-emerald-400 font-mono flex items-start gap-1.5">
                      <span className="font-bold text-slate-400 font-sans uppercase text-[10px]">{isMl ? 'ടിപ്പ്:' : 'Bench Tip:'}</span>
                      <span>{isMl ? step.benchTipMl : step.benchTipEn}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Warning Card */}
          {activeTool.warningEn && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-800/80 text-xs text-red-200 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block mb-0.5">
                  {isMl ? 'ബെഞ്ച് സുരക്ഷാ മുന്നറിയിപ്പ്' : 'Bench Protection Protocol'}
                </strong>
                <p className="leading-relaxed">
                  {isMl ? activeTool.warningMl : activeTool.warningEn}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  );
};
