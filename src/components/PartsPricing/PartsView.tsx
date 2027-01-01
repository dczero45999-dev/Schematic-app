import React, { useState, useMemo, useEffect } from 'react';
import { SparePart, Language } from '../../types';
import { translations } from '../../i18n/translations';
import {
  PART_CATEGORIES,
  PartCategory,
  PartPriceItem,
  getStoredPartsPrices,
  saveStoredPartsPrices,
  INITIAL_PARTS_PRICES,
} from '../../data/partsPriceData';
import {
  Tag,
  Search,
  Plus,
  Trash2,
  Edit2,
  TrendingUp,
  Building2,
  ShieldCheck,
  PackageCheck,
  Share2,
  Check,
  X,
  RotateCcw,
  Sparkles,
  Info,
  Tv,
  BatteryCharging,
  Zap,
  Volume2,
  Cpu,
  Layers,
  Smartphone,
  ExternalLink,
  ChevronRight,
  Calculator,
} from 'lucide-react';

interface PartsViewProps {
  parts?: SparePart[];
  onUpdateParts?: (parts: SparePart[]) => void;
  lang: Language;
}

const BRAND_FILTERS = [
  'All Brands',
  'Samsung',
  'Xiaomi / Redmi / POCO',
  'Vivo / iQOO',
  'Oppo / Realme / OnePlus',
  'Motorola',
  'Tecno / Infinix / Itel',
  'Google Pixel',
  'Keypad Phones',
  'Universal',
] as const;

