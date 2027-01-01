import React, { useState, useRef, useMemo } from 'react';
import {
  DeviceBoard,
  BoardConnector,
  PinEntry,
  PlatformType,
  Language,
} from '../../types';
import { translations } from '../../i18n/translations';
import { evaluateDiodeReading, saveBoards } from '../../utils/storage';
import { compressImage } from '../../utils/imageCompressor';
import { BlockDiagram } from './BlockDiagram';
import { BoardViews } from './BoardViews';
import {
  AndroidLogo,
  BrandBadge,
  SamsungLogo,
  XiaomiLogo,
  VivoLogo,
  OnePlusLogo,
  MotorolaLogo,
  PixelLogo,
} from '../BrandLogos';
import {
  Search,
  Plus,
  Camera,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Eye,
  Cpu,
  Layers,
  ChevronRight,
  Info,
  Activity,
  Smartphone,
  Share2,
  Folder,
  Globe,
} from 'lucide-react';
import { UniversalListView } from '../UniversalList/UniversalListView';
import { NormalVsFaultGrTable } from './NormalVsFaultGrTable';
import { WorldwideGrDirectoryView } from './WorldwideGrDirectoryView';
import { createStandardConnectors, generateStandardComboPins } from '../../data/modelDirectory';

interface DiodeViewProps {
  boards: DeviceBoard[];
  onUpdateBoards: (newBoards: DeviceBoard[]) => void;
  lang: Language;
  onOpenLightbox: (imageUrl: string, title?: string) => void;
}

