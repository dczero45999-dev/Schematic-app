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
  CheckCircle2,
  Sparkles,
  Tag,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';

interface UniversalListViewProps {
  lang: Language;
}

export const UniversalListView: React.FC<UniversalListViewProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  const [entries, setEntries] = useState<UniversalEntry[]>([]);
  const [activeFolder, setActiveFolder] = useState<UniversalFolderId>('combo');
  const [searchQuery, setSearchQuery] = useState('');

  // Form Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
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

  // Filter entries by active folder & search query
  const filteredEntries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const cleanQ = q.replace(/[^a-z0-9]/g, '');
    return entries.filter((item) => {
      if (item.folderId !== activeFolder) return false;
      if (!q) return true;
      const combined = `${item.groupCode} ${item.compatibleModels} ${item.notes || ''} ${item.price}`.toLowerCase();
      if (combined.includes(q)) return true;
      if (cleanQ.length >= 2) {
        const cleanCombined = combined.replace(/[^a-z0-9]/g, '');
        if (cleanCombined.includes(cleanQ)) return true;
      }
      return false;
    });
  }, [entries, activeFolder, searchQuery]);

  // Open modal for Create
  const handleOpenCreateModal = () => {
    setEditingEntryId(null);
    setFormGroupCode('');
    setFormCompatibleModels('');
    setFormPrice('');
    setFormNotes('');
    setIsModalOpen(true);
  };

  // Open modal for Edit
  const handleOpenEditModal = (entry: UniversalEntry) => {
    setEditingEntryId(entry.id);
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

    const parsedPrice = typeof formPrice === 'number' ? formPrice : 0;

    if (editingEntryId) {
      // Edit
      const updated = entries.map((item) => {
        if (item.id !== editingEntryId) return item;
        return {
          ...item,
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
      isMl ? 'ഈ എൻട്രി നീക്കം ചെയ്യണമെന്ന് ഉറപ്പാണോ?' : 'Are you sure you want to delete this universal entry?'
    );
    if (!confirmed) return;
    const updated = entries.filter((e) => e.id !== id);
    updateEntriesAndStorage(updated);
  };

  const activeFolderMeta = folders.find((f) => f.id === activeFolder) || folders[0];

  return (
    <div className="space-y-5">
      {/* Top Banner Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-400">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <span>{isMl ? 'യൂണിവേഴ്സൽ ലിസ്റ്റ് (Universal Matching List)' : 'Universal Cross-Compatibility List'}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 uppercase font-bold">
                  8 Folders
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'ഒരേ പാർട്സ് പരസ്പരം മാറാവുന്ന ഫോണുകളുടെ ലിസ്റ്റ് (കോംബോ, ബാറ്ററി, കണക്ടർ, ഫ്രെയിം, ഫ്ലെക്സ്, സബ്-ബോർഡ്)'
                  : 'Master cross-model compatibility database for screens, batteries, connectors, frames, flexes & subboards'}
              </p>
            </div>
          </div>

          <button
            onClick={handleOpenCreateModal}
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
                onClick={() => {
                  setActiveFolder(f.id);
                  setSearchQuery('');
                }}
                className={`flex flex-col items-start p-2.5 rounded-xl border transition text-left group ${
                  isActive
                    ? 'bg-slate-800/90 border-cyan-500/80 shadow-md ring-1 ring-cyan-500/30'
                    : 'bg-slate-950/80 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  {f.icon}
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' : 'bg-slate-900 text-slate-400'
                  }`}>
                    {folderCount}
                  </span>
                </div>
                <span className={`text-[11px] font-bold truncate w-full ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                  {isMl ? f.labelMl : f.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Folder Header & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2">
          {activeFolderMeta.icon}
          <h3 className="text-sm sm:text-base font-bold text-white">
            {isMl ? activeFolderMeta.labelMl : activeFolderMeta.labelEn}
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            ({filteredEntries.length} {isMl ? 'എണ്ണം' : 'items'})
          </span>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isMl ? 'ഗ്രൂപ്പ് കോഡ്, മോഡൽ, കുറിപ്പ് തിരയുക...' : 'Search group code, models, notes...'}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>
      </div>

      {/* Entries List / Cards */}
      <div className="space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-xs space-y-3">
            <Folder className="w-8 h-8 text-slate-600 mx-auto" />
            <p>{isMl ? 'ഈ ഫോൾഡറിൽ എൻട്രികൾ ഒന്നും കണ്ടെത്തിയില്ല.' : 'No entries found in this folder.'}</p>
            <button
              onClick={handleOpenCreateModal}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
            >
              {isMl ? '+ ആദ്യ എൻട്രി ചേർക്കുക' : '+ Add First Entry'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredEntries.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 space-y-3 shadow-lg transition flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  {/* Top Bar: Group Code & Price */}
                  <div className="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-2">
                    <div>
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
                      {isMl ? 'യോജിക്കുന്ന മോഡലുകൾ (Compatible Models):' : 'Compatible Models:'}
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
                  <span>ID: {item.id}</span>
                  <span>{new Date(item.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Entry Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-lg p-5 space-y-4 shadow-2xl relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <Folder className="w-4 h-4 text-cyan-400" />
                <span>
                  {editingEntryId
                    ? isMl ? 'എൻട്രി എഡിറ്റ് ചെയ്യുക' : 'Edit Universal Entry'
                    : isMl ? '+ പുതിയ യൂണിവേഴ്സൽ എൻട്രി' : '+ Add Universal Entry'}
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
              {/* Folder indicator */}
              <div>
                <label className="text-slate-400 block font-semibold mb-1">
                  {isMl ? 'ഫോൾഡർ:' : 'Target Folder:'}
                </label>
                <div className="p-2 rounded bg-slate-950 border border-slate-800 font-mono text-cyan-300 font-bold flex items-center gap-2">
                  {activeFolderMeta.icon}
                  <span>{isMl ? activeFolderMeta.labelMl : activeFolderMeta.labelEn}</span>
                </div>
              </div>

              {/* Group Code */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl ? 'ഗ്രൂപ്പ് കോഡ് / പാർട്ട് കോഡ് (Group Code):' : 'Group Code / Part Number:'} *
                </label>
                <input
                  type="text"
                  required
                  value={formGroupCode}
                  onChange={(e) => setFormGroupCode(e.target.value)}
                  placeholder="e.g. BN-56, REALME-6-SERIES, BL-5C, FPC-34P..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Compatible Models */}
              <div>
                <label className="text-slate-300 block font-semibold mb-1">
                  {isMl ? 'യോജിക്കുന്ന മോഡലുകൾ (Compatible Models):' : 'Compatible Phone Models:'} *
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
                  onChange={(e) => setFormPrice(e.target.value ? Number(e.target.value) : '')}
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
