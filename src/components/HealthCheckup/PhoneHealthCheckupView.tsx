import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import {
  CHECKUP_CATEGORIES,
  CheckupCategory,
  CheckLevel,
  CheckStatus,
  HealthCheckItem,
  getStoredHealthCheckup,
  saveStoredHealthCheckup,
  INITIAL_HEALTH_CHECKUP,
} from '../../data/healthCheckupData';
import {
  Activity,
  Smartphone,
  Cpu,
  Battery,
  BatteryCharging,
  Zap,
  Tv,
  Volume2,
  Camera,
  Wifi,
  Layers,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  Share2,
  Check,
  Fingerprint,
  ChevronDown,
  ChevronRight,
  Edit3,
  X,
  Search,
  Sparkles,
  Sliders,
  Vibrate,
  VolumeX,
  Maximize2,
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

  // 1. Load and persist 36 checklist items
  const [items, setItems] = useState<HealthCheckItem[]>(() => getStoredHealthCheckup());

  useEffect(() => {
    saveStoredHealthCheckup(items);
  }, [items]);

  // 2. Level filter state: 'All' | 'Standard' | 'Advanced'
  const [levelFilter, setLevelFilter] = useState<'All' | CheckLevel>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Category Accordion collapse state (default: all expanded)
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  // 4. Quick Sensor Tests Drawer / Modal state
  const [showSensorDrawer, setShowSensorDrawer] = useState(false);

  // 5. Interactive Touch Grid Modal
  const [showTouchModal, setShowTouchModal] = useState(false);
  const [touchGrid, setTouchGrid] = useState<boolean[]>(new Array(48).fill(false)); // 6x8 grid

  // 6. Interactive Dead Pixel Modal
  const [showPixelModal, setShowPixelModal] = useState(false);
  const [pixelColorIndex, setPixelColorIndex] = useState(0);
  const pixelColors = ['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#000000'];

  // 7. Interactive Audio tone state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // 8. Copy report state
  const [copiedReport, setCopiedReport] = useState(false);

  // 9. Inline note editing toggle
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Device Stats for live sensor drawer
  const [deviceStats, setDeviceStats] = useState<DeviceStats>({
    screenRes: typeof window !== 'undefined' ? `${window.screen.width} × ${window.screen.height}` : '1080 × 2400',
    dpr: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
    cores: typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8,
    memoryGb: typeof navigator !== 'undefined' ? (navigator as any).deviceMemory || 6 : 6,
    touchPoints: typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 5 : 5,
    online: typeof navigator !== 'undefined' ? navigator.onLine : true,
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
  });

  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'getBattery' in navigator) {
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

  // Category Icons Map
  const categoryIconMap: Record<CheckupCategory, React.ReactNode> = {
    'Battery & Power': <BatteryCharging className="w-4 h-4 text-emerald-400" />,
    'Charging & USB': <Zap className="w-4 h-4 text-cyan-400" />,
    'Display & Touch': <Tv className="w-4 h-4 text-purple-400" />,
    'Audio & Mic': <Volume2 className="w-4 h-4 text-amber-400" />,
    'Camera & Sensors': <Camera className="w-4 h-4 text-rose-400" />,
    'Network & SIM': <Wifi className="w-4 h-4 text-blue-400" />,
    'Storage & Performance': <Cpu className="w-4 h-4 text-indigo-400" />,
    'Board-Level & RF (Advanced)': <Layers className="w-4 h-4 text-orange-400" />,
    'Pre-Delivery QA': <ShieldCheck className="w-4 h-4 text-emerald-400" />,
  };

  // Filter items based on active level filter and optional search query
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesLevel = levelFilter === 'All' || item.level === levelFilter;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesLevel;

      const matchesSearch =
        item.title.toLowerCase().includes(q) ||
        item.method.toLowerCase().includes(q) ||
        item.passCriteria.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q));

      return matchesLevel && matchesSearch;
    });
  }, [items, levelFilter, searchQuery]);

  // Group filtered items by category
  const groupedByCategory = useMemo(() => {
    const map = new Map<CheckupCategory, HealthCheckItem[]>();
    CHECKUP_CATEGORIES.forEach((cat) => map.set(cat, []));

    filteredItems.forEach((item) => {
      const list = map.get(item.category) || [];
      list.push(item);
      map.set(item.category, list);
    });

    return map;
  }, [filteredItems]);

  // Dynamic Live Health Score calculation (scoped to active level filter)
  const scoreStats = useMemo(() => {
    const scopeItems = levelFilter === 'All' ? items : items.filter((it) => it.level === levelFilter);
    const total = scopeItems.length;
    const passed = scopeItems.filter((it) => it.status === 'pass').length;
    const failed = scopeItems.filter((it) => it.status === 'fail').length;
    const pending = scopeItems.filter((it) => it.status === 'pending').length;
    const tested = passed + failed;

    // Health Score %: tested === 0 ? 100 : Math.round((passed / tested) * 100)
    const score = tested === 0 ? 100 : Math.round((passed / tested) * 100);

    return { total, passed, failed, pending, tested, score };
  }, [items, levelFilter]);

  const getHealthGrade = (score: number, tested: number) => {
    if (tested === 0) {
      return {
        labelEn: 'Pending Inspection',
        labelMl: 'പരിശോധന ബാക്കി',
        color: 'text-slate-400',
        badgeBg: 'bg-slate-900 border-slate-700',
      };
    }
    if (score >= 90) {
      return {
        labelEn: 'Grade A - Certified Safe',
        labelMl: 'ഗ്രേഡ് A - പൂർണ്ണ സുരക്ഷിതം',
        color: 'text-emerald-400',
        badgeBg: 'bg-emerald-950/80 border-emerald-700 text-emerald-300',
      };
    }
    if (score >= 75) {
      return {
        labelEn: 'Grade B - Good Condition',
        labelMl: 'ഗ്രേഡ് B - നല്ല അവസ്ഥ',
        color: 'text-cyan-400',
        badgeBg: 'bg-cyan-950/80 border-cyan-700 text-cyan-300',
      };
    }
    if (score >= 50) {
      return {
        labelEn: 'Grade C - Needs Service',
        labelMl: 'ഗ്രേഡ് C - ശ്രദ്ധിക്കുക / സർവീസ് വേണം',
        color: 'text-amber-400',
        badgeBg: 'bg-amber-950/80 border-amber-700 text-amber-300',
      };
    }
    return {
      labelEn: 'Grade F - Critical Faults',
      labelMl: 'ഗ്രേഡ് F - ഗുരുതര തകരാറുകൾ',
      color: 'text-rose-400',
      badgeBg: 'bg-rose-950/80 border-rose-700 text-rose-300',
    };
  };

  const grade = getHealthGrade(scoreStats.score, scoreStats.tested);

  // Update single item status
  const updateItemStatus = (id: string, status: CheckStatus) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, status } : it))
    );
  };

  // Update single item note
  const updateItemNote = (id: string, note: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, note } : it))
    );
  };

  // Toggle category collapse
  const toggleCategory = (cat: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
  };

  // Expand / Collapse all
  const toggleAllCategories = () => {
    const allCollapsed = CHECKUP_CATEGORIES.every((cat) => collapsedCategories[cat]);
    const nextState: Record<string, boolean> = {};
    CHECKUP_CATEGORIES.forEach((cat) => {
      nextState[cat] = !allCollapsed;
    });
    setCollapsedCategories(nextState);
  };

  // Reset all checks
  const handleResetAll = () => {
    if (window.confirm(isMl ? 'എല്ലാ ചെക്കപ്പുകളും റീസെറ്റ് ചെയ്യണോ?' : 'Reset all 36 health checks to pending?')) {
      setItems(INITIAL_HEALTH_CHECKUP.map((it) => ({ ...it, status: 'pending', note: '' })));
    }
  };

  // Interactive Web Audio Beep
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
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 1);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      setIsPlayingAudio(true);

      osc.onended = () => setIsPlayingAudio(false);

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

  // Interactive Vibration
  const handleTestVibrate = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 400]);
    }
  };

  // Interactive Touch Block
  const handleTouchBlock = (index: number) => {
    if (!touchGrid[index]) {
      const next = [...touchGrid];
      next[index] = true;
      setTouchGrid(next);

      if (next.every(Boolean)) {
        setTimeout(() => setShowTouchModal(false), 500);
      }
    }
  };

  // Generate and Copy Comprehensive WhatsApp Inspection Report
  const handleCopyReport = () => {
    const passedItems = items.filter((t) => t.status === 'pass');
    const failedItems = items.filter((t) => t.status === 'fail');

    const text = isMl
      ? `📋 *മൊബൈൽ ഫോൺ ഹെൽത്ത് & QA പരിശോധനാ റിപ്പോർട്ട്*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🎯 *ലൈവ് ഹെൽത്ത് സ്കോർ:* ${scoreStats.score}% (${grade.labelMl})\n` +
        `🔍 *പരിശോധനാ ലെവൽ:* ${levelFilter}\n` +
        `✅ പാസ്സായവ: ${scoreStats.passed} / ${scoreStats.total}\n` +
        `❌ തകരാറുകൾ: ${scoreStats.failed}\n` +
        `⏳ ബാക്കിയുള്ളവ: ${scoreStats.pending}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        (failedItems.length > 0
          ? `⚠️ *കണ്ടെത്തിയ തകരാറുകൾ:*\n` +
            failedItems
              .map(
                (f) =>
                  `• [${f.category}] ${f.title}: ${f.note ? `(കുറിപ്പ്: ${f.note})` : 'പരിശോധന പരാജയപ്പെട്ടു'}`
              )
              .join('\n') +
            `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`
          : `✨ *ഗുരുതര തകരാറുകളൊന്നും കണ്ടെത്തിയിട്ടില്ല*\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`) +
        `📱 സ്ക്രീൻ: ${deviceStats.screenRes} | ബാറ്ററി: ${deviceStats.batteryLevel ? `${deviceStats.batteryLevel}%` : 'N/A'}\n` +
        `_മാസ്റ്റർ സ്കീമാറ്റിക്സ് ടൂൾ വഴി പരിശോധിച്ചത്_`
      : `📋 *Mobile Phone Quality Assurance & Diagnostic Report*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🎯 *Overall Health Score:* ${scoreStats.score}% (${grade.labelEn})\n` +
        `🔍 *Inspection Level:* ${levelFilter} Mode\n` +
        `✅ Passed Checks: ${scoreStats.passed} / ${scoreStats.total}\n` +
        `❌ Failed Checks: ${scoreStats.failed}\n` +
        `⏳ Pending Checks: ${scoreStats.pending}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        (failedItems.length > 0
          ? `⚠️ *Issues Requiring Attention:*\n` +
            failedItems
              .map(
                (f) =>
                  `• [${f.category}] ${f.title}: ${f.note ? `Note: "${f.note}"` : 'Failed criteria'}`
              )
              .join('\n') +
            `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`
          : `✨ *All Tested Hardware Lines Passed Specification*\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`) +
        `📱 Display: ${deviceStats.screenRes} | Battery: ${deviceStats.batteryLevel ? `${deviceStats.batteryLevel}%` : 'N/A'}\n` +
        `_Certified via Master Schematics Tool QA Engine_`;

    navigator.clipboard.writeText(text);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Score, Level Toggle & Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Header Title */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {isMl ? 'ഫോൺ ഹെൽത്ത് ചെക്കപ്പ് & പ്രീ-ഡെലിവറി QA' : 'Phone Health Checkup & QA Suite'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 font-bold uppercase tracking-wider">
                  36-POINT AUDIT
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'സ്റ്റാൻഡേർഡ് പ്രീ-ഡെലിവറി ചെക്കും അഡ്വാൻസ്ഡ് ബോർഡ്-ലെവൽ ഡയഗ്നോസ്റ്റിക്സും'
                  : 'Dual-tier verification: Rapid pre-delivery QA (Standard) and micro-soldering board inspection (Advanced)'}
              </p>
            </div>
          </div>

          {/* Action Buttons: WhatsApp Report & Quick Sensor Tests */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <button
              onClick={() => setShowSensorDrawer(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-700 hover:border-cyan-500/60 text-cyan-300 hover:bg-slate-900 transition shadow-sm"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isMl ? 'ലൈവ് സെൻസർ ടെസ്റ്റുകൾ' : 'Quick Sensor Tests'}</span>
            </button>

            <button
              onClick={handleCopyReport}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow transition ${
                copiedReport
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white'
              }`}
            >
              {copiedReport ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>
                {copiedReport
                  ? (isMl ? 'റിപ്പോർട്ട് കോപ്പി ചെയ്തു!' : 'Report Copied!')
                  : (isMl ? 'WhatsApp റിപ്പോർട്ട്' : 'Copy QA Report')}
              </span>
            </button>
          </div>
        </div>

        {/* Dashboard Bar: Live Health Score + Level Filters + Global Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-slate-800/80 items-center">
          {/* Health Score Gauge (5 cols) */}
          <div className="md:col-span-5 p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                {isMl ? 'ലൈവ് ഹെൽത്ത് സ്കോർ' : 'Live Health Score'}
                <span className="text-slate-500 font-sans ml-1">({levelFilter} scope)</span>
              </span>
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl font-black font-mono tracking-tight ${grade.color}`}>
                  {scoreStats.score}%
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  ({scoreStats.passed}/{scoreStats.total} pass)
                </span>
              </div>
              <span className="text-[11px] font-bold block truncate text-slate-300">
                {isMl ? grade.labelMl : grade.labelEn}
              </span>
            </div>

            {/* Quick mini stats */}
            <div className="flex flex-col items-end text-[11px] font-mono space-y-0.5">
              <span className="text-emerald-400 font-semibold">{scoreStats.passed} Pass</span>
              <span className="text-rose-400 font-semibold">{scoreStats.failed} Fail</span>
              <span className="text-slate-400">{scoreStats.pending} Pending</span>
            </div>
          </div>

          {/* Level Filter Tabs (4 cols) */}
          <div className="md:col-span-4 flex items-center justify-center p-1 rounded-xl bg-slate-950 border border-slate-800">
            {(['All', 'Standard', 'Advanced'] as const).map((lvl) => {
              const isSelected = levelFilter === lvl;
              const count =
                lvl === 'All'
                  ? items.length
                  : items.filter((it) => it.level === lvl).length;

              return (
                <button
                  key={lvl}
                  onClick={() => setLevelFilter(lvl)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'bg-cyan-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{lvl}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-cyan-900/80 text-cyan-200'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Actions: Expand/Collapse All + Reset All (3 cols) */}
          <div className="md:col-span-3 flex items-center justify-end gap-2">
            <button
              onClick={toggleAllCategories}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition"
            >
              {CHECKUP_CATEGORIES.every((cat) => collapsedCategories[cat])
                ? (isMl ? 'എല്ലാം തുറക്കുക' : 'Expand All')
                : (isMl ? 'എല്ലാം ചുരുക്കുക' : 'Collapse All')}
            </button>

            <button
              onClick={handleResetAll}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-rose-800 text-slate-400 hover:text-rose-400 text-xs font-semibold transition"
              title="Reset all checks"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isMl
                ? 'പരിശോധനാ ഇനങ്ങൾ, മെത്തേഡുകൾ, പാസ് ക്രൈറ്റീരിയ തിരയുക...'
                : 'Search checks, methods, rails (e.g. VBUS, BAT_ID, display, audio, 9008)...'
            }
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category-Grouped Collapsible Sections (9 Hardware Categories) */}
      <div className="space-y-4">
        {CHECKUP_CATEGORIES.map((category) => {
          const categoryItems = groupedByCategory.get(category) || [];
          if (categoryItems.length === 0) return null;

          const isCollapsed = collapsedCategories[category];
          const passedCount = categoryItems.filter((i) => i.status === 'pass').length;
          const failedCount = categoryItems.filter((i) => i.status === 'fail').length;
          const totalCount = categoryItems.length;

          return (
            <div
              key={category}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm transition"
            >
              {/* Category Header Bar with Collapse Toggle */}
              <div
                onClick={() => toggleCategory(category)}
                className="p-4 bg-slate-900/90 hover:bg-slate-850 cursor-pointer flex items-center justify-between gap-3 select-none transition"
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    {categoryIconMap[category]}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      {category}
                    </h3>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {passedCount}/{totalCount} passed
                      {failedCount > 0 && (
                        <span className="text-rose-400 ml-1.5 font-bold">
                          • {failedCount} failed
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                      failedCount > 0
                        ? 'bg-rose-950/80 border-rose-800 text-rose-300'
                        : passedCount === totalCount
                        ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    {passedCount === totalCount
                      ? 'ALL PASSED'
                      : failedCount > 0
                      ? `${failedCount} ISSUE`
                      : 'IN PROGRESS'}
                  </span>
                  {isCollapsed ? (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Category Items List */}
              {!isCollapsed && (
                <div className="divide-y divide-slate-800/80 border-t border-slate-800">
                  {categoryItems.map((item) => {
                    const isPassed = item.status === 'pass';
                    const isFailed = item.status === 'fail';
                    const isPending = item.status === 'pending';

                    return (
                      <div
                        key={item.id}
                        className={`p-4 transition space-y-2.5 ${
                          isPassed
                            ? 'bg-emerald-950/10'
                            : isFailed
                            ? 'bg-rose-950/15'
                            : 'hover:bg-slate-950/30'
                        }`}
                      >
                        {/* Row Header: Level Badge, Title, Tri-State Buttons */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[10px] font-mono px-2 py-0.2 rounded font-bold uppercase tracking-wider border ${
                                  item.level === 'Advanced'
                                    ? 'bg-amber-950/80 border-amber-800 text-amber-300'
                                    : 'bg-blue-950/80 border-blue-800 text-blue-300'
                                }`}
                              >
                                {item.level}
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-white">
                                {item.title}
                              </h4>
                            </div>

                            {/* Method & Pass Criteria */}
                            <div className="text-xs space-y-0.5 text-slate-300">
                              <p className="flex items-baseline gap-1">
                                <span className="text-slate-500 font-semibold text-[11px] shrink-0">
                                  Method:
                                </span>
                                <span className="text-slate-300">{item.method}</span>
                              </p>
                              <p className="flex items-baseline gap-1 text-[11px]">
                                <span className="text-emerald-400/90 font-semibold shrink-0">
                                  Criteria:
                                </span>
                                <span className="text-slate-300 font-mono">
                                  {item.passCriteria}
                                </span>
                              </p>
                            </div>
                          </div>

                          {/* Tri-State Action Buttons: Pending / Pass / Fail */}
                          <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0">
                            {/* Pending Button */}
                            <button
                              onClick={() => updateItemStatus(item.id, 'pending')}
                              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                isPending
                                  ? 'bg-slate-800 border-slate-600 text-white shadow-sm'
                                  : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" />
                              <span>Pending</span>
                            </button>

                            {/* Pass Button */}
                            <button
                              onClick={() => updateItemStatus(item.id, 'pass')}
                              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                isPassed
                                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-800'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Pass</span>
                            </button>

                            {/* Fail Button */}
                            <button
                              onClick={() => updateItemStatus(item.id, 'fail')}
                              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                isFailed
                                  ? 'bg-rose-600 border-rose-500 text-white shadow-md'
                                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-800'
                              }`}
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Fail</span>
                            </button>

                            {/* Note Toggle Button */}
                            <button
                              onClick={() =>
                                setEditingNoteId(editingNoteId === item.id ? null : item.id)
                              }
                              className={`p-1.5 rounded-lg border transition ${
                                item.note
                                  ? 'bg-cyan-950 border-cyan-800 text-cyan-300'
                                  : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-white'
                              }`}
                              title={item.note ? `Note: ${item.note}` : 'Add note / measurement'}
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Optional Technician Note Field */}
                        {(editingNoteId === item.id || item.note) && (
                          <div className="pt-1 flex items-center gap-2">
                            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase shrink-0">
                              Note:
                            </span>
                            <input
                              type="text"
                              value={item.note || ''}
                              onChange={(e) => updateItemNote(item.id, e.target.value)}
                              placeholder="Technician observation or voltage reading (e.g., 5.12V, 1.8A stable, small chip corner scratch)..."
                              className="flex-1 px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs text-cyan-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 transition"
                            />
                            {item.note && (
                              <button
                                onClick={() => updateItemNote(item.id, '')}
                                className="text-slate-500 hover:text-slate-300 text-xs"
                                title="Clear note"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* QUICK SENSOR TESTS DRAWER / MODAL */}
      {showSensorDrawer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400">
                  <Smartphone className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {isMl ? 'ലൈവ് ബ്രൗസർ ഹാർഡ്‌വെയർ സെൻസർ ടൂളുകൾ' : 'Live Browser Sensor & Display Tests'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {isMl
                      ? 'ടച്ച് സ്ക്രീൻ ഗ്രിഡ്, കളർ സൈക്കിൾ, ഓഡിയോ ടോൺ, ബാറ്ററി സ്റ്റാറ്റസ്'
                      : 'Interactive diagnostic tools running directly in the browser'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowSensorDrawer(false)}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Device Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase font-mono">Resolution</span>
                <span className="font-mono font-bold text-white">{deviceStats.screenRes}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase font-mono">Multi-Touch</span>
                <span className="font-mono font-bold text-white">{deviceStats.touchPoints} Points</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase font-mono">CPU Cores</span>
                <span className="font-mono font-bold text-white">{deviceStats.cores} Cores</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase font-mono">Battery Level</span>
                <span className="font-mono font-bold text-emerald-400">
                  {deviceStats.batteryLevel ? `${deviceStats.batteryLevel}%` : 'N/A'}{' '}
                  {deviceStats.isCharging && '⚡'}
                </span>
              </div>
            </div>

            {/* Interactive Testing Action Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Tile 1: Touch Screen Grid */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Fingerprint className="w-4 h-4 text-purple-400" />
                    <span>Touch Digitizer Grid Test</span>
                  </span>
                  <p className="text-[11px] text-slate-400">
                    Opens 6x8 matrix. Swipe fingers across every box to identify dead touch lines.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setTouchGrid(new Array(48).fill(false));
                    setShowTouchModal(true);
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow"
                >
                  Launch Touch Grid
                </button>
              </div>

              {/* Tile 2: Dead Pixel Color Cycle */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Tv className="w-4 h-4 text-cyan-400" />
                    <span>5-Color Dead Pixel Test</span>
                  </span>
                  <p className="text-[11px] text-slate-400">
                    Fullscreen Red/Green/Blue/White/Black cycle to reveal stuck subpixels.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setPixelColorIndex(0);
                    setShowPixelModal(true);
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition shadow"
                >
                  Launch Color Cycle
                </button>
              </div>

              {/* Tile 3: Loudspeaker Audio Beep Tone */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                    <span>Speaker Tone Generator</span>
                  </span>
                  <p className="text-[11px] text-slate-400">
                    Generates 440Hz → 1kHz test sweep tone via Web Audio API.
                  </p>
                </div>
                <button
                  onClick={handleTestAudio}
                  className={`w-full py-2 px-3 rounded-lg text-white text-xs font-bold transition shadow ${
                    isPlayingAudio ? 'bg-rose-600 animate-pulse' : 'bg-emerald-600 hover:bg-emerald-500'
                  }`}
                >
                  {isPlayingAudio ? 'Stop Playing Tone' : 'Play 1kHz Sweep Tone'}
                </button>
              </div>

              {/* Tile 4: Haptic Vibration */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Vibrate className="w-4 h-4 text-amber-400" />
                    <span>Haptic Vibration Pulse</span>
                  </span>
                  <p className="text-[11px] text-slate-400">
                    Triggers device vibration motor via navigator.vibrate() pattern.
                  </p>
                </div>
                <button
                  onClick={handleTestVibrate}
                  className="w-full py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow"
                >
                  Trigger Vibration Pulse
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowSensorDrawer(false)}
                className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}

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
              onClick={() => setShowTouchModal(false)}
              className="px-3 py-1 rounded bg-emerald-600 text-white text-xs font-semibold"
            >
              Done Testing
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