export const DiodeView: React.FC<DiodeViewProps> = ({
  boards,
  onUpdateBoards,
  lang,
  onOpenLightbox,
}) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  // Platform selection: 'android' | 'all'
  const [selectedPlatform, setSelectedPlatform] = useState<'android' | 'all'>('all');
  const [selectedBrandGroup, setSelectedBrandGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // View mode inside selected board: 'pinouts' | 'boardview' | 'diagram' | 'reference' | 'universal' | 'worldwide'
  const [viewMode, setViewMode] = useState<
    'pinouts' | 'boardview' | 'diagram' | 'reference' | 'universal' | 'worldwide'
  >('pinouts');

  const [selectedBoardId, setSelectedBoardId] = useState<string>(boards[0]?.id || '');
  const [selectedConnectorId, setSelectedConnectorId] = useState<string>('');

  // Handle model selected from Worldwide GR Directory
  const handleSelectWorldwideModel = (brand: string, modelName: string) => {
    const q = modelName.toLowerCase().trim();
    // 1. Try to find an exact or partial matching board
    const matched = boards.find(
      (b) =>
        b.model.toLowerCase() === q ||
        b.model.toLowerCase().includes(q) ||
        (b.subModels && b.subModels.some((sm) => sm.toLowerCase().includes(q)))
    );

    if (matched) {
      setSelectedBoardId(matched.id);
      setViewMode('pinouts');
      return;
    }

    // 2. If not preloaded, create a standard board for this model
    const cleanBrand = brand.includes('/') ? brand.split('/')[0].trim() : brand;
    const newBoard: DeviceBoard = {
      id: `board-ww-${Date.now()}`,
      platform: 'android',
      brand: cleanBrand,
      brandGroup: brand,
      model: modelName,
      boardNumber: `${brand} Standard PCBA`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      photos: [],
      connectors: createStandardConnectors('android', modelName),
      comboPins: generateStandardComboPins('android', false),
    };

    onUpdateBoards([newBoard, ...boards]);
    setSelectedBoardId(newBoard.id);
    setViewMode('pinouts');
  };

  // Modals
  const [showAddModelModal, setShowAddModelModal] = useState(false);
  const [showAddConnectorModal, setShowAddConnectorModal] = useState(false);
  const [showAddPinModal, setShowAddPinModal] = useState(false);

  // Form states for Add Model
  const [newModelPlatform, setNewModelPlatform] = useState<PlatformType>('android');
  const [newModelBrand, setNewModelBrand] = useState('Samsung');
  const [newModelName, setNewModelName] = useState('');
  const [newModelBoardCode, setNewModelBoardCode] = useState('');

  // Form states for Connector & Pin
  const [newConnectorName, setNewConnectorName] = useState('');
  const [newConnectorType, setNewConnectorType] = useState<BoardConnector['type']>('fpc');
  const [newConnectorNote, setNewConnectorNote] = useState('');

  const [newPinNum, setNewPinNum] = useState('');
  const [newRailName, setNewRailName] = useState('');
  const [newExpectedGR, setNewExpectedGR] = useState('');
  const [newPinNotes, setNewPinNotes] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [targetPhotoContext, setTargetPhotoContext] = useState<{
    boardId: string;
    connectorId?: string;
  } | null>(null);

  // Platform counter
  const androidCount = useMemo(() => boards.filter((b) => b.platform === 'android').length, [boards]);

  // Android Brand Groups list
  const androidBrandGroups = [
    { key: 'all', label: 'All Brands', icon: <AndroidLogo className="w-3.5 h-3.5" /> },
    { key: 'Samsung', label: 'Samsung', icon: <SamsungLogo className="w-4 h-3" /> },
    { key: 'Xiaomi / Redmi / POCO', label: 'Xiaomi / Redmi / POCO', icon: <XiaomiLogo className="w-3.5 h-3.5" /> },
    { key: 'Vivo / iQOO', label: 'Vivo / iQOO', icon: <VivoLogo className="w-4 h-3" /> },
    { key: 'Oppo / Realme / OnePlus', label: 'Oppo / Realme / OnePlus', icon: <OnePlusLogo className="w-3.5 h-3.5" /> },
    { key: 'Motorola / Google Pixel / Nothing / Infinix / Tecno', label: 'Moto / Pixel / Others', icon: <MotorolaLogo className="w-3.5 h-3.5" /> },
  ];

  // Filtered boards based on Platform, Brand Group, and Search Query
  const filteredBoards = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const seenIds = new Set<string>();

    return boards.filter((b) => {
      if (!b || !b.id) return false;
      if (seenIds.has(b.id)) return false;
      seenIds.add(b.id);

      // 1. Platform Filter
      if (selectedPlatform === 'android' && b.platform !== 'android') return false;

      // 2. Brand Group Filter
      if (selectedBrandGroup !== 'all') {
        if (b.brandGroup !== selectedBrandGroup && !b.brand.toLowerCase().includes(selectedBrandGroup.toLowerCase())) {
          return false;
        }
      }

      // 3. Search query
      if (!q) return true;
      const inModel = b.model.toLowerCase().includes(q);
      const inBrand = b.brand.toLowerCase().includes(q);
      const inCode = (b.boardNumber || '').toLowerCase().includes(q);
      const inRail = b.connectors.some((c) =>
        c.pins.some((p) => p.railName.toLowerCase().includes(q) || p.pinNumber.includes(q))
      );
      const inConn = b.connectors.some((c) => c.name.toLowerCase().includes(q));

      return inModel || inBrand || inCode || inRail || inConn;
    });
  }, [boards, selectedPlatform, selectedBrandGroup, searchQuery]);

  // Active board
  const activeBoard = useMemo(() => {
    return boards.find((b) => b.id === selectedBoardId) || filteredBoards[0] || boards[0];
  }, [boards, selectedBoardId, filteredBoards]);

  // Active connector
  const activeConnector = useMemo(() => {
    if (!activeBoard || !activeBoard.connectors.length) return null;
    return (
      activeBoard.connectors.find((c) => c.id === selectedConnectorId) ||
      activeBoard.connectors[0]
    );
  }, [activeBoard, selectedConnectorId]);

  // Update measured reading live
  const handleUpdateMeasured = (pinId: string, measuredVal: string) => {
    if (!activeBoard || !activeConnector) return;

    const updatedBoards = boards.map((b) => {
      if (b.id !== activeBoard.id) return b;
      return {
        ...b,
        updatedAt: new Date().toISOString(),
        connectors: b.connectors.map((c) => {
          if (c.id !== activeConnector.id) return c;
          return {
            ...c,
            pins: c.pins.map((p) => {
              if (p.id !== pinId) return p;
              return { ...p, measuredGR: measuredVal };
            }),
          };
        }),
      };
    });

    onUpdateBoards(updatedBoards);
    saveBoards(updatedBoards);
  };

  // Add Custom Model
  const handleSaveModel = () => {
    if (!newModelName.trim()) return;

    const chargingPins = [
      { id: `p-${Date.now()}-1`, pinNumber: '1-3', railName: 'VBUS_5V_IN', expectedGR: '0.560', notes: 'Type-C 5V-9V VBUS line' },
      { id: `p-${Date.now()}-2`, pinNumber: '5', railName: 'USB_DP (D+)', expectedGR: '0.640', notes: 'USB 2.0 Data Positive' },
      { id: `p-${Date.now()}-3`, pinNumber: '6', railName: 'USB_DM (D-)', expectedGR: '0.640', notes: 'USB 2.0 Data Negative' },
      { id: `p-${Date.now()}-4`, pinNumber: '8', railName: 'CC1_CONFIG', expectedGR: '0.590', notes: 'Type-C CC1 channel' },
      { id: `p-${Date.now()}-5`, pinNumber: '9', railName: 'CC2_CONFIG', expectedGR: '0.590', notes: 'Type-C CC2 channel' },
      { id: `p-${Date.now()}-6`, pinNumber: '12', railName: 'GND', expectedGR: '0.000', notes: 'Ground' },
    ];

    const displayPins = [
      { id: `p-${Date.now()}-10`, pinNumber: '2', railName: 'VDD_1V8_IO', expectedGR: '0.410', notes: '1.8V digital logic supply' },
      { id: `p-${Date.now()}-11`, pinNumber: '4', railName: 'VDD_3V0 / ELVDD_4V6', expectedGR: '0.540', notes: 'Display driver positive supply' },
      { id: `p-${Date.now()}-12`, pinNumber: '6', railName: 'ELVSS_-4V4', expectedGR: '0.585', notes: 'Display negative bias supply' },
      { id: `p-${Date.now()}-13`, pinNumber: '8', railName: 'MIPI_DSI_CLK_P', expectedGR: '0.380', notes: 'MIPI high-speed clock +' },
      { id: `p-${Date.now()}-14`, pinNumber: '9', railName: 'MIPI_DSI_CLK_N', expectedGR: '0.380', notes: 'MIPI high-speed clock -' },
      { id: `p-${Date.now()}-15`, pinNumber: '11', railName: 'TOUCH_I2C_SDA', expectedGR: '0.620', notes: 'Touchscreen I2C data bus' },
      { id: `p-${Date.now()}-16`, pinNumber: '12', railName: 'TOUCH_I2C_SCL', expectedGR: '0.620', notes: 'Touchscreen I2C clock bus' },
      { id: `p-${Date.now()}-17`, pinNumber: '15', railName: 'GND', expectedGR: '0.000', notes: 'Chassis ground' },
    ];

    const newBoard: DeviceBoard = {
      id: `board-${Date.now()}`,
      platform: newModelPlatform,
      brand: newModelBrand,
      brandGroup: newModelBrand,
      model: newModelName.trim(),
      boardNumber: newModelBoardCode.trim() || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      photos: [],
      connectors: [
        {
          id: `conn-${Date.now()}-1`,
          name: 'USB-C Charging & Sub-board FPC',
          type: 'sub_board',
          schematicNote: 'Measure in Diode Mode. Red probe on GND, Black probe on pin.',
          photos: [],
          pins: chargingPins,
        },
        {
          id: `conn-${Date.now()}-2`,
          name: 'Display & Touchscreen FPC Connector',
          type: 'fpc',
          schematicNote: 'Inspect for loose solder joints or blown filters under microscope.',
          photos: [],
          pins: displayPins,
        },
      ],
    };

    const nextBoards = [newBoard, ...boards];
    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
    setSelectedBoardId(newBoard.id);
    setSelectedConnectorId(newBoard.connectors[0].id);
    setShowAddModelModal(false);
    setNewModelName('');
    setNewModelBoardCode('');
  };

  // Delete device
  const handleDeleteDevice = (boardId: string) => {
    if (!window.confirm(t.confirmDeleteDevice)) return;
    const nextBoards = boards.filter((b) => b.id !== boardId);
    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
    if (nextBoards.length > 0) {
      setSelectedBoardId(nextBoards[0].id);
    }
  };

  // Add connector
  const handleSaveConnector = () => {
    if (!activeBoard || !newConnectorName.trim()) return;
    const newConn: BoardConnector = {
      id: `conn-${Date.now()}`,
      name: newConnectorName.trim(),
      type: newConnectorType,
      schematicNote: newConnectorNote.trim() || undefined,
      photos: [],
      pins: [
        { id: `p-${Date.now()}-1`, pinNumber: '1', railName: 'GND', expectedGR: '0.000', notes: 'Ground' },
        { id: `p-${Date.now()}-2`, pinNumber: '2', railName: 'VBUS_5V / POWER', expectedGR: '0.520', notes: 'Power input' },
      ],
    };

    const nextBoards = boards.map((b) => {
      if (b.id !== activeBoard.id) return b;
      return {
        ...b,
        updatedAt: new Date().toISOString(),
        connectors: [...b.connectors, newConn],
      };
    });

    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
    setSelectedConnectorId(newConn.id);
    setShowAddConnectorModal(false);
    setNewConnectorName('');
    setNewConnectorNote('');
  };

  // Delete connector
  const handleDeleteConnector = (connId: string) => {
    if (!activeBoard) return;
    if (activeBoard.connectors.length <= 1) {
      alert('A board must have at least one connector or IC pinout table.');
      return;
    }
    const nextBoards = boards.map((b) => {
      if (b.id !== activeBoard.id) return b;
      const filtered = b.connectors.filter((c) => c.id !== connId);
      return { ...b, connectors: filtered };
    });
    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
  };

  // Add pin
  const handleSavePin = () => {
    if (!activeBoard || !activeConnector || !newRailName.trim()) return;
    const newPin: PinEntry = {
      id: `pin-${Date.now()}`,
      pinNumber: newPinNum.trim() || `${activeConnector.pins.length + 1}`,
      railName: newRailName.trim().toUpperCase(),
      expectedGR: newExpectedGR.trim() || '0.450',
      notes: newPinNotes.trim() || undefined,
    };

    const nextBoards = boards.map((b) => {
      if (b.id !== activeBoard.id) return b;
      return {
        ...b,
        updatedAt: new Date().toISOString(),
        connectors: b.connectors.map((c) => {
          if (c.id !== activeConnector.id) return c;
          return {
            ...c,
            pins: [...c.pins, newPin],
          };
        }),
      };
    });

    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
    setShowAddPinModal(false);
    setNewPinNum('');
    setNewRailName('');
    setNewExpectedGR('');
    setNewPinNotes('');
  };

  // Delete pin
  const handleDeletePin = (pinId: string) => {
    if (!activeBoard || !activeConnector) return;
    const nextBoards = boards.map((b) => {
      if (b.id !== activeBoard.id) return b;
      return {
        ...b,
        updatedAt: new Date().toISOString(),
        connectors: b.connectors.map((c) => {
          if (c.id !== activeConnector.id) return c;
          return {
            ...c,
            pins: c.pins.filter((p) => p.id !== pinId),
          };
        }),
      };
    });
    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
  };

  // Photo Attachment
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !files[0] || !targetPhotoContext) return;

    try {
      const base64 = await compressImage(files[0], 800, 0.65);
      const { boardId, connectorId } = targetPhotoContext;

      const nextBoards = boards.map((b) => {
        if (b.id !== boardId) return b;

        if (connectorId) {
          return {
            ...b,
            connectors: b.connectors.map((c) => {
              if (c.id !== connectorId) return c;
              return {
                ...c,
                photos: [...(c.photos || []), base64],
              };
            }),
          };
        } else {
          return {
            ...b,
            photos: [...(b.photos || []), base64],
          };
        }
      });

      onUpdateBoards(nextBoards);
      saveBoards(nextBoards);
    } catch (err) {
      console.error('Image compression failed', err);
      alert('Could not attach image.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
    }
  };

  const triggerUpload = (boardId: string, connectorId?: string, isCamera = false) => {
    setTargetPhotoContext({ boardId, connectorId });
    if (isCamera && cameraInputRef.current) {
      cameraInputRef.current.click();
    } else if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const removePhoto = (boardId: string, connectorId: string | undefined, photoIndex: number) => {
    const nextBoards = boards.map((b) => {
      if (b.id !== boardId) return b;
      if (connectorId) {
        return {
          ...b,
          connectors: b.connectors.map((c) => {
            if (c.id !== connectorId) return c;
            const updated = [...(c.photos || [])];
            updated.splice(photoIndex, 1);
            return { ...c, photos: updated };
          }),
        };
      } else {
        const updated = [...(b.photos || [])];
        updated.splice(photoIndex, 1);
        return { ...b, photos: updated };
      }
    });
    onUpdateBoards(nextBoards);
    saveBoards(nextBoards);
  };

  return (
    <div className="space-y-6">
      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        capture="environment"
        className="hidden"
      />

      {/* TOP BAR: Brand Filter & Search & Add Custom Model */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
        {/* Top Tier: Platform Badges & Actions */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Platform Tabs with Logos & Worldwide Directory Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('pinouts')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition shadow-sm ${
                viewMode !== 'worldwide'
                  ? 'bg-slate-800 text-emerald-400 border-slate-700'
                  : 'bg-slate-950 text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              <AndroidLogo className="w-4 h-4 text-emerald-400" />
              <span>Android & Keypad</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-900 text-slate-400">
                {boards.length}
              </span>
            </button>

            <button
              onClick={() => setViewMode('worldwide')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition shadow-sm ${
                viewMode === 'worldwide'
                  ? 'bg-teal-950 text-teal-300 border-teal-600 ring-1 ring-teal-500'
                  : 'bg-slate-950 hover:bg-slate-800 text-teal-400 border-slate-800'
              }`}
              title={isMl ? '1,200+ ആഗോള ഫോൺ മോഡലുകൾ' : 'Browse 1,200+ Worldwide Models Directory'}
            >
              <Globe className="w-4 h-4 text-teal-400" />
              <span>1,200+ Worldwide Models</span>
            </button>
          </div>

          {/* Quick Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model, chipset, rail (e.g. S24, Note 11, VDD_MAIN)..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          {/* Add Custom Model Button */}
          <button
            onClick={() => setShowAddModelModal(true)}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg shadow whitespace-nowrap transition"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addCustomModel}</span>
          </button>
        </div>

        {/* Android Brand Group Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-800/80">
          {androidBrandGroups.map((group) => {
            const isGroupActive = selectedBrandGroup === group.key;

            return (
              <button
                key={group.key}
                onClick={() => setSelectedBrandGroup(group.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${
                  isGroupActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {group.icon}
                <span>{group.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Layout: Model Directory Directory (4 cols) + Active Model Workstation (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Models Column (4 cols) */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 px-1 uppercase tracking-wider">
            <span>
              {t.selectDevice} ({filteredBoards.length})
            </span>
            <span className="text-[11px] font-mono text-cyan-400">
              {activeBoard?.brand}
            </span>
          </div>

          <div className="space-y-1.5 max-h-[700px] overflow-y-auto pr-1">
            {filteredBoards.map((board, idx) => {
              const isSelected = activeBoard?.id === board.id;
              const totalPins = board.connectors.reduce((acc, c) => acc + c.pins.length, 0);

              return (
                <div
                  key={`${board.id}-${idx}`}
                  onClick={() => {
                    setSelectedBoardId(board.id);
                    if (board.connectors[0]) {
                      setSelectedConnectorId(board.connectors[0].id);
                    }
                  }}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between group ${
                    isSelected
                      ? 'bg-slate-800/95 border-cyan-500/70 shadow-lg ring-1 ring-cyan-500/30'
                      : 'bg-slate-900/60 border-slate-800 hover:bg-slate-850 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 flex-shrink-0 text-slate-300">
                      <BrandBadge brand={board.brand} className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                          {board.brand}
                        </span>
                        {board.boardNumber && (
                          <span className="text-[10px] text-slate-400 font-mono truncate">
                            · {board.boardNumber}
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-xs text-slate-100 truncate mt-0.5">
                        {board.model}
                      </h4>
                      {board.parentModelName && (
                        <div className="text-[9px] font-mono text-cyan-300 mt-0.5 truncate">
                          ↳ Sub of {board.parentModelName}
                        </div>
                      )}
                      {board.subModels && board.subModels.length > 0 && (
                        <div className="text-[9px] font-mono text-purple-300 mt-0.5 truncate">
                          ↳ Parent for {board.subModels.join(', ')}
                        </div>
                      )}
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {board.connectors.length} connectors · {totalPins} pins
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 pl-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDevice(board.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 text-slate-500 transition"
                      title={t.deleteDevice}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <ChevronRight
                      className={`w-4 h-4 transition ${
                        isSelected ? 'text-cyan-400 translate-x-0.5' : 'text-slate-600'
                      }`}
                    />
                  </div>
                </div>
              );
            })}

            {filteredBoards.length === 0 && (
              <div className="p-8 text-center bg-slate-900/60 rounded-xl border border-slate-800 text-slate-400 text-xs">
                {t.noDevicesFound}
              </div>
            )}
          </div>
        </div>

        {/* Right Active Device Workstation (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {activeBoard ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              {/* Header Banner */}
              <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-b border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 shadow">
                      <BrandBadge brand={activeBoard.brand} className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[11px] font-mono bg-cyan-950/70 border border-cyan-800/80 text-cyan-300 rounded font-semibold uppercase">
                          {activeBoard.brand}
                        </span>
                        {activeBoard.boardNumber && (
                          <span className="text-xs font-mono text-slate-400">
                            {activeBoard.boardNumber}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
                        {activeBoard.model}
                      </h2>
                    </div>
                  </div>

                  {/* View Mode Toggle: Pinouts vs Board View vs Interactive Block Diagram */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center p-0.5 bg-slate-950 rounded-lg border border-slate-800">
                      <button
                        onClick={() => setViewMode('pinouts')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                          viewMode === 'pinouts'
                            ? 'bg-slate-800 text-cyan-300 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{t.viewPinouts}</span>
                      </button>
                      <button
                        onClick={() => setViewMode('boardview')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                          viewMode === 'boardview'
                            ? 'bg-slate-800 text-purple-400 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{t.boardViewTab}</span>
                      </button>
                      <button
                        onClick={() => setViewMode('diagram')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                          viewMode === 'diagram'
                            ? 'bg-slate-800 text-emerald-400 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Activity className="w-3.5 h-3.5" />
                        <span>{t.viewBlockDiagram}</span>
                      </button>
                      <button
                        onClick={() => setViewMode('reference')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                          viewMode === 'reference'
                            ? 'bg-slate-800 text-rose-400 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Activity className="w-3.5 h-3.5" />
                        <span>{isMl ? 'നോർമൽ vs ഫോൾട്ട് GR' : 'Normal vs Fault GR'}</span>
                      </button>
                      <button
                        onClick={() => setViewMode('universal')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                          viewMode === 'universal'
                            ? 'bg-slate-800 text-amber-300 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Folder className="w-3.5 h-3.5" />
                        <span>{isMl ? 'യൂണിവേഴ്സൽ ലിസ്റ്റ്' : 'Universal List'}</span>
                      </button>
                      <button
                        onClick={() => setViewMode('worldwide')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                          viewMode === 'worldwide'
                            ? 'bg-slate-800 text-teal-300 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{isMl ? 'ഡയറക്ടറി' : 'Worldwide Directory'}</span>
                      </button>
                    </div>

                    {/* Camera snapshot button */}
                    <button
                      onClick={() => triggerUpload(activeBoard.id, undefined, true)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 transition"
                      title={t.takePhoto}
                    >
                      <Camera className="w-4 h-4 text-cyan-400" />
                    </button>
                  </div>
                </div>

                {/* Attached Microscope Photos Bar */}
                {activeBoard.photos && activeBoard.photos.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800/80">
                    <span className="text-xs text-slate-400 font-medium block mb-2">
                      {t.microscopePhotos} ({activeBoard.photos.length}):
                    </span>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {activeBoard.photos.map((photo, idx) => (
                        <div
                          key={idx}
                          className="relative group w-20 h-20 rounded-lg overflow-hidden border border-slate-700 bg-black flex-shrink-0 cursor-pointer shadow"
                        >
                          <img
                            src={photo}
                            alt="Microscopic pinout"
                            className="w-full h-full object-cover group-hover:scale-105 transition"
                            onClick={() =>
                              onOpenLightbox(photo, `${activeBoard.model} - Microscope Photo #${idx + 1}`)
                            }
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removePhoto(activeBoard.id, undefined, idx);
                            }}
                            className="absolute top-1 right-1 p-1 bg-red-600/90 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* View 1: Schematic Block Diagram Mode */}
              {viewMode === 'diagram' && (
                <div className="p-4 sm:p-5">
                  <BlockDiagram
                    platform={activeBoard.platform || 'android'}
                    lang={lang}
                  />
                </div>
              )}

              {/* View 2: Board View & Interactive Bitmap Mode */}
              {viewMode === 'boardview' && (
                <div className="p-4 sm:p-5">
                  <BoardViews
                    device={activeBoard}
                    lang={lang}
                    onOpenLightbox={onOpenLightbox}
                    onUpdateDevice={(updatedBoard) => {
                      const nextBoards = boards.map((b) => (b.id === updatedBoard.id ? updatedBoard : b));
                      onUpdateBoards(nextBoards);
                      saveBoards(nextBoards);
                    }}
                    onSelectModelByName={(modelName) => {
                      const match = boards.find(
                        (b) =>
                          b.model.toLowerCase() === modelName.toLowerCase() ||
                          b.model.toLowerCase().includes(modelName.toLowerCase()) ||
                          modelName.toLowerCase().includes(b.model.toLowerCase())
                      );
                      if (match) {
                        setSelectedBoardId(match.id);
                        if (match.connectors[0]) setSelectedConnectorId(match.connectors[0].id);
                      }
                    }}
                  />
                </div>
              )}

              {/* View 2.5: Universal Matching List (8 Folders) */}
              {viewMode === 'universal' && (
                <div className="p-4 sm:p-5">
                  <UniversalListView lang={lang} />
                </div>
              )}

              {/* View 2.7: Normal GR vs Fault GR Comparison & Custom Logger */}
              {viewMode === 'reference' && (
                <div className="p-4 sm:p-5">
                  <NormalVsFaultGrTable lang={lang} />
                </div>
              )}

              {/* View 2.9: Worldwide GR Models Directory */}
              {viewMode === 'worldwide' && (
                <div className="p-4 sm:p-5">
                  <WorldwideGrDirectoryView
                    lang={lang}
                    onSelectModel={handleSelectWorldwideModel}
                  />
                </div>
              )}

              {/* View 3: Connector Pinouts & GR Values Table */}
              {viewMode === 'pinouts' && (
                <div>
                  {/* Connector Tabs */}
                  <div className="px-4 py-2.5 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between gap-2 overflow-x-auto">
                    <div className="flex items-center gap-1.5">
                      {activeBoard.connectors.map((c) => {
                        const isConnActive = activeConnector?.id === c.id;
                        return (
                          <button
                            key={c.id}
                            onClick={() => setSelectedConnectorId(c.id)}
                            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition ${
                              isConnActive
                                ? 'bg-slate-800 text-cyan-300 border border-slate-700 shadow-sm'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                            }`}
                          >
                            {c.type === 'ic' ? (
                              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                            ) : (
                              <Layers className="w-3.5 h-3.5 text-emerald-400" />
                            )}
                            <span>{c.name}</span>
                            <span className="text-[11px] opacity-70">({c.pins.length})</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => setShowAddConnectorModal(true)}
                      className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/40 rounded-lg transition whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.addConnector}</span>
                    </button>
                  </div>

                  {/* Active Connector Controls & Probing Tip */}
                  {activeConnector && (
                    <div className="p-4 bg-slate-900/40 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Info className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span>
                          {activeConnector.schematicNote ||
                            'Diode Mode: Red probe on GND, Black probe on pin. Values in Volts.'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            triggerUpload(activeBoard.id, activeConnector.id, false)
                          }
                          className="text-slate-300 hover:text-white flex items-center gap-1 px-2.5 py-1 bg-slate-800/80 rounded border border-slate-700 text-xs font-medium"
                        >
                          <Camera className="w-3.5 h-3.5 text-cyan-400" />
                          Pin Photo
                        </button>
                        <button
                          onClick={() => setShowAddPinModal(true)}
                          className="text-cyan-300 hover:text-cyan-200 flex items-center gap-1 px-2.5 py-1 bg-cyan-950/60 border border-cyan-800 rounded text-xs font-semibold"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {t.addPin}
                        </button>
                        <button
                          onClick={() => handleDeleteConnector(activeConnector.id)}
                          className="text-slate-400 hover:text-red-400 p-1 transition"
                          title="Delete this connector table"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Connector Pinout Photos Gallery (if any) */}
                  {activeConnector?.photos && activeConnector.photos.length > 0 && (
                    <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
                      <span className="text-xs text-slate-400 mr-2 flex-shrink-0 font-medium">
                        Connector Photos:
                      </span>
                      {activeConnector.photos.map((photo, idx) => (
                        <div
                          key={idx}
                          className="relative group w-16 h-16 rounded-md overflow-hidden border border-slate-700 flex-shrink-0 cursor-pointer shadow"
                        >
                          <img
                            src={photo}
                            alt="Connector pinout"
                            className="w-full h-full object-cover"
                            onClick={() =>
                              onOpenLightbox(photo, `${activeBoard.model} - ${activeConnector.name}`)
                            }
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removePhoto(activeBoard.id, activeConnector.id, idx);
                            }}
                            className="absolute top-1 right-1 p-0.5 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* GR Pin Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                        <tr>
                          <th className="py-2.5 px-3 w-16">{t.pinNumber}</th>
                          <th className="py-2.5 px-3 min-w-[140px]">{t.railName}</th>
                          <th className="py-2.5 px-3 w-28 text-cyan-400">{t.expectedGR}</th>
                          <th className="py-2.5 px-3 w-36 text-emerald-400">{t.measuredGR}</th>
                          <th className="py-2.5 px-3 min-w-[140px]">{t.status}</th>
                          <th className="py-2.5 px-3">{t.notes}</th>
                          <th className="py-2.5 px-3 w-10 text-center"></th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-800/60 font-sans">
                        {activeConnector?.pins.map((pin) => {
                          const evaluation = evaluateDiodeReading(
                            pin.expectedGR,
                            pin.measuredGR
                          );

                          let statusBadge = (
                            <span className="text-slate-500 flex items-center gap-1">
                              <HelpCircle className="w-3.5 h-3.5" />
                              {t.statusUntested}
                            </span>
                          );

                          let rowBg = 'hover:bg-slate-800/40';

                          if (evaluation.status === 'short') {
                            rowBg = 'bg-red-950/30 hover:bg-red-950/50';
                            statusBadge = (
                              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono font-bold text-xs bg-red-900/60 border border-red-500 text-red-200 animate-pulse">
                                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                                {lang === 'ml' ? evaluation.messageMl : evaluation.messageEn}
                              </span>
                            );
                          } else if (evaluation.status === 'open') {
                            rowBg = 'bg-amber-950/20 hover:bg-amber-950/40';
                            statusBadge = (
                              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono font-bold text-xs bg-amber-900/60 border border-amber-600 text-amber-200">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                                {lang === 'ml' ? evaluation.messageMl : evaluation.messageEn}
                              </span>
                            );
                          } else if (
                            evaluation.status === 'normal' ||
                            evaluation.status === 'gnd' ||
                            evaluation.status === 'nc'
                          ) {
                            statusBadge = (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-xs bg-emerald-950/60 border border-emerald-700 text-emerald-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                {lang === 'ml' ? evaluation.messageMl : evaluation.messageEn}
                              </span>
                            );
                          } else if (evaluation.status === 'leakage') {
                            rowBg = 'bg-orange-950/20 hover:bg-orange-950/40';
                            statusBadge = (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-xs bg-orange-950/60 border border-orange-700 text-orange-300">
                                <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />
                                {lang === 'ml' ? evaluation.messageMl : evaluation.messageEn}
                              </span>
                            );
                          }

                          return (
                            <tr key={pin.id} className={`${rowBg} transition`}>
                              <td className="py-2 px-3 font-mono font-semibold text-slate-300">
                                {pin.pinNumber}
                              </td>

                              <td className="py-2 px-3 font-mono font-bold text-slate-100">
                                <span className="bg-slate-950/60 px-1.5 py-0.5 rounded border border-slate-800">
                                  {pin.railName}
                                </span>
                              </td>

                              <td className="py-2 px-3 font-mono font-semibold text-cyan-300">
                                {pin.expectedGR}
                              </td>

                              <td className="py-1.5 px-3">
                                <input
                                  type="text"
                                  value={pin.measuredGR || ''}
                                  onChange={(e) =>
                                    handleUpdateMeasured(pin.id, e.target.value)
                                  }
                                  placeholder="e.g. 0.448"
                                  className={`w-28 bg-slate-950 border rounded px-2.5 py-1 font-mono text-xs text-white focus:outline-none transition ${
                                    evaluation.status === 'short'
                                      ? 'border-red-500 ring-1 ring-red-500'
                                      : evaluation.status === 'open'
                                      ? 'border-amber-500 ring-1 ring-amber-500'
                                      : 'border-slate-700 focus:border-cyan-400'
                                  }`}
                                />
                              </td>

                              <td className="py-2 px-3">{statusBadge}</td>
                              <td className="py-2 px-3 text-slate-400 text-xs">
                                {pin.notes || '-'}
                              </td>
                              <td className="py-2 px-3 text-center">
                                <button
                                  onClick={() => handleDeletePin(pin.id)}
                                  className="text-slate-600 hover:text-red-400 transition"
                                  title="Delete pin"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}

                        {(!activeConnector?.pins || activeConnector.pins.length === 0) && (
                          <tr>
                            <td colSpan={7} className="py-8 text-center text-slate-500 text-xs">
                              No pins recorded. Click "+ Add Pin" to add diode readings.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
              Select a device model from the list.
            </div>
          )}
        </div>
      </div>

      {/* MODAL: Add Custom Model */}
      {showAddModelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-cyan-400" />
              {t.addCustomModel}
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">{t.brand} *</label>
                <select
                  value={newModelBrand}
                  onChange={(e) => setNewModelBrand(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Samsung">Samsung</option>
                  <option value="Xiaomi / Redmi">Xiaomi / Redmi</option>
                  <option value="POCO">POCO</option>
                  <option value="Vivo">Vivo</option>
                  <option value="iQOO">iQOO</option>
                  <option value="Oppo">Oppo</option>
                  <option value="Realme">Realme</option>
                  <option value="OnePlus">OnePlus</option>
                  <option value="Motorola">Motorola</option>
                  <option value="Google Pixel">Google Pixel</option>
                  <option value="Nothing">Nothing</option>
                  <option value="Infinix">Infinix</option>
                  <option value="Tecno">Tecno</option>
                  <option value="Other">Keypad / Other Android</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.modelName} *</label>
                <input
                  type="text"
                  value={newModelName}
                  onChange={(e) => setNewModelName(e.target.value)}
                  placeholder="e.g. Galaxy S24 Ultra / Redmi Note 13 / Narzo 20"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.boardCode} / SoC Chipset</label>
                <input
                  type="text"
                  value={newModelBoardCode}
                  onChange={(e) => setNewModelBoardCode(e.target.value)}
                  placeholder="e.g. Snapdragon 8 Gen 3 / Dimensity 9200 / SM8450"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowAddModelModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSaveModel}
                disabled={!newModelName.trim()}
                className="px-4 py-2 text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition shadow"
              >
                {t.saveDevice}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Add New Connector */}
      {showAddConnectorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              {t.addConnector}
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Connector / IC Name *</label>
                <input
                  type="text"
                  value={newConnectorName}
                  onChange={(e) => setNewConnectorName(e.target.value)}
                  placeholder="e.g. Rear Camera FPC / Power IC PM8150"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Type</label>
                <select
                  value={newConnectorType}
                  onChange={(e) =>
                    setNewConnectorType(e.target.value as BoardConnector['type'])
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="fpc">FPC Connector (Display, Touch, Flex)</option>
                  <option value="battery">Battery Terminal</option>
                  <option value="sub_board">Sub-board Dock Flex</option>
                  <option value="ic">BGA IC Pinout / Pads</option>
                  <option value="test_points">Capacitor Test Points / Rails</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Bench Note / Schematic Tip</label>
                <input
                  type="text"
                  value={newConnectorNote}
                  onChange={(e) => setNewConnectorNote(e.target.value)}
                  placeholder="e.g. Probe in diode mode with red probe on ground"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowAddConnectorModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSaveConnector}
                disabled={!newConnectorName.trim()}
                className="px-4 py-2 text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Add Pin */}
      {showAddPinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-cyan-400" />
              {t.addPin}
            </h3>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.pinNumber}</label>
                  <input
                    type="text"
                    value={newPinNum}
                    onChange={(e) => setNewPinNum(e.target.value)}
                    placeholder="e.g. 5 or A1"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.expectedGR} *</label>
                  <input
                    type="text"
                    value={newExpectedGR}
                    onChange={(e) => setNewExpectedGR(e.target.value)}
                    placeholder="e.g. 0.450 or OL or 0.000"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.railName} *</label>
                <input
                  type="text"
                  value={newRailName}
                  onChange={(e) => setNewRailName(e.target.value)}
                  placeholder="e.g. PP_VDD_MAIN / TOUCH_I2C_SDA / VBUS"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.notes}</label>
                <input
                  type="text"
                  value={newPinNotes}
                  onChange={(e) => setNewPinNotes(e.target.value)}
                  placeholder="e.g. 1.8V bus, connected to U3001"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowAddPinModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSavePin}
                disabled={!newRailName.trim()}
                className="px-4 py-2 text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition"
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