export const PartsView: React.FC<PartsViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  // 1. Local state loaded from localStorage: mst_parts_price_v1
  const [items, setItems] = useState<PartPriceItem[]>(() => getStoredPartsPrices());

  useEffect(() => {
    saveStoredPartsPrices(items);
  }, [items]);

  // 2. Filters & Search state
  const [selectedCategory, setSelectedCategory] = useState<PartCategory | 'All'>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All Brands');
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Add / Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [formModel, setFormModel] = useState('');
  const [formCategory, setFormCategory] = useState<PartCategory>('Display / Combo');
  const [formBrand, setFormBrand] = useState('Xiaomi / Redmi / POCO');
  const [formQuality, setFormQuality] = useState('Universal IPS Folder');
  const [formWholesalePrice, setFormWholesalePrice] = useState<number>(850);
  const [formMaxPrice, setFormMaxPrice] = useState<number | undefined>(undefined);
  const [formRetailCharge, setFormRetailCharge] = useState<number>(1800);
  const [formSupplier, setFormSupplier] = useState('');
  const [formNotes, setFormNotes] = useState('');

  // 4. WhatsApp Quote Modal state
  const [quoteItem, setQuoteItem] = useState<PartPriceItem | null>(null);
  const [copiedQuote, setCopiedQuote] = useState(false);

  // Category Icons Map
  const categoryIconMap: Record<PartCategory, React.ReactNode> = {
    'Display / Combo': <Tv className="w-3.5 h-3.5 text-purple-400" />,
    'Battery': <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />,
    'CC Board / Charging': <Zap className="w-3.5 h-3.5 text-cyan-400" />,
    'Speaker / Mic / Ringer': <Volume2 className="w-3.5 h-3.5 text-amber-400" />,
    'IC & Board Parts': <Cpu className="w-3.5 h-3.5 text-rose-400" />,
    'Body / Back Panel / Keys': <Layers className="w-3.5 h-3.5 text-blue-400" />,
  };

  // Filtered Items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchBrand = selectedBrand === 'All Brands' || item.brand === selectedBrand;
      const q = searchQuery.toLowerCase().trim();

      if (!matchCat || !matchBrand) return false;
      if (!q) return true;

      return (
        item.modelOrPart.toLowerCase().includes(q) ||
        item.supplierRef.toLowerCase().includes(q) ||
        item.quality.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        (item.notes && item.notes.toLowerCase().includes(q))
      );
    });
  }, [items, selectedCategory, selectedBrand, searchQuery]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const totalCount = items.length;
    const displays = items.filter((i) => i.category === 'Display / Combo');
    const ccBoards = items.filter((i) => i.category === 'CC Board / Charging');
    const batteries = items.filter((i) => i.category === 'Battery');

    const avgDisplayPrice = displays.length
      ? Math.round(displays.reduce((s, i) => s + i.priceInr, 0) / displays.length)
      : 0;

    const avgCcPrice = ccBoards.length
      ? Math.round(ccBoards.reduce((s, i) => s + i.priceInr, 0) / ccBoards.length)
      : 0;

    return { totalCount, avgDisplayPrice, avgCcPrice, batteryCount: batteries.length };
  }, [items]);

  // Open Modal for Add
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormModel('');
    setFormCategory('Display / Combo');
    setFormBrand('Xiaomi / Redmi / POCO');
    setFormQuality('Universal IPS Folder');
    setFormWholesalePrice(850);
    setFormMaxPrice(undefined);
    setFormRetailCharge(1800);
    setFormSupplier('');
    setFormNotes('');
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEdit = (item: PartPriceItem) => {
    setEditingId(item.id);
    setFormModel(item.modelOrPart);
    setFormCategory(item.category);
    setFormBrand(item.brand);
    setFormQuality(item.quality);
    setFormWholesalePrice(item.wholesalePrice || item.priceInr);
    setFormMaxPrice(item.maxPriceInr);
    setFormRetailCharge(item.retailCharge || Math.round((item.wholesalePrice || item.priceInr) * 2.2));
    setFormSupplier(item.supplierRef);
    setFormNotes(item.notes || '');
    setIsModalOpen(true);
  };

  // Save Add/Edit
  const handleSavePart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formModel.trim()) return;

    if (editingId) {
      // Edit existing
      setItems((prev) =>
        prev.map((it) =>
          it.id === editingId
            ? {
                ...it,
                modelOrPart: formModel.trim(),
                category: formCategory,
                brand: formBrand,
                quality: formQuality,
                priceInr: formWholesalePrice,
                wholesalePrice: formWholesalePrice,
                maxPriceInr: formMaxPrice,
                retailCharge: formRetailCharge,
                supplierRef: formSupplier.trim() || 'Local Indian Wholesale',
                notes: formNotes.trim() || undefined,
              }
            : it
        )
      );
    } else {
      // Add new
      const newItem: PartPriceItem = {
        id: `pp-custom-${Date.now()}`,
        modelOrPart: formModel.trim(),
        category: formCategory,
        brand: formBrand,
        quality: formQuality,
        priceInr: formWholesalePrice,
        wholesalePrice: formWholesalePrice,
        maxPriceInr: formMaxPrice,
        retailCharge: formRetailCharge,
        supplierRef: formSupplier.trim() || 'Custom Bench Entry',
        notes: formNotes.trim() || undefined,
      };
      setItems((prev) => [newItem, ...prev]);
    }

    setIsModalOpen(false);
  };

  // Delete part
  const handleDeletePart = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(isMl ? 'ഈ പാർട്ട് ലിസ്റ്റിൽ നിന്ന് ഒഴിവാക്കണോ?' : 'Delete this part entry?')) {
      setItems((prev) => prev.filter((it) => it.id !== id));
    }
  };

  // Reset to default Indian benchmarks
  const handleResetToDefaults = () => {
    if (
      window.confirm(
        isMl
          ? 'എല്ലാ സ്പെയർ പാർട്സ് വിലകളും ഡിഫോൾട്ട് ഇന്ത്യൻ മാർക്കറ്റ് ലിസ്റ്റിലേക്ക് റീസെറ്റ് ചെയ്യണോ?'
          : 'Reset all parts to default Indian wholesale benchmarks?'
      )
    ) {
      setItems(INITIAL_PARTS_PRICES);
    }
  };

  // Calculated Profit Margin preview for modal
  const formProfitInr = Math.max(0, formRetailCharge - formWholesalePrice);
  const formProfitPct = formRetailCharge > 0 ? Math.round((formProfitInr / formRetailCharge) * 100) : 0;

  // Generate WhatsApp Customer Quotation text
  const generateWhatsAppQuote = (item: PartPriceItem) => {
    const wholesale = item.wholesalePrice || item.priceInr;
    const retail = item.retailCharge || Math.round(wholesale * 2.2);

    const quoteText = isMl
      ? `📱 *മൊബൈൽ സർവീസ് & പാർട്സ് കൊട്ടേഷൻ*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🔧 *പാർട്ട് / മോഡൽ:* ${item.modelOrPart}\n` +
        `🏷️ *ക്വാളിറ്റി:* ${item.quality}\n` +
        `📦 *വിഭാഗം:* ${item.category}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `💰 *സർവീസ് & പാർട്ട് ഫീസ്:* ₹${retail.toLocaleString('en-IN')}/-\n` +
        `✨ *ടെസ്റ്റിംഗ് ഗ്യാരണ്ടി:* ഫിറ്റിംഗ് & ക്വാളിറ്റി ടെസ്റ്റിംഗ് വാറന്റി ഉൾപ്പെടുന്നു\n` +
        (item.notes ? `📝 *കുറിപ്പ്:* ${item.notes}\n` : '') +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `_മാസ്റ്റർ സ്കീമാറ്റിക്സ് കെയർ ബെഞ്ച്_`
      : `📱 *Mobile Repair & Replacement Estimate*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🔧 *Part / Model:* ${item.modelOrPart}\n` +
        `🏷️ *Quality Grade:* ${item.quality}\n` +
        `📦 *Category:* ${item.category}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `💰 *Total Estimate (Part + Labor):* ₹${retail.toLocaleString('en-IN')}/-\n` +
        `✨ *Warranty:* Quality tested with bench fitting guarantee\n` +
        (item.notes ? `📝 *Notes:* ${item.notes}\n` : '') +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `_Certified Repair via FixBench Mobile Care_`;

    return quoteText;
  };

  const handleCopyQuote = (item: PartPriceItem) => {
    const text = generateWhatsAppQuote(item);
    navigator.clipboard.writeText(text);
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Title & Key Market Indicators */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-800/80 text-amber-400">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {isMl ? 'സ്പെയർ പാർട്സ് & ഹോൾസെയിൽ പ്രൈസ് ലിസ്റ്റ് (INR)' : 'Parts & Wholesale Price List (INR ₹)'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300 font-bold uppercase tracking-wider">
                  INDIA BENCHMARK
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'ഇന്ത്യൻ മാർക്കറ്റിലെ ഡിസ്പ്ലേ, സിസി ബോർഡ്, ബാറ്ററി, ഐസി എന്നിവയുടെ ഹോൾസെയിൽ റേറ്റും റീട്ടെയിൽ ലാഭവും'
                  : 'Verified Indian wholesale prices (Wolsale, MMR Tools, HB Mobile, Sahii.in, Maxbhi) with retail margin calculation'}
              </p>
            </div>
          </div>

          {/* Action Buttons: Add Custom Part & Reset */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-slate-950 transition shadow-md"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{isMl ? '+ പാർട്ട് ചേർക്കുക' : '+ Add Custom Part'}</span>
            </button>

            <button
              onClick={handleResetToDefaults}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition"
              title="Reset to default benchmark prices"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Market Notice Bar */}
        <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px] text-slate-300">
            <strong className="text-white font-semibold">Indian Market Price Notice:</strong>{' '}
            Prices shown in <strong className="text-amber-400">₹ (INR)</strong> reflect standard wholesale rates across Delhi, Mumbai, and South India distributors. Rates fluctuate depending on quality grade (<strong className="text-slate-200">Original Service Pack</strong> vs. <strong className="text-slate-200">Incell</strong> vs. <strong className="text-slate-200">AMOLED</strong>), GST inclusion, and wholesale bulk (10+ pcs) vs. single counter purchase.
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Cataloged Parts</span>
            <span className="text-base font-black font-mono text-white">{metrics.totalCount} Models</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Avg. Combo Price</span>
            <span className="text-base font-black font-mono text-purple-400">
              ₹{metrics.avgDisplayPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Avg. CC Sub-Board</span>
            <span className="text-base font-black font-mono text-cyan-400">
              ₹{metrics.avgCcPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Battery Models</span>
            <span className="text-base font-black font-mono text-emerald-400">{metrics.batteryCount} Types</span>
          </div>
        </div>
      </div>

      {/* Filter Toolbar: Category Pills & Brand Tabs & Live Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-3.5">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === 'All'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/60 shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <span>All Categories</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
              {items.length}
            </span>
          </button>

          {PART_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = items.filter((i) => i.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/60 shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {categoryIconMap[cat]}
                <span>{cat}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Brand Selector & Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
          {/* Brand Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none flex-1">
            {BRAND_FILTERS.map((brand) => {
              const isSelected = selectedBrand === brand;
              const count =
                brand === 'All Brands'
                  ? items.length
                  : items.filter((i) => i.brand === brand).length;

              return (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                    isSelected
                      ? 'bg-cyan-600 text-white font-bold shadow-sm'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {brand}
                  <span className="ml-1 text-[10px] opacity-75 font-mono">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search part, model, supplier..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60 transition"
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

        {/* Counter Bar */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 px-1">
          <span>
            Showing <strong className="text-amber-400 font-mono">{filteredItems.length}</strong> of{' '}
            <strong className="text-white font-mono">{items.length}</strong> parts in catalog
          </span>
          {(selectedCategory !== 'All' || selectedBrand !== 'All Brands') && (
            <span className="text-slate-500">
              Filter: {selectedCategory} • {selectedBrand}
            </span>
          )}
        </div>
      </div>

      {/* Parts Price Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-2">
          <Tag className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm font-semibold text-slate-300">No matching spare parts found</p>
          <p className="text-xs text-slate-500">
            Try adjusting your search query, selecting "All Categories", or add a custom part.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const wholesale = item.wholesalePrice || item.priceInr;
            const retail = item.retailCharge || Math.round(wholesale * 2.2);
            const profit = Math.max(0, retail - wholesale);
            const profitMargin = retail > 0 ? Math.round((profit / retail) * 100) : 0;

            const isCustom = item.id.startsWith('pp-custom-');

            return (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-4.5 shadow-sm space-y-3.5 flex flex-col justify-between transition group"
              >
                <div className="space-y-2.5">
                  {/* Card Header: Brand, Category Badge & Quality */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 font-bold">
                      {item.brand}
                    </span>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 border border-amber-800 text-amber-300 font-semibold truncate max-w-[150px]">
                      {item.quality}
                    </span>
                  </div>

                  {/* Part / Model Title */}
                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition leading-snug">
                    {item.modelOrPart}
                  </h3>

                  {/* Category Indicator */}
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    {categoryIconMap[item.category]}
                    <span>{item.category}</span>
                  </div>

                  {/* Dual-Price Benchmark Display: Wholesale vs. Retail Quote */}
                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
                    {/* Wholesale Cost */}
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 uppercase block font-sans font-medium">
                        Wholesale Cost
                      </span>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {item.maxPriceInr ? (
                          <>
                            ₹{item.priceInr.toLocaleString('en-IN')}{' '}
                            <span className="text-slate-500 text-xs font-normal">–</span>{' '}
                            ₹{item.maxPriceInr.toLocaleString('en-IN')}
                          </>
                        ) : (
                          <>₹{item.priceInr.toLocaleString('en-IN')}</>
                        )}
                      </div>
                    </div>

                    {/* Customer Repair Quote */}
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-emerald-400 uppercase block font-sans font-medium">
                        Customer Quote
                      </span>
                      <div className="text-sm font-bold text-emerald-400 mt-0.5">
                        ₹{retail.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Profit Margin Indicator */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-950/20 border border-emerald-900/60 text-xs text-emerald-300 font-mono">
                    <span className="flex items-center gap-1 font-sans text-[11px]">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Estimated Profit:</span>
                    </span>
                    <span className="font-bold">
                      +₹{profit.toLocaleString('en-IN')}{' '}
                      <span className="text-[10px] text-emerald-400/80">({profitMargin}%)</span>
                    </span>
                  </div>

                  {/* Notes / Caveats */}
                  {item.notes && (
                    <p className="text-[11px] text-slate-400 italic leading-relaxed pt-0.5">
                      • {item.notes}
                    </p>
                  )}
                </div>

                {/* Card Footer: Verified Supplier Reference & Actions */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate flex-1">
                    <Building2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">{item.supplierRef}</span>
                  </div>

                  {/* Actions: WhatsApp Quote, Edit, Delete */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleCopyQuote(item)}
                      className="p-1.5 rounded-lg bg-slate-950 hover:bg-emerald-950 border border-slate-800 hover:border-emerald-700 text-slate-400 hover:text-emerald-400 transition"
                      title="Generate WhatsApp Quote"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleOpenEdit(item)}
                      className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition"
                      title="Edit Part / Price"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    {isCustom && (
                      <button
                        onClick={(e) => handleDeletePart(item.id, e)}
                        className="p-1.5 rounded-lg bg-slate-950 hover:bg-rose-950 border border-slate-800 hover:border-rose-800 text-slate-400 hover:text-rose-400 transition"
                        title="Delete Custom Part"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADD / EDIT CUSTOM PART MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">
                  {editingId ? 'Edit Spare Part & Pricing' : 'Add Custom Spare Part'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePart} className="space-y-3.5 text-xs">
              {/* Model & Part Name */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Model & Part Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formModel}
                  onChange={(e) => setFormModel(e.target.value)}
                  placeholder="e.g. Redmi Note 13 Pro 5G OLED Combo / Vivo Y200 Battery"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Category & Brand */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as PartCategory)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  >
                    {PART_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Brand</label>
                  <select
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  >
                    {BRAND_FILTERS.filter((b) => b !== 'All Brands').map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quality Grade */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">Quality Grade</label>
                <input
                  type="text"
                  value={formQuality}
                  onChange={(e) => setFormQuality(e.target.value)}
                  placeholder="e.g. Original Service Pack / Incell / OLED / Compatible"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Pricing Grid: Wholesale Cost vs Customer Retail Quote */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-300 block mb-1">
                    Wholesale (₹) <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formWholesalePrice}
                    onChange={(e) => setFormWholesalePrice(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Max Range (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={formMaxPrice ?? ''}
                    onChange={(e) =>
                      setFormMaxPrice(e.target.value ? Number(e.target.value) : undefined)
                    }
                    placeholder="Optional"
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="font-semibold text-emerald-400 block mb-1">
                    Retail Quote (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formRetailCharge}
                    onChange={(e) => setFormRetailCharge(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400 font-mono font-bold focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Live Profit Margin Calculation Box */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5 font-sans">
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  <span>Gross Profit Preview:</span>
                </span>
                <span className="font-bold text-emerald-400">
                  ₹{formProfitInr.toLocaleString('en-IN')}{' '}
                  <span className="text-slate-400 font-normal">({formProfitPct}% margin)</span>
                </span>
              </div>

              {/* Supplier Reference */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Supplier / Vendor Reference
                </label>
                <input
                  type="text"
                  value={formSupplier}
                  onChange={(e) => setFormSupplier(e.target.value)}
                  placeholder="e.g. Wolsale / HB Mobile / Local distributor name"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Technician Notes / Warranty
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. Testing warranty only / Requires frame adhesive tape"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Modal Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold transition shadow"
                >
                  {editingId ? 'Update Part' : 'Save to Price List'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
