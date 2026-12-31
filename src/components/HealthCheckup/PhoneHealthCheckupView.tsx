import React, { useState, useEffect, useRef } from 'react';
import { Language, HardwareTestTile } from '../../types';
import { translations } from '../../i18n/translations';
import {
  Activity,
  Smartphone,
  Cpu,
  Battery,
  BatteryCharging,
  Maximize2,
  Volume2,
  Vibrate,
  Camera,
  Wifi,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
  Share2,
  Tv,
  Fingerprint,
  Info,
  X,
  VolumeX,
} from 'lucide-react';

interface PhoneHealthCheckupViewProps {
  lang: Language;
}

interface DeviceStats {
  screenRes: string;
  dpr: number;
  cores: number;
  memoryGb?: number;
  batteryLevel?: number;
  isCharging?: boolean;
  touchPoints: number;
  online: boolean;
  userAgent: string;
}

export const PhoneHealthCheckupView: React.FC<PhoneHealthCheckupViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  // Device Stats
  const [deviceStats, setDeviceStats] = useState<DeviceStats>({
    screenRes: `${window.screen.width} × ${window.screen.height}`,
    dpr: window.devicePixelRatio || 1,
    cores: navigator.hardwareConcurrency || 8,
    memoryGb: (navigator as any).deviceMemory || 6,
    touchPoints: navigator.maxTouchPoints || 5,
    online: navigator.onLine,
    userAgent: navigator.userAgent,
  });

  // Battery detection
  useEffect(() => {
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        setDeviceStats((prev) => ({
          ...prev,
          batteryLevel: Math.round(battery.level * 100),
          isCharging: battery.charging,
        }));

        battery.addEventListener('levelchange', () => {
          setDeviceStats((prev) => ({ ...prev, batteryLevel: Math.round(battery.level * 100) }));
        });
        battery.addEventListener('chargingchange', () => {
          setDeviceStats((prev) => ({ ...prev, isCharging: battery.charging }));
        });
      });
    }
  }, []);

  // Hardware Test Checklist State
  const [tests, setTests] = useState<HardwareTestTile[]>([
    { id: 'touch', nameEn: 'Touch Screen Multi-Touch Grid', nameMl: 'ടച്ച് സ്ക്രീൻ ഗ്രിഡ് ടെസ്റ്റ്', iconName: 'Fingerprint', status: 'pending', scoreImpact: 20 },
    { id: 'screen', nameEn: 'Display & Dead Pixel Cycle', nameMl: 'ഡിസ്പ്ലേ കളർ & ഡെഡ് പിക്സൽ', iconName: 'Tv', status: 'pending', scoreImpact: 20 },
    { id: 'audio', nameEn: 'Loudspeaker & Audio Beep Tone', nameMl: 'സ്പീക്കർ സൗണ്ട് ടോൺ ടെസ്റ്റ്', iconName: 'Volume2', status: 'pending', scoreImpact: 15 },
    { id: 'vibe', nameEn: 'Haptic Vibration Motor', nameMl: 'വൈബ്രേഷൻ മോട്ടോർ ടെസ്റ്റ്', iconName: 'Vibrate', status: 'pending', scoreImpact: 10 },
    { id: 'battery', nameEn: 'Battery & Charging Logic', nameMl: 'ബാറ്ററി & ചാർജ്ജിംഗ് സർക്യൂട്ട്', iconName: 'BatteryCharging', status: 'pending', scoreImpact: 15 },
    { id: 'camera', nameEn: 'Front & Rear Camera Focus', nameMl: 'ക്യാമറ ലെൻസ് & ഫോക്കസ്', iconName: 'Camera', status: 'pending', scoreImpact: 10 },
    { id: 'wifi', nameEn: 'Wi-Fi & Bluetooth Antenna', nameMl: 'വൈഫൈ / ബ്ലൂടൂത്ത് കണക്റ്റിവിറ്റി', iconName: 'Wifi', status: 'pending', scoreImpact: 10 },
  ]);

  // Modals for interactive testing
  const [showTouchModal, setShowTouchModal] = useState(false);
  const [touchGrid, setTouchGrid] = useState<boolean[]>(new Array(48).fill(false)); // 6x8 grid

  const [showPixelModal, setShowPixelModal] = useState(false);
  const [pixelColorIndex, setPixelColorIndex] = useState(0);
  const pixelColors = ['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#000000'];

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [copiedReport, setCopiedReport] = useState(false);

  // Update test status
  const updateTestStatus = (id: string, status: HardwareTestTile['status']) => {
    setTests((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  // Calculate Health Score
  const totalScore = tests.reduce((sum, item) => {
    if (item.status === 'passed') return sum + item.scoreImpact;
    if (item.status === 'skipped') return sum + Math.round(item.scoreImpact * 0.7);
    return sum;
  }, 0);

  const getHealthGrade = (score: number) => {
    if (score >= 90) return { labelEn: 'Excellent (Grade A)', labelMl: 'മികച്ചത് (ഗ്രേഡ് A)', color: 'text-emerald-400', border: 'border-emerald-500' };
    if (score >= 70) return { labelEn: 'Good (Minor Issues)', labelMl: 'നല്ലത് (ചെറിയ തകരാറുകൾ)', color: 'text-cyan-400', border: 'border-cyan-500' };
    if (score >= 50) return { labelEn: 'Fair (Service Recommended)', labelMl: 'ശ്രദ്ധിക്കുക (സർവീസ് ആവശ്യമാണ്)', color: 'text-amber-400', border: 'border-amber-500' };
    return { labelEn: 'Critical / Needs Repair', labelMl: 'തകരാറുണ്ട് / റിപ്പയർ വേണം', color: 'text-rose-400', border: 'border-rose-500' };
  };

  const grade = getHealthGrade(totalScore);

  // 1. Play Tone via Web Audio
  const handleTestAudio = () => {
    try {
      if (isPlayingAudio) {
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
          audioCtxRef.current = null;
        }
        setIsPlayingAudio(false);
        return;
      }

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime); // Concert A (440Hz)
      osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 1); // sweep to 1kHz

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      setIsPlayingAudio(true);

      osc.onended = () => {
        setIsPlayingAudio(false);
      };

      setTimeout(() => {
        if (ctx.state !== 'closed') {
          ctx.close();
          setIsPlayingAudio(false);
        }
      }, 2600);
    } catch (e) {
      console.warn('Web Audio error:', e);
    }
  };

  // 2. Vibration test
  const handleTestVibrate = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 400]);
      updateTestStatus('vibe', 'passed');
    } else {
      updateTestStatus('vibe', 'skipped');
    }
  };

  // 3. Touch grid block touch
  const handleTouchBlock = (index: number) => {
    if (!touchGrid[index]) {
      const next = [...touchGrid];
      next[index] = true;
      setTouchGrid(next);

      // If all passed
      if (next.every(Boolean)) {
        updateTestStatus('touch', 'passed');
        setTimeout(() => setShowTouchModal(false), 500);
      }
    }
  };

  // 4. Copy WhatsApp Health Report
  const handleCopyReport = () => {
    const passedCount = tests.filter((t) => t.status === 'passed').length;
    const failedCount = tests.filter((t) => t.status === 'failed').length;

    const text = isMl
      ? `📋 *FixBench ഫോൺ ഹെൽത്ത് ചെക്കപ്പ് റിപ്പോർട്ട്*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📱 സ്ക്രീൻ റെസല്യൂഷൻ: ${deviceStats.screenRes} (DPR ${deviceStats.dpr})\n` +
        `⚡ സിപിയു / റാം: ${deviceStats.cores} Cores | ${deviceStats.memoryGb || 'N/A'} GB RAM\n` +
        `🔋 ബാറ്ററി ലെവൽ: ${deviceStats.batteryLevel ? `${deviceStats.batteryLevel}%` : 'N/A'}${deviceStats.isCharging ? ' (ചാർജ്ജിംഗ് ആക്ടീവ്)' : ''}\n` +
        `👆 ടച്ച് പോയിന്റുകൾ: ${deviceStats.touchPoints} Points Detected\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🎯 *ഹെൽത്ത് സ്കോർ:* ${totalScore} / 100 (${grade.labelMl})\n` +
        `✅ പാസ്സായ ടെസ്റ്റുകൾ: ${passedCount}\n` +
        `❌ തകരാറുള്ളവ: ${failedCount}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🛠️ *ടെസ്റ്റ് വിവരങ്ങൾ:*\n` +
        tests
          .map(
            (t) =>
              `${t.status === 'passed' ? '✅' : t.status === 'failed' ? '❌' : '⚠️'} ${t.nameMl}: ${
                t.status === 'passed' ? 'ശരിയായി പ്രവർത്തിക്കുന്നു' : t.status === 'failed' ? 'തകരാറുണ്ട്' : 'പരിശോധിച്ചിട്ടില്ല'
              }`
          )
          .join('\n') +
        `\n\n_പരിശോധിച്ചത്: FixBench Mobile Care_`
      : `📋 *FixBench Mobile Diagnostic Health Report*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📱 Screen Resolution: ${deviceStats.screenRes} (DPR ${deviceStats.dpr})\n` +
        `⚡ Processor / Memory: ${deviceStats.cores} Cores | ${deviceStats.memoryGb || 'N/A'} GB Memory\n` +
        `🔋 Battery Level: ${deviceStats.batteryLevel ? `${deviceStats.batteryLevel}%` : 'N/A'}${deviceStats.isCharging ? ' (Charging Active)' : ''}\n` +
        `👆 Multi-Touch: ${deviceStats.touchPoints} Points Detected\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🎯 *Overall Health Score:* ${totalScore} / 100 (${grade.labelEn})\n` +
        `✅ Passed Checks: ${passedCount}\n` +
        `❌ Issues Found: ${failedCount}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🛠️ *Component Diagnostic:*\n` +
        tests
          .map(
            (t) =>
              `${t.status === 'passed' ? '✅' : t.status === 'failed' ? '❌' : '⚠️'} ${t.nameEn}: ${
                t.status === 'passed' ? 'PASSED (Healthy)' : t.status === 'failed' ? 'FAILED' : 'Pending'
              }`
          )
          .join('\n') +
        `\n\n_Certified by FixBench Diagnostic Suite_`;

    navigator.clipboard.writeText(text);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {isMl ? 'ഫോൺ ഹെൽത്ത് ചെക്കപ്പ് & ഡയഗ്നോസ്റ്റിക്സ്' : 'Phone Health Checkup Dashboard'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 font-bold uppercase">
                  FREE TOOL
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'കസ്റ്റമർ ഫോൺ കൗണ്ടറിൽ വെച്ച് 1-ടാപ്പിൽ സ്ക്രീൻ, ടച്ച്, സൗണ്ട്, വൈബ്രേഷൻ എന്നിവ ചെക്ക് ചെയ്യുക'
                  : 'Customer counter diagnostic checkup: Instant touch grid, dead pixel cycle, audio tone & WhatsApp health report'}
              </p>
            </div>
          </div>

          {/* 1-Tap WhatsApp Report Button */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={handleCopyReport}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow transition ${
                copiedReport
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white'
              }`}
            >
              {copiedReport ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedReport ? (isMl ? 'റിപ്പോർട്ട് കോപ്പി ചെയ്തു!' : 'Report Copied!') : (isMl ? 'WhatsApp റിപ്പോർട്ട് കോപ്പി' : 'Copy WhatsApp Report')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Device Info & Score Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Device Specs Card (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                <span>{isMl ? 'ഡിറ്റക്റ്റ് ചെയ്ത സ്പെസിഫിക്കേഷൻ' : 'Device Hardware Specs'}</span>
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                LIVE BROWSER
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-850">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Tv className="w-3.5 h-3.5 text-cyan-400" /> Resolution:
                </span>
                <span className="font-mono font-bold text-white">{deviceStats.screenRes}</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-850">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Fingerprint className="w-3.5 h-3.5 text-purple-400" /> Multi-Touch:
                </span>
                <span className="font-mono font-bold text-white">{deviceStats.touchPoints} Points</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-850">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-amber-400" /> CPU & Memory:
                </span>
                <span className="font-mono font-bold text-white">
                  {deviceStats.cores} Cores | {deviceStats.memoryGb || 'N/A'} GB
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-850">
                <span className="text-slate-400 flex items-center gap-1.5">
                  {deviceStats.isCharging ? (
                    <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Battery className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  Battery Status:
                </span>
                <span className="font-mono font-bold text-emerald-400">
                  {deviceStats.batteryLevel ? `${deviceStats.batteryLevel}%` : 'N/A'}
                  {deviceStats.isCharging ? ' (Charging)' : ''}
                </span>
              </div>
            </div>

            {/* Overall Score Dial */}
            <div className={`p-4 rounded-xl bg-slate-950 border-2 ${grade.border} text-center space-y-1`}>
              <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                {isMl ? 'മൊത്തത്തിലുള്ള ഫോൺ സ്കോർ' : 'Overall Health Score'}
              </span>
              <div className={`text-4xl font-black font-mono tracking-tight ${grade.color}`}>
                {totalScore} <span className="text-base text-slate-500 font-normal">/ 100</span>
              </div>
              <span className={`text-xs font-bold block ${grade.color}`}>
                {isMl ? grade.labelMl : grade.labelEn}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Hardware Testing Tiles (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isMl ? 'ഹാർഡ്‌വെയർ ടെസ്റ്റിംഗ് ടൈലുകൾ (1-ടാപ്പ്)' : 'Interactive Hardware Diagnostic Tiles'}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {isMl ? 'ഓരോ ഫീച്ചറും നേരിട്ട് ടെസ്റ്റ് ചെയ്ത് റിസൾട്ട് അടയാളപ്പെടുത്തുക' : 'Perform interactive live tests or toggle verification checklist'}
                </p>
              </div>

              <button
                onClick={() => setTests((prev) => prev.map((t) => ({ ...t, status: 'pending' })))}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Test Tiles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Tile 1: Touch Screen Grid */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Fingerprint className="w-4 h-4 text-purple-400" />
                      <span>{isMl ? 'ടച്ച് സ്ക്രീൻ ഗ്രിഡ്' : 'Touch Digitizer Grid'}</span>
                    </span>
                    <span className="text-[10px] font-mono text-purple-300 font-bold">+20 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isMl ? 'സ്ക്രീനിലെ ഏതെങ്കിലും വരികളിൽ ടച്ച് വീഴാതെ പോകുന്നുണ്ടോ എന്ന് നോക്കുക' : 'Check for dead touch zones across digitizer rows'}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  <button
                    onClick={() => {
                      setTouchGrid(new Array(48).fill(false));
                      setShowTouchModal(true);
                    }}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow transition"
                  >
                    {isMl ? 'ഗ്രിഡ് ടെസ്റ്റ് തുടങ്ങുക' : 'Start Touch Test'}
                  </button>
                  <button
                    onClick={() => updateTestStatus('touch', 'passed')}
                    className={`p-1.5 rounded-lg border transition ${
                      tests.find((t) => t.id === 'touch')?.status === 'passed'
                        ? 'bg-emerald-950 border-emerald-600 text-emerald-400'
                        : 'border-slate-800 text-slate-500 hover:text-white'
                    }`}
                    title="Mark Passed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tile 2: Dead Pixel Color Cycle */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Tv className="w-4 h-4 text-cyan-400" />
                      <span>{isMl ? 'ഡിസ്പ്ലേ കളർ & ഡെഡ് പിക്സൽ' : 'Dead Pixel Color Cycle'}</span>
                    </span>
                    <span className="text-[10px] font-mono text-cyan-300 font-bold">+20 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isMl ? 'റെഡ്, ഗ്രീൻ, ബ്ലൂ, വൈറ്റ്, ബ്ലാക്ക് നിറങ്ങളിൽ സ്ക്രീൻ മാറ്റി ഡെഡ് പിക്സൽ കണ്ടെത്തുക' : 'Full-screen Red/Green/Blue/White/Black cycle'}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  <button
                    onClick={() => {
                      setPixelColorIndex(0);
                      setShowPixelModal(true);
                    }}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
                  >
                    {isMl ? 'കളർ ഫ്ലിപ്പ് തുടങ്ങുക' : 'Start Color Cycle'}
                  </button>
                  <button
                    onClick={() => updateTestStatus('screen', 'passed')}
                    className={`p-1.5 rounded-lg border transition ${
                      tests.find((t) => t.id === 'screen')?.status === 'passed'
                        ? 'bg-emerald-950 border-emerald-600 text-emerald-400'
                        : 'border-slate-800 text-slate-500 hover:text-white'
                    }`}
                    title="Mark Passed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tile 3: Loudspeaker Audio Beep Tone */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                      <span>{isMl ? 'സ്പീക്കർ സൗണ്ട് ടോൺ' : 'Speaker Beep Tone'}</span>
                    </span>
                    <span className="text-[10px] font-mono text-emerald-300 font-bold">+15 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isMl ? '440Hz / 1kHz ടോൺ ജനറേറ്റ് ചെയ്ത് സ്പീക്കർ കേൾവി പരിശോധിക്കുക' : 'Generate 440Hz/1kHz tone through Web Audio API'}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  <button
                    onClick={handleTestAudio}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-white text-xs font-semibold shadow transition ${
                      isPlayingAudio ? 'bg-rose-600 animate-pulse' : 'bg-emerald-600 hover:bg-emerald-500'
                    }`}
                  >
                    {isPlayingAudio ? (isMl ? 'ടോൺ നിൽക്കുന്നു...' : 'Playing Tone...') : (isMl ? 'ടോൺ പ്ലേ ചെയ്യുക' : 'Play Beep Tone')}
                  </button>
                  <button
                    onClick={() => updateTestStatus('audio', 'passed')}
                    className={`p-1.5 rounded-lg border transition ${
                      tests.find((t) => t.id === 'audio')?.status === 'passed'
                        ? 'bg-emerald-950 border-emerald-600 text-emerald-400'
                        : 'border-slate-800 text-slate-500 hover:text-white'
                    }`}
                    title="Mark Passed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tile 4: Haptic Vibration */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Vibrate className="w-4 h-4 text-amber-400" />
                      <span>{isMl ? 'വൈബ്രേഷൻ മോട്ടോർ' : 'Haptic Vibration'}</span>
                    </span>
                    <span className="text-[10px] font-mono text-amber-300 font-bold">+10 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isMl ? 'ഫോൺ വൈബ്രേഷൻ മോട്ടോറിന്റെ സ്ട്രെങ്ത് ടെസ്റ്റ് ചെയ്യുക' : 'Pulse vibration motor via navigator.vibrate()'}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  <button
                    onClick={handleTestVibrate}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow transition"
                  >
                    {isMl ? 'വൈബ്രേറ്റ് ചെയ്യുക' : 'Test Vibration'}
                  </button>
                  <button
                    onClick={() => updateTestStatus('vibe', 'passed')}
                    className={`p-1.5 rounded-lg border transition ${
                      tests.find((t) => t.id === 'vibe')?.status === 'passed'
                        ? 'bg-emerald-950 border-emerald-600 text-emerald-400'
                        : 'border-slate-800 text-slate-500 hover:text-white'
                    }`}
                    title="Mark Passed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Verification Checklist Toggles */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-300 block">
                {isMl ? 'മറ്റു ഘടകങ്ങളുടെ ചെക്ക്ലിസ്റ്റ്:' : 'Additional Hardware Checklist Toggles:'}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {tests
                  .filter((t) => ['battery', 'camera', 'wifi'].includes(t.id))
                  .map((t) => {
                    const isPassed = t.status === 'passed';
                    const isFailed = t.status === 'failed';

                    return (
                      <div
                        key={t.id}
                        className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                      >
                        <span className="text-slate-300 font-medium truncate mr-2">
                          {isMl ? t.nameMl.split(' ')[0] : t.nameEn.split(' ')[0]}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => updateTestStatus(t.id, isPassed ? 'pending' : 'passed')}
                            className={`p-1 rounded transition ${
                              isPassed
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-600'
                                : 'text-slate-500 hover:text-white'
                            }`}
                            title="Pass"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => updateTestStatus(t.id, isFailed ? 'pending' : 'failed')}
                            className={`p-1 rounded transition ${
                              isFailed
                                ? 'bg-red-950 text-red-400 border border-red-600'
                                : 'text-slate-500 hover:text-white'
                            }`}
                            title="Fail"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Interactive Touch Screen Grid (48 Blocks) */}
      {showTouchModal && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col p-4 animate-fadeIn select-none">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-white">
            <div>
              <h3 className="text-sm font-bold">
                {isMl ? 'ടച്ച് സ്ക്രീൻ ഗ്രിഡ് ടെസ്റ്റ് (Touch Screen Dead Zone Test)' : 'Touch Digitizer Grid Test'}
              </h3>
              <p className="text-xs text-slate-400">
                {isMl ? 'വിരൽ എല്ലാ ബോക്സുകളിലൂടെയും ഉരസി പച്ച നിറമാക്കുക.' : 'Swipe fingers over all tiles until all turn green.'}
              </p>
            </div>
            <button
              onClick={() => setShowTouchModal(false)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Grid Container */}
          <div className="flex-1 grid grid-cols-6 grid-rows-8 gap-1.5 py-4">
            {touchGrid.map((filled, idx) => (
              <div
                key={idx}
                onMouseEnter={() => handleTouchBlock(idx)}
                onTouchMove={() => handleTouchBlock(idx)}
                className={`rounded-md transition-colors duration-75 flex items-center justify-center font-mono text-[10px] cursor-pointer ${
                  filled
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-600'
                }`}
              >
                {filled ? '✓' : idx + 1}
              </div>
            ))}
          </div>

          <div className="pt-2 text-center text-xs text-slate-400 flex justify-between items-center">
            <span>
              Touched:{' '}
              <strong className="text-emerald-400">
                {touchGrid.filter(Boolean).length} / {touchGrid.length}
              </strong>
            </span>
            <button
              onClick={() => {
                updateTestStatus('touch', 'passed');
                setShowTouchModal(false);
              }}
              className="px-3 py-1 rounded bg-emerald-600 text-white text-xs font-semibold"
            >
              Mark Passed
            </button>
          </div>
        </div>
      )}

      {/* MODAL 2: Fullscreen Dead Pixel Color Cycle */}
      {showPixelModal && (
        <div
          onClick={() => {
            if (pixelColorIndex < pixelColors.length - 1) {
              setPixelColorIndex((i) => i + 1);
            } else {
              updateTestStatus('screen', 'passed');
              setShowPixelModal(false);
            }
          }}
          style={{ backgroundColor: pixelColors[pixelColorIndex] }}
          className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer select-none transition-colors duration-200"
        >
          <div className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-center pointer-events-none">
            <span className="text-xs font-mono font-bold uppercase block">
              Tap anywhere to advance ({pixelColorIndex + 1} / {pixelColors.length})
            </span>
            <span className="text-[11px] text-slate-300">
              Inspect closely for black dots (dead pixels) or colored bright spots
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
