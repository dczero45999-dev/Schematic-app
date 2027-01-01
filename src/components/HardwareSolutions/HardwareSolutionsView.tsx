import React, { useState, useMemo, useRef } from 'react';
import { HardwareSolutionItem, HardwareSection, Language } from '../../types';
import { translations } from '../../i18n/translations';
import { compressImage } from '../../utils/imageCompressor';
import { saveHardwareSolutions } from '../../utils/storage';
import {
  HARDWARE_BRANDS,
  HARDWARE_SECTIONS,
} from '../../data/hardwareSolutionsData';
import { BrandBadge } from '../BrandLogos';
import { ComplaintDiagrams } from './ComplaintDiagrams';
import { BrokenTrackHub } from './BrokenTrackHub';
import { BrandFaultGuideView } from '../FaultGuide/BrandFaultGuideView';
import {
  Search,
  Wrench,
  Zap,
  Activity,
  Layers,
  Camera,
  Image as ImageIcon,
  CheckCircle2,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Save,
  Trash2,
  Eye,
  GitFork,
  Cpu,
  Copy,
  Check,
  Share2,
} from 'lucide-react';

interface HardwareSolutionsViewProps {
  solutions: HardwareSolutionItem[];
  onUpdateSolutions: (newSolutions: HardwareSolutionItem[]) => void;
  lang: Language;
  onOpenLightbox: (imageUrl: string, title?: string) => void;
  onNavigateToFaultGuide?: () => void;
}

