import React, { useState, useMemo, useEffect } from 'react';
import { Language, GrModelDirectoryItem } from '../../types';
import {
  getStoredGrModels,
  saveStoredGrModels,
} from '../../data/worldwideGrModelsData';
import {
  Search,
  Globe,
  Smartphone,
  Layers,
  ChevronRight,
  Plus,
  X,
  CheckCircle2,
  Filter,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { BrandBadge } from '../BrandLogos';

interface WorldwideGrDirectoryViewProps {
  lang: Language;
  onSelectModel: (brand: string, modelName: string) => void;
}

export const WorldwideGrDirectoryView: React.FC<WorldwideGrDirectoryViewProps> = ({
  lang,
  onSelectModel,
}) => {
  const isMl = lang === 'ml';

  const [directoryItems, setDirectoryItems] = useState<GrModelDirectoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Android' | 'Keypad'>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  // Load from localStorage / defaults
  useEffect(() => {
    setDirectoryItems(getStoredGrModels());
  }, []);

  // Compute total models count
  const totalModelsCount = useMemo(() => {
    return directoryItems.reduce((acc, item) => acc + item.models.length, 0);
  }, [directoryItems]);

  // Unique list of brands
  const brandsList = useMemo(() => {
    const brandsSet = new Set<string>();
    directoryItems.forEach((item) => {
      if (selectedCategory === 'All' || item.category === selectedCategory) {
        brandsSet.add(item.brand);
      }
    });
    return Array.from(brandsSet);
  }, [directoryItems, selectedCategory]);

  // Filtered directory items
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return directoryItems.filter((item) => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Brand filter
      if (selectedBrand !== 'all' && item.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }

      // Search query
      if (!q) return true;

      const inBrand = item.brand.toLowerCase().includes(q);
      const inSeries = item.series.toLowerCase().includes(q);
      const inModels = item.models.some((m) => m.toLowerCase().includes(q));

      return inBrand || inSeries || inModels;
    });
  }, [directoryItems, selectedCategory, selectedBrand, searchQuery]);

  // Helper to highlight search matches
  const isModelMatched = (modelName: string): boolean => {
    if (!searchQuery.trim()) return false;
    return modelName.toLowerCase().includes(searchQuery.toLowerCase().trim());
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-950/80 border border-teal-800 text-teal-400 shadow">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {isMl
                    ? 'ലോകവ്യാപക ഫോൺ മോഡൽ ഡയറക്ടറി (Worldwide Model Directory)'
                    : 'Worldwide Phone Models Directory'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800 font-bold uppercase">
                  {totalModelsCount}+ Models
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'ആൻഡ്രോയിഡ് & കീപാഡ് ഫോണുകളുടെ ആഗോള ലിസ്റ്റ്. മോഡൽ തിരഞ്ഞെടുത്ത് ഡയോഡ് വാല്യൂകൾ പരിശോധിക്കാം.'
                  : 'Global smartphone & keypad database. Select any model to open or benchmark live diode readings.'}
              </p>
            </div>
          </div>

          {/* Category Tabs: All, Android, Keypad */}
          <div className="flex items-center p-1 bg-slate-900 border border-slate-800 rounded-lg self-start sm:self-auto">
            {(['All', 'Android', 'Keypad'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedBrand('all');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                  selectedCategory === cat
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat === 'All'
                  ? isMl ? 'എല്ലാം' : 'All'
                  : cat === 'Android'
                  ? 'Android'
                  : isMl ? 'കീപാഡ്' : 'Keypad'}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar & Stats */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isMl
                  ? 'മോഡൽ അല്ലെങ്കിൽ സീരീസ് തിരയുക (e.g. S24, Note 11, Poco X3, Nord, 1100)...'
                  : 'Search model or series (e.g. S24, Note 11, Poco X3, Nord, 1100)...'
              }
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-8 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition font-sans"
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

          <div className="text-xs text-slate-400 font-mono flex items-center gap-1.5 self-end sm:self-auto">
            <span>{filteredItems.length} {isMl ? 'സീരീസ്' : 'series groups'}</span>
            <span>•</span>
            <span className="text-teal-400 font-bold">
              {filteredItems.reduce((acc, i) => acc + i.models.length, 0)} {isMl ? 'മോഡലുകൾ' : 'models'}
            </span>
          </div>
        </div>

        {/* Brand Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-800/60 scrollbar-none">
          <button
            onClick={() => setSelectedBrand('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap border transition ${
              selectedBrand === 'all'
                ? 'bg-teal-950 text-teal-300 border-teal-700 shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800'
            }`}
          >
            {isMl ? 'എല്ലാ ബ്രാൻഡുകളും' : 'All Brands'}
          </button>

          {brandsList.map((brandName) => (
            <button
              key={brandName}
              onClick={() => setSelectedBrand(brandName)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap border transition flex items-center gap-1.5 ${
                selectedBrand.toLowerCase() === brandName.toLowerCase()
                  ? 'bg-teal-950 text-teal-300 border-teal-700 shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              <BrandBadge brand={brandName} className="w-3 h-3" />
              <span>{brandName}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid of Series Cards */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-xs space-y-2">
            <Globe className="w-8 h-8 text-slate-600 mx-auto" />
            <p>
              {isMl
                ? 'തിരഞ്ഞെടുത്ത ഫിൽട്ടറിൽ മോഡലുകൾ ഒന്നും കണ്ടെത്തിയില്ല.'
                : 'No phone models matched your search or brand filter.'}
            </p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-lg space-y-3 hover:border-slate-700 transition"
            >
              {/* Card Header: Brand, Series Name & Category */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-teal-400">
                    <BrandBadge brand={item.brand} className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <span>{item.series}</span>
                      <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {item.models.length} models
                      </span>
                    </h4>
                    <span className="text-[11px] text-teal-400 font-medium">
                      {item.brand}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded self-start sm:self-auto font-bold uppercase tracking-wider ${
                    item.category === 'Android'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : 'bg-teal-950 text-teal-300 border border-teal-800'
                  }`}
                >
                  {item.category}
                </span>
              </div>

              {/* Models Chips Grid */}
              <div className="flex flex-wrap gap-1.5">
                {item.models.map((modelName) => {
                  const isMatched = isModelMatched(modelName);

                  return (
                    <button
                      key={modelName}
                      onClick={() => onSelectModel(item.brand, modelName)}
                      className={`group px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition flex items-center gap-1.5 ${
                        isMatched
                          ? 'bg-teal-950 text-teal-200 border-teal-500 ring-1 ring-teal-500 shadow-sm'
                          : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-teal-500/70 hover:bg-slate-850'
                      }`}
                      title={isMl ? `${modelName} തുറക്കുക` : `Open diode readings for ${modelName}`}
                    >
                      <span>{modelName}</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-teal-400 group-hover:translate-x-0.5 transition" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
