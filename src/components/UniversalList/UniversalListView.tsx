import React, { useState, useMemo, useEffect } from 'react';
import { UniversalEntry, UniversalFolderId, Language } from '../../types';
import {
  getStoredUniversalEntries,
  saveStoredUniversalEntries,
} from '../../data/universalListData';
import {
  Folder,
  Search,
  Plus,
  Edit2,
  Trash2,
  Tv,
  Battery,
  Layers,
  Square,
  Power,
  Zap,
  Smartphone,
  Volume2,
  Save,
  X,
  ChevronRight,
  ArrowLeft,
  Tag,
  Filter,
  CheckCircle2,
  Layers as LayersIcon,
} from 'lucide-react';

interface UniversalListViewProps {
  lang: Language;
}

const PRESET_BRANDS = [
  'Samsung',
  'Xiaomi / Redmi / POCO',
  'Realme / Oppo / OnePlus',
  'Vivo / iQOO',
  'Motorola',
  'iPhone',
  'Honor / Huawei',
  'Nokia',
  'Keypad Phones',
  'Others',
];

// Helper to get distinctive badge styles based on brand
function getBrandBadgeStyle(brandName?: string) {
  const b = (brandName || '').toLowerCase();
  if (b.includes('samsung')) {
    return 'bg-blue-950/80 text-blue-300 border-blue-800 hover:border-blue-600';
  }
  if (b.includes('xiaomi') || b.includes('redmi') || b.includes('poco')) {
    return 'bg-orange-950/80 text-orange-300 border-orange-800 hover:border-orange-600';
  }
  if (b.includes('realme') || b.includes('oppo') || b.includes('oneplus')) {
    return 'bg-amber-950/80 text-amber-300 border-amber-800 hover:border-amber-600';
  }
  if (b.includes('vivo') || b.includes('iqoo')) {
    return 'bg-sky-950/80 text-sky-300 border-sky-800 hover:border-sky-600';
  }
  if (b.includes('motorola')) {
    return 'bg-purple-950/80 text-purple-300 border-purple-800 hover:border-purple-600';
  }
  if (b.includes('iphone') || b.includes('apple')) {
    return 'bg-zinc-800/90 text-zinc-200 border-zinc-600 hover:border-zinc-500';
  }
  if (b.includes('honor') || b.includes('huawei')) {
    return 'bg-rose-950/80 text-rose-300 border-rose-800 hover:border-rose-600';
  }
  if (b.includes('nokia')) {
    return 'bg-emerald-950/80 text-emerald-300 border-emerald-800 hover:border-emerald-600';
  }
  if (b.includes('keypad')) {
    return 'bg-teal-950/80 text-teal-300 border-teal-800 hover:border-teal-600';
  }
  return 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-slate-500';
}