export const HardwareSolutionsView: React.FC<HardwareSolutionsViewProps> = ({
  solutions,
  onUpdateSolutions,
  lang,
  onOpenLightbox,
  onNavigateToFaultGuide,
}) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  const [activeSolutionsTab, setActiveSolutionsTab] = useState<
    'solutions' | 'brand_faults' | 'diagrams' | 'broken_track'
  >('solutions');
  const [selectedBrand, setSelectedBrand] = useState<string>('All Brands');
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Editing notes state per card
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [activeUploadCardId, setActiveUploadCardId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Filter solutions
  const filteredSolutions = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return solutions.filter((sol) => {
      // 1. Brand Filter
      if (selectedBrand !== 'All Brands' && selectedBrand !== 'all') {
        const matchesBrand =
          sol.brand === selectedBrand ||
          sol.brand.toLowerCase() === selectedBrand.toLowerCase() ||
          sol.brand.toLowerCase().includes(selectedBrand.toLowerCase());
        if (!matchesBrand) return false;
      }

      // 2. Section / Fault Filter
      if (selectedSection !== 'all' && sol.section !== selectedSection) {
        return false;
      }

      // 3. Search query
      if (!q) return true;
      const combined = `${sol.title} ${sol.symptoms} ${sol.keyLines} ${sol.likelyParts} ${sol.brand} ${sol.section} ${sol.steps.join(' ')}`.toLowerCase();
      return combined.includes(q);
    });
  }, [solutions, selectedBrand, selectedSection, searchQuery]);

  // Save technician notes for a solution
  const handleSaveNotes = (solId: string) => {
    const noteText = editingNotes[solId];
    if (noteText === undefined) return;

    const nextList = solutions.map((s) => {
      if (s.id !== solId) return s;
      return {
        ...s,
        userNotes: noteText,
        updatedAt: new Date().toISOString(),
      };
    });

    onUpdateSolutions(nextList);
    saveHardwareSolutions(nextList);
  };

  // Upload Photo attachment
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>, isCamera: boolean) => {
    const files = e.target.files;
    if (!files || !files[0] || !activeUploadCardId) return;

    try {
      const base64 = await compressImage(files[0], 1000, 0.7);
      const nextList = solutions.map((s) => {
        if (s.id !== activeUploadCardId) return s;
        const currentPhotos = s.photos || [];
        return {
          ...s,
          photos: [base64, ...currentPhotos],
          updatedAt: new Date().toISOString(),
        };
      });

      onUpdateSolutions(nextList);
      saveHardwareSolutions(nextList);
      setActiveUploadCardId(null);
    } catch (err) {
      console.error('Failed to compress solution photo:', err);
    }
  };

  // Trigger file or camera upload
  const triggerUpload = (solId: string, isCamera: boolean) => {
    setActiveUploadCardId(solId);
    if (isCamera) {
      cameraInputRef.current?.click();
    } else {
      fileInputRef.current?.click();
    }
  };

  // Delete attached photo
  const handleDeletePhoto = (solId: string, photoIdx: number) => {
    const nextList = solutions.map((s) => {
      if (s.id !== solId) return s;
      const current = s.photos || [];
      return {
        ...s,
        photos: current.filter((_, idx) => idx !== photoIdx),
        updatedAt: new Date().toISOString(),
      };
    });
    onUpdateSolutions(nextList);
    saveHardwareSolutions(nextList);
  };

  // Copy Solution to clipboard
  const handleCopySolution = (sol: HardwareSolutionItem) => {
    const text = `🔧 ${sol.brand} - ${sol.section}\n📌 ${sol.title}\n⚠️ Symptoms: ${sol.symptoms}\n⚡ Lines: ${sol.keyLines}\n🔍 Likely Parts: ${sol.likelyParts}\n\nSteps:\n${sol.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n- Master Schematics Tool`;
    navigator.clipboard.writeText(text);
    setCopiedId(sol.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Share to WhatsApp
  const handleWhatsApp = (sol: HardwareSolutionItem) => {
    const text = `*Master Schematics Hardware Solution*\n\n📱 *Brand:* ${sol.brand}\n🏷️ *Section:* ${sol.section}\n📌 *Issue:* ${sol.title}\n\n⚠️ *Symptoms:* ${sol.symptoms}\n⚡ *Key Lines:* ${sol.keyLines}\n🔍 *Likely Parts:* ${sol.likelyParts}\n\n🛠️ *Steps:*\n${sol.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Render SVG Jumper Diagram based on section
  const renderJumperDiagram = (sol: HardwareSolutionItem) => {
    const sec = sol.section;
    let originLabel = 'CONNECTOR PAD';
    let midLabel = 'FILTER / COIL';
    let destLabel = 'MAIN IC';

    if (sec === 'Display Light') {
      originLabel = 'LED_A / ANODE';
      midLabel = 'BOOST COIL & DIODE';
      destLabel = 'BACKLIGHT IC';
    } else if (sec === 'Charging / USB') {
      originLabel = 'VBUS 5V PIN';
      midLabel = 'OVP IC / FUSE';
      destLabel = 'CHARGING IC';
    } else if (sec === 'Touch Screen') {
      originLabel = 'TP_VDD / SDA';
      midLabel = 'PULL-UP RESISTOR';
      destLabel = 'TOUCH / CPU';
    } else if (sec === 'Network / PA') {
      originLabel = 'ANTENNA PAD';
      midLabel = 'DUPLEXER / SWITCH';
      destLabel = 'RF PA / TRANSCEIVER';
    } else if (sec === 'Speaker / Mic') {
      originLabel = 'SPK / MIC PAD';
      midLabel = 'EMI FILTER COILS';
      destLabel = 'AUDIO AMP / CODEC';
    } else if (sec === 'Wi-Fi / Bluetooth') {
      originLabel = 'WIFI ANT PAD';
      midLabel = 'BANDPASS FILTER';
      destLabel = 'WCN COMBO IC';
    } else if (sec === 'Display Graphics') {
      originLabel = 'MIPI DSI P/N';
      midLabel = '4-PIN EMI CHOKE';
      destLabel = 'BIAS IC / CPU';
    } else if (sec === 'SIM Card') {
      originLabel = 'VSIM / DATA';
      midLabel = 'ESD / TVS DIODE';
      destLabel = 'PMIC / BASEBAND';
    } else if (sec === 'Dead') {
      originLabel = 'VBAT / VBUS';
      midLabel = 'VPH_PWR INDUCTOR';
      destLabel = 'MAIN PMIC / CPU';
    } else if (sec === 'Camera') {
      originLabel = 'AVDD / DOVDD';
      midLabel = 'CAMERA LDO';
      destLabel = 'MIPI CSI / CPU';
    }

    return (
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 my-3 overflow-hidden shadow-inner font-mono text-[11px]">
        <div className="flex justify-between items-center text-slate-400 mb-2 border-b border-slate-900 pb-1 font-sans">
          <span className="font-bold text-cyan-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            {isMl ? 'ട്രാക്ക് & ജമ്പർ റൂട്ട് മാപ്പ്' : 'PCB Jumper & Trace Route Map'}
          </span>
          <span className="text-[10px] text-amber-400 font-mono">
            {sol.section} Reference
          </span>
        </div>

        <svg viewBox="0 0 540 135" className="w-full h-auto select-none">
          <defs>
            <linearGradient id="traceGradHw" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <filter id="glowHw">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* PCB Base */}
          <rect x="5" y="5" width="530" height="125" rx="10" fill="#0b1120" stroke="#1e293b" strokeWidth="1.5" />

          {/* Block 1: Origin Pad */}
          <rect x="25" y="32" width="115" height="70" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" />
          <text x="82" y="56" fill="#38bdf8" fontSize="9" fontWeight="bold" textAnchor="middle">
            ORIGIN PAD
          </text>
          <text x="82" y="74" fill="#e2e8f0" fontSize="8" fontWeight="bold" textAnchor="middle">
            {originLabel}
          </text>
          <circle cx="135" cy="67" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

          {/* Jumper Wire Curve */}
          <path
            d="M 135 67 C 185 18, 205 18, 245 67"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3"
            filter="url(#glowHw)"
            strokeDasharray="4,2"
          />
          <text x="190" y="30" fill="#fde047" fontSize="8" fontWeight="bold" textAnchor="middle">
            0.02mm JUMPER
          </text>

          {/* Block 2: Intermediate Fuse / Coil / Diode */}
          <rect x="240" y="42" width="95" height="50" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="245" cy="67" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
          <text x="287" y="65" fill="#a7f3d0" fontSize="8" fontWeight="bold" textAnchor="middle">
            {midLabel}
          </text>
          <circle cx="330" cy="67" r="5" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />

          {/* Jumper Continuation */}
          <path
            d="M 330 67 C 360 108, 385 108, 415 67"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2.5"
            filter="url(#glowHw)"
          />
          <text x="372" y="110" fill="#67e8f9" fontSize="8" fontWeight="bold" textAnchor="middle">
            BYPASS TRACK
          </text>

          {/* Block 3: Destination IC */}
          <rect x="410" y="32" width="115" height="70" rx="6" fill="#164e63" stroke="#06b6d4" strokeWidth="2" />
          <circle cx="415" cy="67" r="5" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
          <text x="467" y="56" fill="#a5f3fc" fontSize="9" fontWeight="bold" textAnchor="middle">
            DESTINATION IC
          </text>
          <text x="467" y="74" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">
            {destLabel}
          </text>
        </svg>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 text-[11px] text-slate-300 pt-1.5 border-t border-slate-900 font-sans">
          <span className="text-cyan-300 font-bold truncate">Lines: {sol.keyLines}</span>
          <span className="font-mono text-emerald-400 font-bold shrink-0">Parts: {sol.likelyParts}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hidden File / Camera Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => handlePhotoUpload(e, false)}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => handlePhotoUpload(e, true)}
        className="hidden"
      />

      {/* Top Banner & Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/40 text-amber-400">
              <Wrench className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {isMl ? 'ഹാർഡ്‌വെയർ സൊല്യൂഷൻസ് & ജമ്പർ ഹബ്ബ്' : 'Hardware Solutions & Jumper Hub'}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'എല്ലാ ബ്രാൻഡുകൾക്കുമുള്ള 10 പ്രധാന ഹാർഡ്‌വെയർ സൊല്യൂഷനുകൾ, ട്രാക്ക് ലൈനുകൾ, ബൈപ്പാസ് ജമ്പറുകൾ'
                  : 'All 10 hardware solution sections for every major Android & Keypad brand with bypass jumper guides'}
              </p>
            </div>
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isMl ? 'മോഡൽ, തകരാർ, ലൈൻ തിരയുക...' : 'Search complaint, rail, component, model...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
        </div>

        {/* Standard Bench Disclaimer Banner */}
        <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/80 text-xs text-amber-200 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-300 block mb-0.5 font-bold uppercase tracking-wider text-[11px]">
              {isMl ? 'ബെഞ്ച് റഫറൻസ് മുന്നറിയിപ്പ് (Bench Disclaimer)' : 'Standard Bench Reference Disclaimer'}
            </strong>
            <p className="leading-relaxed">
              {t.solutionsDisclaimer}
            </p>
          </div>
        </div>

        {/* Sub-Tabs: 1. Solutions Cards | 2. Brand Fault Guide | 3. Circuit Flow Diagrams | 4. Broken Track & Jumper Hub */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-slate-800">
          <button
            onClick={() => setActiveSolutionsTab('solutions')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSolutionsTab === 'solutions'
                ? 'bg-amber-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>{isMl ? '1. സൊല്യൂഷൻസ് ലിസ്റ്റ്' : '1. Hardware Solutions'}</span>
          </button>

          <button
            onClick={() => setActiveSolutionsTab('brand_faults')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSolutionsTab === 'brand_faults'
                ? 'bg-rose-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{isMl ? '2. ബ്രാൻഡ് ഫോൾട്ട് ഗൈഡ് (ചിപ്പ്-ലെവൽ)' : '2. Brand Fault Guide (Chip-Level)'}</span>
          </button>

          <button
            onClick={() => setActiveSolutionsTab('diagrams')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSolutionsTab === 'diagrams'
                ? 'bg-cyan-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{isMl ? '3. സർക്യൂട്ട് ഫ്ലോ ഡയഗ്രംസ്' : '3. Circuit Flow Diagrams'}</span>
          </button>

          <button
            onClick={() => setActiveSolutionsTab('broken_track')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              activeSolutionsTab === 'broken_track'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>{isMl ? '4. ബ്രോക്കൺ ട്രാക്ക് & ജമ്പർ ഹബ്ബ്' : '4. Broken Track & Jumper Hub'}</span>
          </button>
        </div>

        {/* Brand Filter Row & Section Filter Row (Only in solutions cards view) */}
        {activeSolutionsTab === 'solutions' && (
          <>
            {/* Brand Filter Pills */}
            <div className="pt-2 border-t border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">
                {isMl ? 'ബ്രാൻഡുകൾ (16 ബ്രാൻഡുകൾ)' : 'Select Brand (16 Major Worldwide Brands)'}
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {HARDWARE_BRANDS.map((brand) => {
                  const isBrandActive = selectedBrand === brand;
                  return (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                        isBrandActive
                          ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-sm'
                          : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-850 border border-slate-800'
                      }`}
                    >
                      {brand !== 'All Brands' && <BrandBadge brand={brand} className="w-3.5 h-3.5" />}
                      <span>{brand === 'All Brands' ? (isMl ? 'എല്ലാ ബ്രാൻഡുകളും' : 'All Brands') : brand}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 10 Hardware Sections Filter Row */}
            <div className="pt-2 border-t border-slate-850">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">
                {isMl ? '10 ഹാർഡ്‌വെയർ സെക്ഷനുകൾ' : '10 Hardware Solution Sections'}
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setSelectedSection('all')}
                  className={`px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition ${
                    selectedSection === 'all'
                      ? 'bg-cyan-600 text-white shadow'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {isMl ? 'എല്ലാ സെക്ഷനുകളും (10 Sections)' : 'All 10 Sections'}
                </button>
                {HARDWARE_SECTIONS.map((sec) => {
                  const isSecActive = selectedSection === sec;
                  return (
                    <button
                      key={sec}
                      onClick={() => setSelectedSection(sec)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition ${
                        isSecActive
                          ? 'bg-amber-600 text-white shadow'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {sec}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Render Brand Fault Guide if active */}
      {activeSolutionsTab === 'brand_faults' && (
        <BrandFaultGuideView lang={lang} />
      )}

      {/* Render Complaint Flow Diagrams if active */}
      {activeSolutionsTab === 'diagrams' && (
        <ComplaintDiagrams lang={lang} />
      )}

      {/* Render Broken Track Hub if active */}
      {activeSolutionsTab === 'broken_track' && (
        <BrokenTrackHub lang={lang} />
      )}

      {/* Solutions Cards Grid */}
      {activeSolutionsTab === 'solutions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>
              {isMl ? 'ലഭ്യമായ സൊല്യൂഷനുകൾ' : 'Available Hardware Solutions'}:{' '}
              <strong className="text-white">{filteredSolutions.length}</strong>
            </span>
            <span className="font-mono text-cyan-400 text-[11px]">
              {selectedBrand} {selectedSection !== 'all' ? `• ${selectedSection}` : ''}
            </span>
          </div>

          {filteredSolutions.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-xs space-y-3">
              <p>{isMl ? 'തിരഞ്ഞ ഫോൾട്ടുകൾ കണ്ടെത്താനായില്ല.' : 'No matching hardware solutions found for selected filters.'}</p>
              <button
                onClick={() => {
                  setSelectedBrand('All Brands');
                  setSelectedSection('all');
                  setSearchQuery('');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
              >
                {isMl ? 'ഫിൽട്ടറുകൾ പുനഃസ്ഥാപിക്കുക (Reset All Filters)' : 'Reset All Filters'}
              </button>
            </div>
          ) : (
            filteredSolutions.map((sol) => {
              const isExpanded = expandedCardId === sol.id || filteredSolutions.length === 1;

              // Color accents per section
              let sectionBadge = 'bg-slate-800 text-slate-300 border-slate-700';
              if (sol.section === 'Display Light') sectionBadge = 'bg-amber-950/80 text-amber-300 border-amber-700/80';
              else if (sol.section === 'Charging / USB') sectionBadge = 'bg-cyan-950/80 text-cyan-300 border-cyan-700/80';
              else if (sol.section === 'Dead') sectionBadge = 'bg-rose-950/80 text-rose-300 border-rose-700/80';
              else if (sol.section === 'Network / PA') sectionBadge = 'bg-emerald-950/80 text-emerald-300 border-emerald-700/80';
              else if (sol.section === 'Touch Screen') sectionBadge = 'bg-purple-950/80 text-purple-300 border-purple-700/80';
              else if (sol.section === 'Display Graphics') sectionBadge = 'bg-blue-950/80 text-blue-300 border-blue-700/80';
              else if (sol.section === 'Speaker / Mic') sectionBadge = 'bg-teal-950/80 text-teal-300 border-teal-700/80';
              else if (sol.section === 'Wi-Fi / Bluetooth') sectionBadge = 'bg-indigo-950/80 text-indigo-300 border-indigo-700/80';
              else if (sol.section === 'Camera') sectionBadge = 'bg-pink-950/80 text-pink-300 border-pink-700/80';
              else if (sol.section === 'SIM Card') sectionBadge = 'bg-orange-950/80 text-orange-300 border-orange-700/80';

              return (
                <div
                  key={sol.id}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-2xl overflow-hidden shadow-lg transition"
                >
                  {/* Card Header Bar */}
                  <div
                    onClick={() => setExpandedCardId(isExpanded ? null : sol.id)}
                    className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer bg-slate-900/90 hover:bg-slate-850 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-amber-400">
                        <BrandBadge brand={sol.brand} className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-cyan-300 font-bold uppercase">
                            {sol.brand}
                          </span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold uppercase ${sectionBadge}`}>
                            {sol.section}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white mt-1">
                          {sol.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white transition"
                        title={isExpanded ? 'Collapse' : 'Expand'}
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Collapsible Content */}
                  {isExpanded && (
                    <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/40 space-y-4">
                      {/* Symptoms description */}
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                        <span className="text-slate-400 block font-bold mb-1">
                          {isMl ? 'ലക്ഷണങ്ങൾ & ഫോൾട്ട് അവസ്ഥ:' : 'Symptoms & Diagnostic Condition:'}
                        </span>
                        <p className="text-slate-200 leading-relaxed font-sans">
                          {sol.symptoms}
                        </p>
                      </div>

                      {/* Key Lines and Likely Parts */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                        <div className="p-3 rounded-xl bg-slate-900 border border-cyan-900/40">
                          <span className="text-[10px] text-cyan-400 block uppercase font-sans font-bold mb-1">
                            {isMl ? 'പ്രധാന ലൈനുകൾ (Key Lines)' : 'Key Circuit Lines & Rails'}
                          </span>
                          <span className="text-amber-300 font-bold block leading-relaxed">
                            {sol.keyLines}
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900 border border-emerald-900/40">
                          <span className="text-[10px] text-emerald-400 block uppercase font-sans font-bold mb-1">
                            {isMl ? 'തകരാറുള്ള കമ്പോണന്റുകൾ' : 'Likely Faulty Components / Parts'}
                          </span>
                          <span className="text-slate-200 font-semibold block leading-relaxed">
                            {sol.likelyParts}
                          </span>
                        </div>
                      </div>

                      {/* Step-by-Step Diagnostic & Jumper Instructions */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>{isMl ? 'ഘട്ടം ഘട്ടമായുള്ള പരിശോധനാ രീതി' : 'Step-by-Step Repair Procedure'}</span>
                        </h4>

                        <div className="space-y-1.5">
                          {sol.steps.map((step, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 text-xs text-slate-200 leading-relaxed flex items-start gap-2.5"
                            >
                              <span className="w-5 h-5 rounded-md bg-slate-800 text-cyan-400 font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                                {idx + 1}
                              </span>
                              <span className="font-sans">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Inline SVG Jumper Diagram */}
                      {renderJumperDiagram(sol)}

                      {/* Actions: Copy & WhatsApp Share */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleCopySolution(sol)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700 transition"
                            title="Copy solution summary"
                          >
                            {copiedId === sol.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400 font-bold">{isMl ? 'പകർത്തി' : 'Copied'}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-slate-400" />
                                <span>{isMl ? 'കോപ്പി' : 'Copy'}</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => handleWhatsApp(sol)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800 transition"
                            title="Share to WhatsApp"
                          >
                            <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>WhatsApp</span>
                          </button>
                        </div>
                      </div>

                      {/* Photo Attachments & Camera Section */}
                      <div className="space-y-2 pt-2 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                            <ImageIcon className="w-4 h-4 text-purple-400" />
                            <span>
                              {isMl ? 'യഥാർത്ഥ റിപ്പയർ ഫോട്ടോകൾ' : 'Real Repair / Microscope Attachments'} ({sol.photos?.length || 0}):
                            </span>
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => triggerUpload(sol.id, true)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium transition"
                              title={t.takePhoto}
                            >
                              <Camera className="w-3.5 h-3.5 text-cyan-400" />
                              <span className="hidden sm:inline">{isMl ? 'ക്യാമറ' : 'Camera'}</span>
                            </button>
                            <button
                              onClick={() => triggerUpload(sol.id, false)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium transition"
                              title={t.addCustomPhoto}
                            >
                              <ImageIcon className="w-3.5 h-3.5 text-purple-400" />
                              <span>{isMl ? 'ഫോട്ടോ ചേർക്കുക' : 'Upload'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Photo Thumbnails */}
                        {sol.photos && sol.photos.length > 0 ? (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                            {sol.photos.map((photo, pIdx) => (
                              <div
                                key={pIdx}
                                onClick={() => onOpenLightbox(photo, `${sol.brand} ${sol.section} - Real Repair Photo #${pIdx + 1}`)}
                                className="relative group rounded-lg overflow-hidden border border-slate-800 bg-slate-950 aspect-video cursor-pointer hover:border-cyan-500 transition"
                              >
                                <img src={photo} alt="Repair" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-between p-2 transition">
                                  <Eye className="w-4 h-4 text-white" />
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeletePhoto(sol.id, pIdx);
                                    }}
                                    className="p-1 rounded bg-red-600 text-white"
                                    title="Delete photo"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[11px] text-slate-500 italic">
                            {isMl ? 'ഫോട്ടോകൾ ഒന്നും ചേർത്തിട്ടില്ല. ക്യാമറ വഴി അറ്റാച്ച് ചെയ്യാം.' : 'No photos attached yet. You can capture microscope photos and save them offline.'}
                          </p>
                        )}
                      </div>

                      {/* Technician Bench Notes (LocalStorage Editable) */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-300">
                            {isMl ? 'ടെക്നീഷ്യൻ ബെഞ്ച് കുറിപ്പുകൾ' : 'Technician Notes & Bench Observation'}:
                          </span>
                          <button
                            onClick={() => handleSaveNotes(sol.id)}
                            className="flex items-center gap-1 px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>{t.saveNotes}</span>
                          </button>
                        </div>

                        <textarea
                          rows={2}
                          value={
                            editingNotes[sol.id] !== undefined
                              ? editingNotes[sol.id]
                              : sol.userNotes || ''
                          }
                          onChange={(e) =>
                            setEditingNotes((prev) => ({
                              ...prev,
                              [sol.id]: e.target.value,
                            }))
                          }
                          placeholder={
                            isMl
                              ? 'നിങ്ങൾ റിപ്പയർ ചെയ്ത രീതി, യഥാർത്ഥ ഡയോഡ് റീഡിംഗ്, പാർട്ട് നമ്പർ എന്നിവ രേഖപ്പെടുത്തുക...'
                              : 'Record actual board rev, diode drops observed, or customer notes...'
                          }
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
