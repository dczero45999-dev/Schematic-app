import React, { useState, useMemo } from 'react';
import { SparePart, PartCategory, PartQuality, Language } from '../../types';
import { translations, getQualityText } from '../../i18n/translations';
import { saveSpareParts } from '../../utils/storage';
import {
  Search,
  Plus,
  Trash2,
  Edit2,
  TrendingUp,
  Tag,
  Building2,
  ShieldCheck,
  PackageCheck,
  Share2,
} from 'lucide-react';

interface PartsViewProps {
  parts: SparePart[];
  onUpdateParts: (parts: SparePart[]) => void;
  lang: Language;
}

export const PartsView: React.FC<PartsViewProps> = ({ parts, onUpdateParts, lang }) => {
  const t = translations[lang];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedQuality, setSelectedQuality] = useState<string>('all');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartId, setEditingPartId] = useState<string | null>(null);

  // Form states
  const [formModel, setFormModel] = useState('');
  const [formPartName, setFormPartName] = useState('');
  const [formCategory, setFormCategory] = useState<PartCategory>('display');
  const [formQuality, setFormQuality] = useState<PartQuality>('OG');
  const [formSupplier, setFormSupplier] = useState('');
  const [formBuyPrice, setFormBuyPrice] = useState<number>(0);
  const [formCustPrice, setFormCustPrice] = useState<number>(0);
  const [formWarranty, setFormWarranty] = useState('6 Months');
  const [formStock, setFormStock] = useState<SparePart['stockStatus']>('in_stock');
  const [formNotes, setFormNotes] = useState('');

  // Categories list
  const categories: { key: string; label: string }[] = [
    { key: 'all', label: t.allCategories },
    { key: 'display', label: t.catDisplay },
    { key: 'battery', label: t.catBattery },
    { key: 'charging', label: t.catCharging },
    { key: 'ic', label: t.catIC },
    { key: 'camera', label: t.catCamera },
    { key: 'housing', label: t.catHousing },
    { key: 'speaker', label: t.catSpeaker },
  ];

  // Filtered parts
  const filteredParts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return parts.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchQuality = selectedQuality === 'all' || p.quality === selectedQuality;
      if (!matchCat || !matchQuality) return false;
      if (!q) return true;

      return (
        p.model.toLowerCase().includes(q) ||
        p.partName.toLowerCase().includes(q) ||
        p.supplierName.toLowerCase().includes(q) ||
        (p.notes || '').toLowerCase().includes(q)
      );
    });
  }, [parts, selectedCategory, selectedQuality, searchQuery]);

  // Open modal for add
  const handleOpenAdd = () => {
    setEditingPartId(null);
    setFormModel('');
    setFormPartName('');
    setFormCategory('display');
    setFormQuality('OG');
    setFormSupplier('');
    setFormBuyPrice(1500);
    setFormCustPrice(2800);
    setFormWarranty('6 Months Warranty');
    setFormStock('in_stock');
    setFormNotes('');
    setIsModalOpen(true);
  };

  // Open modal for edit
  const handleOpenEdit = (p: SparePart) => {
    setEditingPartId(p.id);
    setFormModel(p.model);
    setFormPartName(p.partName);
    setFormCategory(p.category);
    setFormQuality(p.quality);
    setFormSupplier(p.supplierName);
    setFormBuyPrice(p.buyPrice);
    setFormCustPrice(p.customerPrice);
    setFormWarranty(p.warranty);
    setFormStock(p.stockStatus);
    setFormNotes(p.notes || '');
    setIsModalOpen(true);
  };

  // Save part
  const handleSavePart = () => {
    if (!formPartName.trim() || !formModel.trim()) return;

    if (editingPartId) {
      const nextParts = parts.map((p) => {
        if (p.id !== editingPartId) return p;
        return {
          ...p,
          model: formModel.trim(),
          partName: formPartName.trim(),
          category: formCategory,
          quality: formQuality,
          supplierName: formSupplier.trim() || 'Wholesale Market',
          buyPrice: Number(formBuyPrice) || 0,
          customerPrice: Number(formCustPrice) || 0,
          warranty: formWarranty.trim(),
          stockStatus: formStock,
          notes: formNotes.trim() || undefined,
          updatedAt: new Date().toISOString(),
        };
      });
      onUpdateParts(nextParts);
      saveSpareParts(nextParts);
    } else {
      const newPart: SparePart = {
        id: `part-${Date.now()}`,
        model: formModel.trim(),
        partName: formPartName.trim(),
        category: formCategory,
        quality: formQuality,
        supplierName: formSupplier.trim() || 'Wholesale Market',
        buyPrice: Number(formBuyPrice) || 0,
        customerPrice: Number(formCustPrice) || 0,
        warranty: formWarranty.trim(),
        stockStatus: formStock,
        notes: formNotes.trim() || undefined,
        updatedAt: new Date().toISOString(),
      };
      const nextParts = [newPart, ...parts];
      onUpdateParts(nextParts);
      saveSpareParts(nextParts);
    }

    setIsModalOpen(false);
  };

  // Delete part
  const handleDeletePart = (id: string) => {
    if (!window.confirm(t.confirmDeletePart)) return;
    const nextParts = parts.filter((p) => p.id !== id);
    onUpdateParts(nextParts);
    saveSpareParts(nextParts);
  };

  // Copy quick WhatsApp quote
  const handleShareQuote = (p: SparePart) => {
    const text = `📱 *${p.model} - ${p.partName}*
Quality: ${p.quality} (${getQualityText(p.quality, lang)})
Replacement Price: ₹${p.customerPrice.toLocaleString('en-IN')}
Warranty: ${p.warranty}
Status: In Stock / Ready for installation.`;

    navigator.clipboard.writeText(text);
    alert('Quote copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchParts}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="flex items-center gap-2">
            {parts.length > 0 && (
              <button
                onClick={() => {
                  if (window.confirm(lang === 'ml' ? 'എല്ലാ പാർട്സ് ഡാറ്റയും മായ്ക്കണമെന്ന് ഉറപ്പാണോ?' : 'Are you sure you want to clear all spare parts?')) {
                    onUpdateParts([]);
                    saveSpareParts([]);
                  }
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 text-red-300 rounded-lg text-xs font-semibold transition whitespace-nowrap"
                title={lang === 'ml' ? 'എല്ലാ പാർട്സുകളും മായ്ക്കുക' : 'Clear all spare parts'}
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                <span>{lang === 'ml' ? 'പാർട്സ് മായ്ക്കുക' : 'Clear Parts'}</span>
              </button>
            )}

            <button
              onClick={handleOpenAdd}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold shadow transition whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              {t.addPart}
            </button>
          </div>
        </div>

        {/* Category Pills & Quality Select */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setSelectedCategory(c.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${
                  selectedCategory === c.key
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{t.qualityGrade}:</span>
            <select
              value={selectedQuality}
              onChange={(e) => setSelectedQuality(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Grades</option>
              <option value="OG">OG Original</option>
              <option value="Copy">Copy / AAA</option>
              <option value="Incell">Incell LCD</option>
              <option value="Pulled">Pulled</option>
              <option value="OLED">OLED</option>
              <option value="Refurbished">Refurbished</option>
            </select>
          </div>
        </div>
      </div>

      {/* Parts Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredParts.map((part) => {
          const margin = part.customerPrice - part.buyPrice;
          const marginPercent =
            part.buyPrice > 0 ? Math.round((margin / part.buyPrice) * 100) : 100;

          return (
            <div
              key={part.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg flex flex-col justify-between hover:border-slate-700 transition group"
            >
              <div>
                {/* Header: Model & Quality Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 font-semibold">
                      {part.model}
                    </span>
                    <h3 className="text-base font-bold text-white mt-0.5 leading-snug">
                      {part.partName}
                    </h3>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-wide whitespace-nowrap ${
                      part.quality === 'OG'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : part.quality === 'OLED'
                        ? 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                        : part.quality === 'Incell'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {part.quality}
                  </span>
                </div>

                {/* Supplier & Warranty Info */}
                <div className="mt-3 space-y-1.5 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-500" />
                    <span className="truncate">{part.supplierName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                    <span>{part.warranty}</span>
                  </div>
                  {part.notes && (
                    <p className="text-[11px] text-slate-400 italic pt-1 border-t border-slate-800/60 line-clamp-2">
                      "{part.notes}"
                    </p>
                  )}
                </div>
              </div>

              {/* Price & Margin Calculation Card */}
              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800/80">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      {t.buyPrice}
                    </span>
                    <span className="text-sm font-mono font-semibold text-slate-300">
                      ₹{part.buyPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-cyan-400 block">
                      {t.custPrice}
                    </span>
                    <span className="text-sm font-mono font-bold text-white">
                      ₹{part.customerPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Profit Margin Pill */}
                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-semibold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>
                      Profit: +₹{margin.toLocaleString('en-IN')} ({marginPercent}%)
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleShareQuote(part)}
                      className="p-1.5 text-slate-400 hover:text-emerald-400 rounded transition"
                      title="Share Quote"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleOpenEdit(part)}
                      className="p-1.5 text-slate-400 hover:text-cyan-400 rounded transition"
                      title={t.editPart}
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeletePart(part.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 rounded transition"
                      title={t.deletePart}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredParts.length === 0 && (
          <div className="col-span-full p-12 text-center bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
            No spare parts match your search. Click "+ Add Spare Part" to record rates.
          </div>
        )}
      </div>

      {/* MODAL: Add / Edit Spare Part */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-cyan-400" />
              {editingPartId ? t.editPart : t.addPart}
            </h3>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Device Model *</label>
                  <input
                    type="text"
                    value={formModel}
                    onChange={(e) => setFormModel(e.target.value)}
                    placeholder="e.g. Redmi Note 11"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.category}</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as PartCategory)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="display">Display / Folder</option>
                    <option value="battery">Battery</option>
                    <option value="charging">Charging Flex / CCB</option>
                    <option value="ic">IC / Chipset</option>
                    <option value="camera">Camera</option>
                    <option value="housing">Housing / Body</option>
                    <option value="speaker">Speaker / Mic</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.partName} *</label>
                <input
                  type="text"
                  value={formPartName}
                  onChange={(e) => setFormPartName(e.target.value)}
                  placeholder="e.g. AMOLED Display Combo / Deji High-Capacity Battery"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.qualityGrade}</label>
                  <select
                    value={formQuality}
                    onChange={(e) => setFormQuality(e.target.value as PartQuality)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="OG">OG Original</option>
                    <option value="OLED">OLED / Hard OLED</option>
                    <option value="Incell">Incell LCD</option>
                    <option value="Copy">Copy / AAA</option>
                    <option value="Pulled">Pulled / Dismantled</option>
                    <option value="Refurbished">Refurbished Glass</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.supplierShop}</label>
                  <input
                    type="text"
                    value={formSupplier}
                    onChange={(e) => setFormSupplier(e.target.value)}
                    placeholder="e.g. Penta Wholesale Kochi / Supreme"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.buyPrice} *</label>
                  <input
                    type="number"
                    value={formBuyPrice || ''}
                    onChange={(e) => setFormBuyPrice(Number(e.target.value))}
                    placeholder="e.g. 1500"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.custPrice} *</label>
                  <input
                    type="number"
                    value={formCustPrice || ''}
                    onChange={(e) => setFormCustPrice(Number(e.target.value))}
                    placeholder="e.g. 2800"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.warranty}</label>
                  <input
                    type="text"
                    value={formWarranty}
                    onChange={(e) => setFormWarranty(e.target.value)}
                    placeholder="e.g. 6 Months / Testing Only"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.stock}</label>
                  <select
                    value={formStock}
                    onChange={(e) =>
                      setFormStock(e.target.value as SparePart['stockStatus'])
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="in_stock">In Stock</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                    <option value="order_on_demand">Order on Demand</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Notes / Installation Tips</label>
                <textarea
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  rows={2}
                  placeholder="e.g. Fingerprint IC requires calibration after installation"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSavePart}
                disabled={!formModel.trim() || !formPartName.trim()}
                className="px-4 py-2 text-xs font-medium bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