export const UniversalListView: React.FC<UniversalListViewProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  const [entries, setEntries] = useState<UniversalEntry[]>([]);
  const [activeFolder, setActiveFolder] = useState<UniversalFolderId>('combo');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Form Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [formBrand, setFormBrand] = useState('Samsung');
  const [customBrandInput, setCustomBrandInput] = useState('');
  const [formGroupCode, setFormGroupCode] = useState('');
  const [formCompatibleModels, setFormCompatibleModels] = useState('');
  const [formPrice, setFormPrice] = useState<number | ''>('');
  const [formNotes, setFormNotes] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    setEntries(getStoredUniversalEntries());
  }, []);

  // Sync to localStorage
  const updateEntriesAndStorage = (newEntries: UniversalEntry[]) => {
    setEntries(newEntries);
    saveStoredUniversalEntries(newEntries);
  };

  const folders: { id: UniversalFolderId; labelEn: string; labelMl: string; icon: React.ReactNode }[] = [
    {
      id: 'combo',
      labelEn: '1. Combo/Folder/Display',
      labelMl: '1. കോംബോ / ഫോൾഡർ',
      icon: <Tv className="w-4 h-4 text-cyan-400" />,
    },
    {
      id: 'battery',
      labelEn: '2. Battery List',
      labelMl: '2. ബാറ്ററി ലിസ്റ്റ്',
      icon: <Battery className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'connector',
      labelEn: '3. Display Connector',
      labelMl: '3. ഡിസ്‌പ്ലേ കണക്ടർ',
      icon: <Layers className="w-4 h-4 text-purple-400" />,
    },
    {
      id: 'frame',
      labelEn: '4. Frame/Middle Frame',
      labelMl: '4. മിഡിൽ ഫ്രെയിം',
      icon: <Square className="w-4 h-4 text-amber-400" />,
    },
    {
      id: 'flex',
      labelEn: '5. Power/Volume Flex',
      labelMl: '5. പവർ/വോളിയം ഫ്ലെക്സ്',
      icon: <Power className="w-4 h-4 text-rose-400" />,
    },
    {
      id: 'subboard',
      labelEn: '6. Charging Subboards',
      labelMl: '6. ചാർജ്ജിംഗ് സബ്-ബോർഡ്',
      icon: <Zap className="w-4 h-4 text-blue-400" />,
    },
    {
      id: 'mainflex',
      labelEn: '7. Mainflex/Charging Flex',
      labelMl: '7. മെയിൻ ഫ്ലെക്സ് സ്ട്രിപ്പ്',
      icon: <Smartphone className="w-4 h-4 text-indigo-400" />,
    },
    {
      id: 'ringer',
      labelEn: '8. Ringerbox/Loudspeaker',
      labelMl: '8. റിംഗർ ബോക്സ് / സ്പീക്കർ',
      icon: <Volume2 className="w-4 h-4 text-yellow-400" />,
    },
  ];

  // All entries belonging to the current category
  const folderEntries = useMemo(() => {
    return entries.filter((e) => e.folderId === activeFolder);
  }, [entries, activeFolder]);

  // Compute available brands in the active category with count
  const brandStats = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of folderEntries) {
      const b = e.brand?.trim() || 'Others';
      counts[b] = (counts[b] || 0) + 1;
    }

    // Sort: PRESET_BRANDS first, then any extra custom brands alphabetically
    const sortedBrandList = [
      ...PRESET_BRANDS.filter((pb) => counts[pb] !== undefined),
      ...Object.keys(counts).filter((k) => !PRESET_BRANDS.includes(k)).sort(),
    ];

    return sortedBrandList.map((brandName) => ({
      brand: brandName,
      count: counts[brandName] || 0,
    }));
  }, [folderEntries]);

  // Reset selected brand when folder changes
  const handleSelectFolder = (id: UniversalFolderId) => {
    setActiveFolder(id);
    setSelectedBrand('all');
    setSearchQuery('');
  };

  // Filter entries by active folder, brand, & search query
  const filteredEntries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const cleanQ = q.replace(/[^a-z0-9]/g, '');

    return folderEntries.filter((item) => {
      // If brand filter is active, check brand (unless global search has matched)
      if (selectedBrand !== 'all') {
        const itemBrand = item.brand?.trim() || 'Others';
        if (itemBrand.toLowerCase() !== selectedBrand.toLowerCase()) {
          return false;
        }
      }

      if (!q) return true;

      // Global search across brand, groupCode, compatibleModels, notes, price
      const combined = `${item.brand || ''} ${item.groupCode} ${item.compatibleModels} ${item.notes || ''} ${item.price}`.toLowerCase();
      if (combined.includes(q)) return true;

      if (cleanQ.length >= 2) {
        const cleanCombined = combined.replace(/[^a-z0-9]/g, '');
        if (cleanCombined.includes(cleanQ)) return true;
      }

      return false;
    });
  }, [folderEntries, selectedBrand, searchQuery]);

  // Open modal for Create
  const handleOpenCreateModal = (presetBrand?: string) => {
    setEditingEntryId(null);
    const initialBrand =
      presetBrand || (selectedBrand !== 'all' ? selectedBrand : 'Samsung');
    if (PRESET_BRANDS.includes(initialBrand)) {
      setFormBrand(initialBrand);
      setCustomBrandInput('');
    } else {
      setFormBrand('custom');
      setCustomBrandInput(initialBrand);
    }
    setFormGroupCode('');
    setFormCompatibleModels('');
    setFormPrice('');
    setFormNotes('');
    setIsModalOpen(true);
  };

  // Open modal for Edit
  const handleOpenEditModal = (entry: UniversalEntry) => {
    setEditingEntryId(entry.id);
    const itemBrand = entry.brand?.trim() || 'Others';
    if (PRESET_BRANDS.includes(itemBrand)) {
      setFormBrand(itemBrand);
      setCustomBrandInput('');
    } else {
      setFormBrand('custom');
      setCustomBrandInput(itemBrand);
    }
    setFormGroupCode(entry.groupCode);
    setFormCompatibleModels(entry.compatibleModels);
    setFormPrice(entry.price);
    setFormNotes(entry.notes || '');
    setIsModalOpen(true);
  };

  // Submit Save
  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formGroupCode.trim() || !formCompatibleModels.trim()) return;

    const finalBrand =
      formBrand === 'custom'
        ? customBrandInput.trim() || 'Others'
        : formBrand.trim();

    const parsedPrice = typeof formPrice === 'number' ? formPrice : 0;

    if (editingEntryId) {
      // Edit
      const updated = entries.map((item) => {
        if (item.id !== editingEntryId) return item;
        return {
          ...item,
          brand: finalBrand,
          groupCode: formGroupCode.trim(),
          compatibleModels: formCompatibleModels.trim(),
          price: parsedPrice,
          notes: formNotes.trim(),
          updatedAt: new Date().toISOString(),
        };
      });
      updateEntriesAndStorage(updated);
    } else {
      // Create
      const newEntry: UniversalEntry = {
        id: `uni-${Date.now()}`,
        folderId: activeFolder,
        brand: finalBrand,
        groupCode: formGroupCode.trim(),
        compatibleModels: formCompatibleModels.trim(),
        price: parsedPrice,
        notes: formNotes.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      updateEntriesAndStorage([newEntry, ...entries]);
    }

    setIsModalOpen(false);
  };

  // Delete Entry
  const handleDeleteEntry = (id: string) => {
    const confirmed = window.confirm(
      isMl
        ? 'ഈ എൻട്രി നീക്കം ചെയ്യണമെന്ന് ഉറപ്പാണോ?'
        : 'Are you sure you want to delete this universal entry?'
    );
    if (!confirmed) return;
    const updated = entries.filter((e) => e.id !== id);
    updateEntriesAndStorage(updated);
  };

  const activeFolderMeta =
    folders.find((f) => f.id === activeFolder) || folders[0];

  return (
    <div className="space-y-5">
      {/* LEVEL 1: Top Banner Header & 8 Category Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-400">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2 flex-wrap">
                <span>
                  {isMl
                    ? 'യൂണിവേഴ്സൽ ലിസ്റ്റ് (Universal Matching List)'
                    : 'Universal Cross-Compatibility List'}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 uppercase font-bold">
                  3-Level Hierarchy
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'കാറ്റഗറി → ബ്രാൻഡ് ഫോൾഡർ → മോഡൽ ഗ്രൂപ്പുകൾ (കോംബോ, ബാറ്ററി, കണക്ടർ, ഫ്രെയിം, ഫ്ലെക്സ്, സബ്-ബോർഡ്)'
                  : 'Category → Brand Folder → Model Groups (Screens, batteries, connectors, frames, flexes & subboards)'}
              </p>
            </div>
          </div>

          <button
            onClick={() => handleOpenCreateModal()}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{isMl ? '+ പുതിയ എൻട്രി ചേർക്കുക' : '+ Add Entry'}</span>
          </button>
        </div>

        {/* 8 Folder Tabs Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 pt-2 border-t border-slate-800">
          {folders.map((f) => {
            const isActive = activeFolder === f.id;
            const folderCount = entries.filter((e) => e.folderId === f.id).length;

            return (
              <button
                key={f.id}
                onClick={() => handleSelectFolder(f.id)}
                className={`flex flex-col items-start p-2.5 rounded-xl border transition text-left group ${
                  isActive
                    ? 'bg-slate-800/90 border-cyan-500/80 shadow-md ring-1 ring-cyan-500/30'
                    : 'bg-slate-950/80 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  {f.icon}
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                      isActive
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {folderCount}
                  </span>
                </div>
                <span
                  className={`text-[11px] font-bold truncate w-full ${
                    isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                  }`}
                >
                  {isMl ? f.labelMl : f.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* LEVEL 2: Brand Folders Grid & Navigation Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3.5 shadow-md">
        {/* Breadcrumb Bar & Quick Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <span className="text-slate-400 flex items-center gap-1 font-medium">
              {activeFolderMeta.icon}
              <button
                onClick={() => setSelectedBrand('all')}
                className="hover:text-cyan-400 transition underline underline-offset-2"
              >
                {isMl ? activeFolderMeta.labelMl : activeFolderMeta.labelEn}
              </button>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="font-bold text-white flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-mono text-[11px]">
                {selectedBrand === 'all'
                  ? isMl
                    ? 'എല്ലാ ബ്രാൻഡുകളും (All Brands)'
                    : 'All Brand Folders'
                  : selectedBrand}
              </span>
              <span className="text-slate-400 text-[11px] font-normal">
                ({filteredEntries.length} {isMl ? 'മോഡൽ ഗ്രൂപ്പുകൾ' : 'model groups'})
              </span>
            </span>

            {selectedBrand !== 'all' && (
              <button
                onClick={() => setSelectedBrand('all')}
                className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-semibold border border-slate-700 transition"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>{isMl ? 'എല്ലാ ബ്രാൻഡുകളിലേക്കും മടങ്ങുക' : 'Show All Brands'}</span>
              </button>
            )}
          </div>

          {/* Search Box: Searches across brand + groupCode + compatibleModels + notes */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isMl
                  ? 'ബ്രാൻഡ്, മോഡൽ (e.g. Samsung A12, BN56)...'
                  : 'Search brand, model, code (e.g. Samsung A12, BN56)...'
              }
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-8 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Brand Folders Quick Grid */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold px-0.5">
            <span className="flex items-center gap-1.5">
              <Folder className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isMl ? 'ബ്രാൻഡ് ഫോൾഡറുകൾ (Brand Folders):' : 'Select Brand Folder:'}</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              {brandStats.length} {isMl ? 'ബ്രാൻഡുകൾ ലഭ്യമാണ്' : 'brands available'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {/* "All Brands" Folder Button */}
            <button
              onClick={() => setSelectedBrand('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-2 ${
                selectedBrand === 'all'
                  ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
              }`}
            >
              <LayersIcon className="w-3.5 h-3.5" />
              <span>{isMl ? 'എല്ലാം (All)' : 'All Brands'}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                  selectedBrand === 'all'
                    ? 'bg-cyan-900/90 text-cyan-100'
                    : 'bg-slate-850 text-slate-400'
                }`}
              >
                {folderEntries.length}
              </span>
            </button>

            {/* Individual Brand Folders */}
            {brandStats.map(({ brand, count }) => {
              const isBrandActive = selectedBrand.toLowerCase() === brand.toLowerCase();
              const badgeStyle = getBrandBadgeStyle(brand);

              return (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-2 ${
                    isBrandActive
                      ? 'bg-slate-800 text-white border-cyan-400 ring-1 ring-cyan-500/50 shadow-sm'
                      : `bg-slate-950 ${badgeStyle}`
                  }`}
                >
                  <Folder
                    className={`w-3.5 h-3.5 ${
                      isBrandActive ? 'text-cyan-400' : 'text-slate-400'
                    }`}
                  />
                  <span>{brand}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                      isBrandActive
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Global search feedback indicator */}
        {searchQuery && (
          <div className="bg-slate-950/80 border border-cyan-900/50 rounded-lg px-3 py-2 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-300">
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>
                {isMl
                  ? `തിരച്ചിൽ ഫലം: "${searchQuery}" (${filteredEntries.length} എണ്ണം)`
                  : `Search Results for "${searchQuery}" (${filteredEntries.length} matching groups)`}
              </span>
            </div>
            {selectedBrand !== 'all' && (
              <button
                onClick={() => setSelectedBrand('all')}
                className="text-cyan-400 hover:text-cyan-300 text-[11px] underline underline-offset-2"
              >
                {isMl ? 'എല്ലാ ബ്രാൻഡുകളിലും തിരയുക' : 'Search across all brands'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* LEVEL 3: Model Groups List / Cards */}
      <div className="space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-xs space-y-3">
            <Folder className="w-9 h-9 text-slate-600 mx-auto" />
            <p className="text-slate-300 font-semibold">
              {isMl
                ? 'തിരഞ്ഞെടുത്ത ബ്രാൻഡിൽ / തിരച്ചിലിൽ എൻട്രികൾ ഒന്നും കണ്ടെത്തിയില്ല.'
                : 'No model groups found for this brand or search criteria.'}
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              {selectedBrand !== 'all' && (
                <button
                  onClick={() => setSelectedBrand('all')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
                >
                  {isMl ? 'എല്ലാ ബ്രാൻഡുകളും കാണിക്കുക' : 'View All Brands'}
                </button>
              )}
              <button
                onClick={() =>
                  handleOpenCreateModal(selectedBrand !== 'all' ? selectedBrand : undefined)
                }
                className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
              >
                {isMl ? '+ പുതിയ എൻട്രി ചേർക്കുക' : '+ Add Entry'}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredEntries.map((item) => {
              const brandStyle = getBrandBadgeStyle(item.brand);
              return (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 space-y-3 shadow-lg transition flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    {/* Top Bar: Brand Tag, Group Code & Price */}
                    <div className="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {/* Brand Tag */}
                        {item.brand && (
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wider ${brandStyle}`}
                          >
                            {item.brand}
                          </span>
                        )}
                        {/* Group Code */}
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold tracking-wide">
                          {item.groupCode}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.price > 0 && (
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-0.5">
                            <span>₹</span>
                            <span>{item.price}</span>
                          </span>
                        )}

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditModal(item)}
                            className="p-1 rounded text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteEntry(item.id)}
                            className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Compatible Models List */}
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block font-semibold mb-0.5">
                        {isMl
                          ? 'യോജിക്കുന്ന മോഡലുകൾ (Compatible Models):'
                          : 'Compatible Models:'}
                      </span>
                      <p className="text-xs font-semibold text-white leading-relaxed bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                        {item.compatibleModels}
                      </p>
                    </div>

                    {/* Bench Notes */}
                    {item.notes && (
                      <div className="text-[11px] text-slate-300 bg-slate-950/60 p-2 rounded border border-slate-850">
                        <strong className="text-amber-400 font-mono text-[10px] uppercase">
                          {isMl ? 'കുറിപ്പ്:' : 'Note:'}{' '}
                        </strong>
                        <span>{item.notes}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>
                      {isMl ? 'ബ്രാൻഡ്:' : 'Brand:'} {item.brand || 'General'}
                    </span>
                    <span>{new Date(item.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add / Edit Entry Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-lg p-5 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <Folder className="w-4 h-4 text-cyan-400" />
                <span>
                  {editingEntryId
                    ? isMl
                      ? 'എൻട്രി എഡിറ്റ് ചെയ്യുക'
                      : 'Edit Universal Entry'
                    : isMl
                    ? '+ പുതിയ യൂണിവേഴ്സൽ എൻട്രി'
                    : '+ Add Universal Entry'}
                </span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEntry} className="space-y-3.5 text-xs">
              {/* Category indicator */}
              <div>
                <label className="text-slate-400 block font-semibold mb-1">
                  {isMl ? 'കാറ്റഗറി (Category):' : 'Category / Target Folder:'}
                </label>
                <div className="p-2 rounded bg-slate-950 border border-slate-800 font-mono text-cyan-300 font-bold flex items-center gap-2">
                  {activeFolderMeta.icon}
                  <span>{isMl ? activeFolderMeta.labelMl : activeFolderMeta.labelEn}</span>
                </div>
              </div>

              {/* Brand Selector */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl ? 'ബ്രാൻഡ് ഫോൾഡർ (Brand Folder):' : 'Brand Folder:'} *
                </label>
                <select
                  value={formBrand}
                  onChange={(e) => setFormBrand(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-medium focus:outline-none focus:border-cyan-500"
                >
                  {PRESET_BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                  <option value="custom">
                    {isMl ? '+ മറ്റൊരു ബ്രാൻഡ് (Custom Brand)' : '+ Other / Custom Brand'}
                  </option>
                </select>

                {formBrand === 'custom' && (
                  <input
                    type="text"
                    required
                    value={customBrandInput}
                    onChange={(e) => setCustomBrandInput(e.target.value)}
                    placeholder="Enter brand name (e.g. Asus, Infinix, Tecno, Lava)..."
                    className="mt-2 w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-medium focus:outline-none focus:border-cyan-500"
                  />
                )}
              </div>

              {/* Group Code */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl
                    ? 'ഗ്രൂപ്പ് കോഡ് / പാർട്ട് കോഡ് (Group Code):'
                    : 'Group Code / Part Number:'}{' '}
                  *
                </label>
                <input
                  type="text"
                  required
                  value={formGroupCode}
                  onChange={(e) => setFormGroupCode(e.target.value)}
                  placeholder="e.g. SAM-A12, BN-56, BLP-805, FPC-34P..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Compatible Models */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl
                    ? 'യോജിക്കുന്ന മോഡലുകൾ (Compatible Models):'
                    : 'Compatible Phone Models:'}{' '}
                  *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formCompatibleModels}
                  onChange={(e) => setFormCompatibleModels(e.target.value)}
                  placeholder="e.g. Redmi 9A, Redmi 9C, POCO C31, Redmi 9 Activ..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Price ₹ */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl ? 'സാധാരണ വില (Price ₹):' : 'Benchmark Price (₹):'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formPrice}
                  onChange={(e) =>
                    setFormPrice(e.target.value ? Number(e.target.value) : '')
                  }
                  placeholder="e.g. 650"
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl ? 'ബെഞ്ച് കുറിപ്പുകൾ (Bench Notes):' : 'Technician Notes:'}
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. Same display FPC tail, check bezel thickness, clean frame glue..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold transition"
                >
                  {isMl ? 'റദ്ദാക്കുക' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md transition"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isMl ? 'സേവ് ചെയ്യുക' : 'Save Entry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
