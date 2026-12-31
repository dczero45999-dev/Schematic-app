import React, { useState, useRef, useEffect, useMemo } from 'react';
import { DeviceBoard, Language, BitmapPad, BoardViewSubMode, ComboPinEntry } from '../../types';
import { translations } from '../../i18n/translations';
import { compressImage } from '../../utils/imageCompressor';
import { saveHDSchematic, getHDSchematic, HDStoredFile } from '../../utils/indexedDb';
import { ComboFpcDiagram } from './ComboFpcDiagram';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Upload,
  Image as ImageIcon,
  Layers,
  Cpu,
  Smartphone,
  Info,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Sliders,
  Maximize2,
  Minimize2,
  Download,
  Sparkles,
  Tv,
  Fingerprint,
  Sun,
  GitFork,
  ArrowRight,
  ShieldAlert,
  Search,
  Columns,
  Zap,
} from 'lucide-react';
import { AndroidLogo } from '../BrandLogos';

interface BoardViewsProps {
  device: DeviceBoard;
  lang: Language;
  onOpenLightbox: (imageUrl: string, title?: string) => void;
  onUpdateDevice?: (updatedDevice: DeviceBoard) => void;
  onSelectModelByName?: (modelName: string) => void;
}

export const BoardViews: React.FC<BoardViewsProps> = ({
  device,
  lang,
  onOpenLightbox,
  onUpdateDevice,
  onSelectModelByName,
}) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  const [activeSubMode, setActiveSubMode] = useState<BoardViewSubMode>('bitmap');
  const [boardSide, setBoardSide] = useState<'front' | 'back' | 'split'>('front');

  // Pro Zoom & Pan states
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected pad / active net for Tap-to-Trace (Net Glow)
  const [selectedPad, setSelectedPad] = useState<BitmapPad | null>(null);
  const [activeLegendColor, setActiveLegendColor] = useState<string>('all');

  // Layer Toggles
  const [showPads, setShowPads] = useState<boolean>(true);
  const [showTraces, setShowTraces] = useState<boolean>(true);
  const [showNetGlow, setShowNetGlow] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showDesignators, setShowDesignators] = useState<boolean>(true);
  const [showGRValues, setShowGRValues] = useState<boolean>(true);

  // Pan dragging state
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Combo Pins Filter
  const [comboFilter, setComboFilter] = useState<'all' | 'display' | 'touch' | 'backlight'>('all');

  // IndexedDB HD Storage
  const [hdFiles, setHdFiles] = useState<HDStoredFile[]>([]);
  const hdFileInputRef = useRef<HTMLInputElement>(null);
  const regularFileInputRef = useRef<HTMLInputElement>(null);
  const bitmapContainerRef = useRef<HTMLDivElement>(null);

  // Load HD file on device change
  useEffect(() => {
    let isMounted = true;
    async function loadHD() {
      try {
        const file = await getHDSchematic(`hd-${device.id}`);
        if (isMounted && file) {
          setHdFiles([file]);
        }
      } catch (err) {
        console.warn('IndexedDB load error:', err);
      }
    }
    loadHD();
    return () => {
      isMounted = false;
    };
  }, [device.id]);

  const handleUploadHDFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const record = await saveHDSchematic(`hd-${device.id}`, file);
      setHdFiles([record]);
    } catch (err) {
      console.error('Failed to store HD file in IndexedDB:', err);
    }
  };

  const resetView = () => {
    setZoomLevel(1);
    setRotation(0);
    setPanOffset({ x: 0, y: 0 });
    setSelectedPad(null);
  };

  // Pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Complete realistic dataset of FRONT & BACK motherboard pads & components
  const boardPads: BitmapPad[] = useMemo(() => [
    // FRONT BOARD: Battery & Power Rail (RED)
    {
      id: 'f-pad-vbat-conn',
      boardSide: 'front',
      x: 75,
      y: 195,
      radius: 6,
      label: 'BAT+',
      componentDesignator: 'J2100_PIN_1',
      netName: 'VBAT_POS',
      connectedIC: 'PMI632 Charging IC -> Battery FPC',
      expectedGR: '0.425',
      voltage: '3.70V - 4.35V',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'Dead phone or fake charging. If reading 0.000 (short to GND), check Q2101 & C2104.',
      complaintTipMl: 'ഫോൺ ഡെഡ് അല്ലെങ്കിൽ വ്യാജ ചാർജ്ജിംഗ്. 0.000 ഷോർട്ട് ആണെങ്കിൽ Q2101 മോസ്ഫെറ്റും C2104 ഉം പരിശോധിക്കുക.',
    },
    {
      id: 'f-pad-vbat-mosfet',
      boardSide: 'front',
      x: 105,
      y: 195,
      radius: 5,
      label: 'Q2101',
      componentDesignator: 'Q2101_DRAIN',
      netName: 'VBAT_POS',
      connectedIC: 'Battery Isolation P-MOSFET',
      expectedGR: '0.425',
      voltage: '3.70V - 4.35V',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'Bridge Drain to Source if MOSFET gate driver is damaged and battery voltage fails to enter PMIC.',
      complaintTipMl: 'മോസ്ഫെറ്റ് കേടായാൽ ഡ്രെയിനും സോഴ്സും തമ്മിൽ ഡയറക്ട് ജമ്പർ നൽകുക.',
    },
    {
      id: 'f-pad-c2104',
      boardSide: 'front',
      x: 125,
      y: 195,
      radius: 4,
      label: 'C2104',
      componentDesignator: 'C2104',
      netName: 'VBAT_POS',
      connectedIC: 'VBAT Input Filter Capacitor',
      expectedGR: '0.425',
      voltage: '3.70V - 4.35V',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'Common battery line short capacitor. Remove with tweezers if reading short.',
      complaintTipMl: 'ബാറ്ററി ലൈൻ ഷോർട്ട് ഉണ്ടാക്കുന്ന സാധാരണ കപ്പാസിറ്റർ. ഷോർട്ട് ആണെങ്കിൽ മാറ്റുക.',
    },
    // FRONT BOARD: VDD_MAIN / VPH_PWR (RED)
    {
      id: 'f-pad-vph-1',
      boardSide: 'front',
      x: 175,
      y: 145,
      radius: 6,
      label: 'VPH_L1',
      componentDesignator: 'L301_VPH',
      netName: 'VPH_PWR / VDD_MAIN',
      connectedIC: 'PMI632 Buck Inductor L301',
      expectedGR: '0.380',
      voltage: '3.80V - 4.20V',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'Primary system power plane. 90% of dead phones with 0.000 GR have a shorted capacitor on this net.',
      complaintTipMl: 'സിസ്റ്റം മെയിൻ പവർ റെയിൽ. ഡെഡ് ഷോർട്ട് ആണെങ്കിൽ റോസിൻ സ്മോക്ക് അടിച്ച് ഷോർട്ട് കപ്പാസിറ്റർ മാറ്റുക.',
    },
    {
      id: 'f-pad-r74702',
      boardSide: 'front',
      x: 150,
      y: 110,
      radius: 4,
      label: 'R74702',
      componentDesignator: 'R74702',
      netName: 'VPH_PWR / VDD_MAIN',
      connectedIC: 'Current Sense Resistor (10 mΩ)',
      expectedGR: '0.380',
      voltage: '3.80V - 4.20V',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'VPH current sensing. Safe point for DC power supply short injection (max 3.8V, 3A).',
      complaintTipMl: 'DC പവർ സപ്ലൈ വഴി 3.8V കൊടുത്ത് ഷോർട്ട് കില്ലർ ഉപയോഗിക്കാൻ ഏറ്റവും സുരക്ഷിതമായ പോയിന്റ്.',
    },
    {
      id: 'f-pad-r74954',
      boardSide: 'front',
      x: 215,
      y: 115,
      radius: 4,
      label: 'R74954',
      componentDesignator: 'R74954',
      netName: 'VREG_S4A_1V8',
      connectedIC: 'IO Logic 1.8V Pull-up',
      expectedGR: '0.410',
      voltage: '1.80V Steady',
      padType: 'power',
      netType: 'power',
      complaintTipEn: '1.8V IO master rail. If missing, CPU cannot detect sensors or power key release.',
      complaintTipMl: '1.8V IO റെയിൽ. ഇത് ഇല്ലെങ്കിൽ സിപിയു പവർ കീ തിരിച്ചറിയില്ല.',
    },
    // FRONT BOARD: USB Charging VBUS (RED)
    {
      id: 'f-pad-vbus',
      boardSide: 'front',
      x: 75,
      y: 285,
      radius: 6,
      label: 'VBUS',
      componentDesignator: 'J1001_PIN_1',
      netName: 'VBUS_5V_IN',
      connectedIC: 'Sub-Flex CCB -> OVP IC U1001',
      expectedGR: '0.540',
      voltage: '5.0V - 9.0V DC',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'No charging / 0.00A current. Verify 5V arrives from sub-board flex before replacing PMIC.',
      complaintTipMl: 'ചാർജ്ജിംഗ് ഇല്ല. സബ്-ബോർഡിൽ നിന്ന് 5V എത്തുന്നുണ്ടോ എന്ന് ഉറപ്പുവരുത്തുക.',
    },
    {
      id: 'f-pad-ovp-in',
      boardSide: 'front',
      x: 115,
      y: 285,
      radius: 5,
      label: 'OVP_IN',
      componentDesignator: 'U1001_A1',
      netName: 'VBUS_5V_IN',
      connectedIC: 'OVP Overvoltage Protection IC',
      expectedGR: '0.540',
      voltage: '5.0V DC',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'If OVP input has 5V but output has 0V, bridge input cap to output cap to bypass blown OVP.',
      complaintTipMl: 'OVP ഇൻപുട്ടിൽ 5V വരികയും ഔട്ട്പുട്ടിൽ 0V ആവുകയും ചെയ്താൽ ഇൻപുട്ടും ഔട്ട്പുട്ടും ജമ്പർ ചെയ്യുക.',
    },
    // FRONT BOARD: USB Data DP / DM (GREEN & BLUE)
    {
      id: 'f-pad-dp',
      boardSide: 'front',
      x: 75,
      y: 315,
      radius: 5,
      label: 'D+',
      componentDesignator: 'J1001_PIN_3',
      netName: 'USB_DP',
      connectedIC: 'AP / PMIC USB 2.0 PHY Controller',
      expectedGR: '0.640',
      voltage: '3.3V Data Burst',
      padType: 'signal',
      netType: 'usb_dp',
      complaintTipEn: 'PC does not recognize device (Unknown Device) or slow 0.45A charging. Check ESD diode.',
      complaintTipMl: 'കമ്പ്യൂട്ടറിൽ ഡിറ്റക്ട് ആകുന്നില്ല അല്ലെങ്കിൽ 0.45A സ്ലോ ചാർജ്ജിംഗ്. ESD ഡയോഡ് നോക്കുക.',
    },
    {
      id: 'f-pad-dm',
      boardSide: 'front',
      x: 95,
      y: 315,
      radius: 5,
      label: 'D-',
      componentDesignator: 'J1001_PIN_5',
      netName: 'USB_DM',
      connectedIC: 'AP / PMIC USB 2.0 PHY Controller',
      expectedGR: '0.640',
      voltage: '3.3V Data Burst',
      padType: 'signal',
      netType: 'usb_dm',
      complaintTipEn: 'Matched pair with USB_DP. Must read identical diode drop (0.640 ±0.010).',
      complaintTipMl: 'D+ ഉം D- ഉം ഒരേ ഡയോഡ് റീഡിംഗ് (0.640) ആയിരിക്കണം.',
    },
    // FRONT BOARD: Backlight Boost & Mic (ORANGE)
    {
      id: 'f-pad-bl-anode',
      boardSide: 'front',
      x: 345,
      y: 75,
      radius: 6,
      label: 'LED_A',
      componentDesignator: 'J1801_PIN_2',
      netName: 'LED_A (BL_ANODE)',
      connectedIC: 'PMIC BL Driver -> D1 Schottky -> C102 (50V)',
      expectedGR: '0.580',
      voltage: '18V - 25V Boost',
      padType: 'power',
      netType: 'mic_bl',
      complaintTipEn: 'Black screen with image visible under torch light. If reading 3.7V, replace boost coil & diode.',
      complaintTipMl: 'ഡിസ്പ്ലേ വെളിച്ചമില്ല. ടോർച്ച് അടിച്ചാൽ ചിത്രം കാണാം. 3.7V മാത്രം ഉണ്ടെങ്കിൽ ബൂസ്റ്റ് കോയിൽ മാറ്റുക.',
    },
    {
      id: 'f-pad-c102',
      boardSide: 'front',
      x: 320,
      y: 75,
      radius: 4,
      label: 'C102',
      componentDesignator: 'C102',
      netName: 'LED_A (BL_ANODE)',
      connectedIC: '10 µF 50V Backlight Output Filter',
      expectedGR: '0.580',
      voltage: '18V - 25V Boost',
      padType: 'power',
      netType: 'mic_bl',
      complaintTipEn: '50V rated ceramic capacitor. Water damage causes dead short to GND. Replace from scrap board.',
      complaintTipMl: '50V കപ്പാസിറ്റർ. ഷോർട്ട് ആണെങ്കിൽ മാറ്റുക.',
    },
    {
      id: 'f-pad-micbias',
      boardSide: 'front',
      x: 115,
      y: 335,
      radius: 5,
      label: 'MIC_B',
      componentDesignator: 'J1001_PIN_9',
      netName: 'MIC_BIAS_2V8',
      connectedIC: 'Audio Codec -> Main Microphone',
      expectedGR: '0.670',
      voltage: '2.80V',
      padType: 'signal',
      netType: 'mic_bl',
      complaintTipEn: 'Mic dead / caller cannot hear voice during phone call.',
      complaintTipMl: 'കോൾ ചെയ്യുമ്പോൾ എതിർവശത്തുള്ളയാൾക്ക് ശബ്ദം കേൾക്കുന്നില്ല.',
    },
    // FRONT BOARD: Speaker Positive & Negative (YELLOW)
    {
      id: 'f-pad-spk-p',
      boardSide: 'front',
      x: 335,
      y: 320,
      radius: 5,
      label: 'SPK+',
      componentDesignator: 'J1001_PIN_15',
      netName: 'SPK_OUT_P',
      connectedIC: 'Smart Audio PA (NXP/Cirrus) -> Speaker Spring Finger',
      expectedGR: '0.510',
      voltage: 'AC Audio Out',
      padType: 'signal',
      netType: 'speaker',
      complaintTipEn: 'No loud speaker ringtone or media audio. Check continuity to spring contact.',
      complaintTipMl: 'ലൗഡ് സ്പീക്കറിൽ റിംഗ് ടോൺ കേൾക്കുന്നില്ല. സ്പ്രിംഗ് കോൺടാക്റ്റ് പരിശോധിക്കുക.',
    },
    {
      id: 'f-pad-spk-n',
      boardSide: 'front',
      x: 355,
      y: 320,
      radius: 5,
      label: 'SPK-',
      componentDesignator: 'J1001_PIN_17',
      netName: 'SPK_OUT_N',
      connectedIC: 'Smart Audio PA -> Speaker Spring Finger',
      expectedGR: '0.510',
      voltage: 'AC Audio Out',
      padType: 'signal',
      netType: 'speaker',
      complaintTipEn: 'Differential speaker return line. Must match SPK_OUT_P reading.',
      complaintTipMl: 'സ്പീക്കർ നെഗറ്റീവ് ലൈൻ. SPK+ ന് തുല്യമായ ഡയോഡ് റീഡിംഗ് ഉണ്ടായിരിക്കണം.',
    },
    // FRONT BOARD: MIPI Display & Touch (PINK)
    {
      id: 'f-pad-mipi-clk',
      boardSide: 'front',
      x: 345,
      y: 110,
      radius: 4,
      label: 'CLK+',
      componentDesignator: 'FL101_PIN_1',
      netName: 'MIPI_DSI_CLK_P',
      connectedIC: 'SoC Display Controller -> J1801 FPC',
      expectedGR: '0.385',
      voltage: '1.2V Differential',
      padType: 'signal',
      netType: 'mipi',
      complaintTipEn: 'White screen or vertical rainbow stripes. Check continuity through choke FL101.',
      complaintTipMl: 'വെള്ള സ്ക്രീൻ അല്ലെങ്കിൽ കളർ വരകൾ. FL101 ഫിൽട്ടർ കണ്ടിന്യൂയിറ്റി നോക്കുക.',
    },
    {
      id: 'f-pad-fl101',
      boardSide: 'front',
      x: 365,
      y: 110,
      radius: 4,
      label: 'FL101',
      componentDesignator: 'FL101',
      netName: 'MIPI_DSI_CLK_P',
      connectedIC: 'MIPI Dual Choke Filter Bead',
      expectedGR: '0.385',
      voltage: '1.2V Differential',
      padType: 'signal',
      netType: 'mipi',
      complaintTipEn: 'Bridge straight across (Pin 1 to 4 and 2 to 3) if choke coil is open circuit (OL).',
      complaintTipMl: 'ചോക്ക് ഓപ്പൺ ആണെങ്കിൽ നേരെ ജമ്പർ ഇടുക.',
    },
    // FRONT BOARD: Display Bias Positive & Negative (PURPLE)
    {
      id: 'f-pad-avdd',
      boardSide: 'front',
      x: 345,
      y: 145,
      radius: 5,
      label: 'AVDD',
      componentDesignator: 'J1801_PIN_8',
      netName: 'LCD_AVDD (+5.5V)',
      connectedIC: 'Display Bias PMIC TPS65132',
      expectedGR: '0.510',
      voltage: '+5.50V DC',
      padType: 'power',
      netType: 'bias',
      complaintTipEn: 'No display graphics / blank screen. Must measure +5.5V during screen wakeup.',
      complaintTipMl: 'ഗ്രാഫിക്സ് ഇല്ല. ഡിസ്പ്ലേ ഓൺ ആകുമ്പോൾ +5.5V ഉണ്ടായിരിക്കണം.',
    },
    {
      id: 'f-pad-avee',
      boardSide: 'front',
      x: 345,
      y: 175,
      radius: 5,
      label: 'AVEE',
      componentDesignator: 'J1801_PIN_10',
      netName: 'LCD_AVEE (-5.5V)',
      connectedIC: 'Display Bias PMIC Charge Pump',
      expectedGR: '0.510 (Reverse)',
      voltage: '-5.50V Negative',
      padType: 'power',
      netType: 'bias',
      complaintTipEn: 'Flickering display / ghost touch / negative colors. Must measure -5.5V.',
      complaintTipMl: 'സ്ക്രീൻ ഫ്ലിക്കറിംഗ് / കളർ തെറ്റൽ. -5.5V വോൾട്ടേജ് പരിശോധിക്കുക.',
    },
    // FRONT BOARD: Ground Pads (GRAY)
    {
      id: 'f-pad-gnd-1',
      boardSide: 'front',
      x: 35,
      y: 35,
      radius: 6,
      label: 'GND',
      componentDesignator: 'GND_SHIELD',
      netName: 'GND',
      connectedIC: 'PCB Ground Copper Plane',
      expectedGR: '0.000',
      voltage: '0.00V',
      padType: 'gnd',
      netType: 'gnd',
      complaintTipEn: 'Chassis ground reference point for multimeter Red probe.',
      complaintTipMl: 'ഡയോഡ് മോഡ് അളക്കുമ്പോൾ മൾട്ടിമീറ്ററിന്റെ റെഡ് പ്രോബ് വെയ്ക്കേണ്ട ഗ്രൗണ്ട് പോയിന്റ്.',
    },

    // BACK BOARD PADS & COMPONENTS
    {
      id: 'b-pad-pwrkey',
      boardSide: 'back',
      x: 80,
      y: 90,
      radius: 6,
      label: 'PWR_KEY',
      componentDesignator: 'TP_PWRKEY',
      netName: 'PWR_KEY_1V8',
      connectedIC: 'PMIC Power Control Logic',
      expectedGR: '0.650',
      voltage: '1.80V (Drops to 0V on press)',
      padType: 'signal',
      netType: 'power',
      complaintTipEn: 'Dead phone / power button unresponsive. Short this test point to GND to test if phone boots.',
      complaintTipMl: 'പവർ ബട്ടൺ പ്രവർത്തിക്കുന്നില്ല. ഈ പോയിന്റ് ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ചെയ്താൽ ഫോൺ ഓൺ ആകണം.',
    },
    {
      id: 'b-pad-audio-pa',
      boardSide: 'back',
      x: 180,
      y: 220,
      radius: 6,
      label: 'AUDIO_PA',
      componentDesignator: 'U3500_OUT',
      netName: 'SPK_OUT_P',
      connectedIC: 'Smart Audio PA U3500 Backside',
      expectedGR: '0.510',
      voltage: 'AC Audio Out',
      padType: 'signal',
      netType: 'speaker',
      complaintTipEn: 'Backside audio PA chip. Replace if speaker crackles or draws 0.5A idle heat.',
      complaintTipMl: 'ബാക്ക് സൈഡിലെ ഓഡിയോ ഐ.സി. സ്പീക്കർ ഒച്ചയടയുകയോ ഐ.സി ചൂടാവുകയോ ചെയ്താൽ മാറ്റുക.',
    },
    {
      id: 'b-pad-vph-back',
      boardSide: 'back',
      x: 160,
      y: 140,
      radius: 6,
      label: 'TP_VPH',
      componentDesignator: 'TP_VPH_BACK',
      netName: 'VPH_PWR / VDD_MAIN',
      connectedIC: 'Main VPH distribution plane',
      expectedGR: '0.380',
      voltage: '3.80V - 4.20V',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'Backside test point for VPH plane. Convenient test pad without removing shields.',
      complaintTipMl: 'ഷീൽഡ് ഇളക്കാതെ തന്നെ മെയിൻ പവർ അളക്കാനുള്ള ബാക്ക് സൈഡ് ടെസ്റ്റ് പോയിന്റ്.',
    },
    {
      id: 'b-pad-wtr-vreg',
      boardSide: 'back',
      x: 290,
      y: 80,
      radius: 5,
      label: 'WTR_1V0',
      componentDesignator: 'C4012_WTR',
      netName: 'VREG_L1A_1V0',
      connectedIC: 'Qualcomm WTR2965 / RF Transceiver',
      expectedGR: '0.450',
      voltage: '1.00V DC',
      padType: 'power',
      netType: 'power',
      complaintTipEn: 'Network searching or no service. If 1.0V missing, RF transceiver has no power.',
      complaintTipMl: 'നെറ്റ്‌വർക്ക് സെർച്ചിംഗ്. 1.0V വോൾട്ടേജ് ഇല്ലെങ്കിൽ നെറ്റ്‌വർക്ക് ഐ.സി പ്രവർത്തിക്കില്ല.',
    },
    {
      id: 'b-pad-gnd-back',
      boardSide: 'back',
      x: 350,
      y: 340,
      radius: 6,
      label: 'GND',
      componentDesignator: 'GND_BACK',
      netName: 'GND',
      connectedIC: 'Backside PCB Ground Plane',
      expectedGR: '0.000',
      voltage: '0.00V',
      padType: 'gnd',
      netType: 'gnd',
      complaintTipEn: 'Backside ground plane reference point.',
      complaintTipMl: 'ബാക്ക് സൈഡിലെ ഗ്രൗണ്ട് റഫറൻസ് പോയിന്റ്.',
    },
  ], []);

  // Filter pads by search or legend color
  const displayedPads = useMemo(() => {
    return boardPads.filter((pad) => {
      // Color legend filter
      if (activeLegendColor !== 'all') {
        if (activeLegendColor === 'power' && pad.netType !== 'power') return false;
        if (activeLegendColor === 'usb_dp' && pad.netType !== 'usb_dp') return false;
        if (activeLegendColor === 'usb_dm' && pad.netType !== 'usb_dm') return false;
        if (activeLegendColor === 'mic_bl' && pad.netType !== 'mic_bl') return false;
        if (activeLegendColor === 'speaker' && pad.netType !== 'speaker') return false;
        if (activeLegendColor === 'mipi' && pad.netType !== 'mipi') return false;
        if (activeLegendColor === 'bias' && pad.netType !== 'bias') return false;
      }

      // Search Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesDesig = pad.componentDesignator?.toLowerCase().includes(q);
        const matchesNet = pad.netName.toLowerCase().includes(q);
        const matchesLabel = pad.label?.toLowerCase().includes(q);
        return matchesDesig || matchesNet || matchesLabel;
      }

      return true;
    });
  }, [boardPads, activeLegendColor, searchQuery]);

  // Connected pads for the currently selected pad (Net Glow!)
  const activeNetPads = useMemo(() => {
    if (!selectedPad) return [];
    return boardPads.filter((p) => p.netName === selectedPad.netName && p.netName !== 'GND');
  }, [selectedPad, boardPads]);

  // Combo Pins
  const comboPins: ComboPinEntry[] = device.comboPins || [];
  const filteredComboPins = comboPins.filter((pin) => {
    if (comboFilter === 'all') return true;
    return pin.subSystem === comboFilter;
  });

  // Borneo-Style Legend definitions
  const legendItems = [
    { key: 'all', label: isMl ? 'എല്ലാം' : 'All Lines', color: '#94a3b8' },
    { key: 'power', label: 'VBUS / VBAT / VPH', color: '#ef4444' }, // Red
    { key: 'usb_dp', label: 'USB_DP (D+)', color: '#22c55e' }, // Green
    { key: 'usb_dm', label: 'USB_DM (D-)', color: '#3b82f6' }, // Blue
    { key: 'mic_bl', label: 'MIC / Backlight', color: '#f97316' }, // Orange
    { key: 'speaker', label: 'SPKN / SPKP', color: '#eab308' }, // Yellow
    { key: 'mipi', label: 'MIPI / LCD Data', color: '#ec4899' }, // Pink
    { key: 'bias', label: 'AVDD / AVEE Bias', color: '#a855f7' }, // Purple
  ];

  // Render a specific PCB side SVG (Front or Back)
  const renderBoardSvg = (side: 'front' | 'back', title: string) => {
    const sidePads = displayedPads.filter((p) => p.boardSide === side);

    return (
      <div className="flex-1 min-w-[340px] flex flex-col items-center">
        <div className="w-full flex items-center justify-between text-xs font-mono px-3 py-1 bg-slate-950/80 border-b border-slate-800">
          <span className="font-bold text-cyan-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>{title}</span>
          </span>
          <span className="text-[11px] text-slate-400">
            {side === 'front' ? 'TOP PCBA (Component Side)' : 'BOTTOM PCBA (Secondary Side)'}
          </span>
        </div>

        <svg viewBox="0 0 400 390" className="w-full h-auto max-h-[460px] filter drop-shadow-xl select-none">
          <defs>
            <filter id={`neonGlow-${side}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <pattern id={`pcbGrid-${side}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#0a2a20" strokeWidth="0.6" />
            </pattern>
          </defs>

          {/* Deep Pro-Green PCB Substrate (#0c382b) */}
          <rect x="10" y="10" width="380" height="370" rx="16" fill="#09281e" stroke="#1b4d3e" strokeWidth="2" />
          <rect x="10" y="10" width="380" height="370" rx="16" fill={`url(#pcbGrid-${side})`} opacity="0.9" />

          {/* Gold Ground Edge / Chassis Shield Rim */}
          <rect x="20" y="20" width="360" height="350" rx="12" fill="none" stroke="#ca8a04" strokeWidth="1" strokeDasharray="6,4" opacity="0.4" />

          {/* Screw Mounting Holes */}
          <circle cx="35" cy="35" r="10" fill="#03120c" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="365" cy="35" r="10" fill="#03120c" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="35" cy="355" r="10" fill="#03120c" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="365" cy="355" r="10" fill="#03120c" stroke="#94a3b8" strokeWidth="1.5" />

          {/* FRONT PCB COMPONENT SILKSCREEN */}
          {side === 'front' && (
            <>
              {/* Battery FPC Socket J2100 */}
              <rect x="40" y="175" width="95" height="40" rx="4" fill="#02140d" stroke="#ca8a04" strokeWidth="1.5" />
              <text x="87" y="190" fill="#facc15" fontSize="7" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                BATTERY (J2100)
              </text>

              {/* Sub-Flex / Charger FPC J1001 */}
              <rect x="40" y="265" width="95" height="85" rx="4" fill="#02140d" stroke="#22c55e" strokeWidth="1.5" />
              <text x="87" y="280" fill="#86efac" fontSize="7" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                SUB-FLEX (J1001)
              </text>

              {/* SIM Slot */}
              <rect x="40" y="55" width="90" height="100" rx="4" fill="#03150e" stroke="#475569" strokeWidth="1.5" />
              <text x="85" y="110" fill="#94a3b8" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                SIM TRAY
              </text>

              {/* PMIC Power Zone U2700 */}
              <rect x="145" y="90" width="85" height="95" rx="6" fill="#081e17" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,2" />
              <text x="187" y="105" fill="#38bdf8" fontSize="8" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                PMIC (U2700)
              </text>
              {/* Inductors L301, L302 */}
              <rect x="155" y="130" width="30" height="25" rx="3" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="170" y="146" fill="#fde68a" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">L301</text>
              <rect x="190" y="130" width="30" height="25" rx="3" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="205" y="146" fill="#fde68a" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">L302</text>

              {/* CPU / SoC Core Area */}
              <rect x="245" y="45" width="80" height="85" rx="6" fill="#1b120c" stroke="#f59e0b" strokeWidth="2" />
              <text x="285" y="85" fill="#fef08a" fontSize="9" fontWeight="black" fontFamily="monospace" textAnchor="middle">
                CPU / SOC
              </text>
              <text x="285" y="100" fill="#fde68a" fontSize="7" fontFamily="monospace" textAnchor="middle">
                U0700
              </text>

              {/* Storage eMMC / UFS NAND */}
              <rect x="245" y="145" width="80" height="75" rx="6" fill="#1c0f2a" stroke="#a855f7" strokeWidth="1.5" />
              <text x="285" y="180" fill="#f3e8ff" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                UFS / NAND
              </text>
              <text x="285" y="195" fill="#d8b4fe" fontSize="7" fontFamily="monospace" textAnchor="middle">
                U1500
              </text>

              {/* Display & Touch FPC J1801 */}
              <rect x="330" y="55" width="35" height="145" rx="4" fill="#02140d" stroke="#ec4899" strokeWidth="1.5" />
              <text x="347" y="130" fill="#f472b6" fontSize="7" fontWeight="black" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 347 130)">
                LCD & TOUCH (J1801)
              </text>
            </>
          )}

          {/* BACK PCB COMPONENT SILKSCREEN */}
          {side === 'back' && (
            <>
              {/* Backside RF Shield Can */}
              <rect x="40" y="55" width="120" height="130" rx="6" fill="#041811" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4,2" />
              <text x="100" y="75" fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                RF / WTR / PA ZONE
              </text>
              <rect x="60" y="85" width="80" height="40" rx="4" fill="#082f49" stroke="#38bdf8" strokeWidth="1" />
              <text x="100" y="110" fill="#bae6fd" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                WTR2965 RF IC
              </text>

              {/* Backside Audio Amplifier Zone */}
              <rect x="145" y="200" width="105" height="90" rx="6" fill="#180d0d" stroke="#e11d48" strokeWidth="1.5" />
              <text x="197" y="220" fill="#fda4af" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                AUDIO PA (U3500)
              </text>
              <rect x="170" y="235" width="55" height="40" rx="4" fill="#260f0f" stroke="#f43f5e" strokeWidth="1" />
              <text x="197" y="260" fill="#fecdd3" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                SMART PA
              </text>

              {/* Wireless Charging / NFC Spring Contact Ring */}
              <circle cx="280" cy="140" r="45" fill="none" stroke="#ca8a04" strokeWidth="2" strokeDasharray="5,3" />
              <text x="280" y="144" fill="#facc15" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                WIRELESS RX COIL
              </text>
            </>
          )}

          {/* DYNAMIC TRACES LAYER */}
          {showTraces && side === 'front' && (
            <g opacity="0.6">
              {/* VBUS to OVP */}
              <path d="M 75 285 L 115 285" fill="none" stroke="#ef4444" strokeWidth="2.5" />
              {/* VBAT to Q2101 to C2104 to VPH */}
              <path d="M 75 195 L 105 195 L 125 195 L 150 145 L 175 145" fill="none" stroke="#ef4444" strokeWidth="2" />
              {/* DP & DM */}
              <path d="M 75 315 L 160 315 L 200 240" fill="none" stroke="#22c55e" strokeWidth="2" />
              <path d="M 95 315 L 170 315 L 210 240" fill="none" stroke="#3b82f6" strokeWidth="2" />
              {/* LED_A */}
              <path d="M 320 75 L 345 75" fill="none" stroke="#f97316" strokeWidth="2.5" />
              {/* MIPI */}
              <path d="M 285 85 L 345 110 L 365 110" fill="none" stroke="#ec4899" strokeWidth="2" />
            </g>
          )}

          {/* NET GLOW EFFECT LAYER (When Pad is Tapped) */}
          {showNetGlow && selectedPad && activeNetPads.length > 1 && (
            <g filter={`url(#neonGlow-${side})`}>
              {/* Connect all nodes on the active net with bright glowing green line */}
              {activeNetPads
                .filter((p) => p.boardSide === side)
                .map((p, idx, arr) => {
                  if (idx === 0) return null;
                  const prev = arr[idx - 1];
                  return (
                    <path
                      key={`glow-line-${idx}`}
                      d={`M ${prev.x} ${prev.y} L ${p.x} ${p.y}`}
                      fill="none"
                      stroke="#39ff14"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  );
                })}
            </g>
          )}

          {/* CLICKABLE VECTOR BITMAP PADS & PINS */}
          {showPads &&
            sidePads.map((pad) => {
              const isSelected = selectedPad?.id === pad.id;
              const isNetActive = selectedPad && selectedPad.netName === pad.netName && pad.netName !== 'GND';

              let fill = '#0ea5e9';
              let stroke = '#38bdf8';

              if (pad.netType === 'power') {
                fill = '#ef4444';
                stroke = '#f87171';
              } else if (pad.netType === 'usb_dp') {
                fill = '#22c55e';
                stroke = '#86efac';
              } else if (pad.netType === 'usb_dm') {
                fill = '#3b82f6';
                stroke = '#93c5fd';
              } else if (pad.netType === 'mic_bl') {
                fill = '#f97316';
                stroke = '#fdba74';
              } else if (pad.netType === 'speaker') {
                fill = '#eab308';
                stroke = '#fde047';
              } else if (pad.netType === 'mipi') {
                fill = '#ec4899';
                stroke = '#f472b6';
              } else if (pad.netType === 'bias') {
                fill = '#a855f7';
                stroke = '#d8b4fe';
              } else if (pad.padType === 'gnd') {
                fill = '#334155';
                stroke = '#64748b';
              }

              return (
                <g
                  key={pad.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPad(pad);
                  }}
                  className="cursor-pointer"
                  filter={isSelected || isNetActive ? `url(#neonGlow-${side})` : undefined}
                >
                  {/* Selection Ring */}
                  {isSelected && (
                    <circle
                      cx={pad.x}
                      cy={pad.y}
                      r={(pad.radius || 5) + 6}
                      fill="none"
                      stroke="#39ff14"
                      strokeWidth="2.5"
                    />
                  )}

                  {/* Solder Ball / Pad */}
                  <circle
                    cx={pad.x}
                    cy={pad.y}
                    r={pad.radius || 5}
                    fill={isNetActive ? '#39ff14' : fill}
                    stroke={isSelected ? '#ffffff' : stroke}
                    strokeWidth="1.5"
                  />

                  {/* Component Designator Label (R74702, C102, L301, etc.) */}
                  {showDesignators && pad.componentDesignator && (
                    <text
                      x={pad.x}
                      y={pad.y - 7}
                      fill={isSelected || isNetActive ? '#39ff14' : '#f8fafc'}
                      fontSize="6.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {pad.componentDesignator}
                    </text>
                  )}

                  {/* Expected GR Diode Drop Pill */}
                  {showGRValues && (
                    <text
                      x={pad.x}
                      y={pad.y + 11}
                      fill="#67e8f9"
                      fontSize="6"
                      fontFamily="monospace"
                      fontWeight="black"
                      textAnchor="middle"
                    >
                      {pad.expectedGR}
                    </text>
                  )}
                </g>
              );
            })}
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-xl space-y-5">
      {/* 1. Header with Model & Parent Link */}
      <div className="flex flex-col gap-3 border-b border-slate-800 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {device.brand} {device.model}
                </h3>
                {device.boardNumber && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 font-semibold">
                    {device.boardNumber}
                  </span>
                )}
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 uppercase font-bold">
                  Borneo / Skemura Mode
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isMl
                  ? 'ഡ്യുവൽ-സൈഡ് വെക്ടർ ബിറ്റ്‌മാപ്പ്, കളർ ട്രേസ് ലൈനുകൾ, നെറ്റ് ഗ്ലോ, കോംബോ ഫോൾഡർ പിൻഔട്ട്'
                  : 'Pro dual-side PCB bitmap viewer with color-coded trace lines, net glow & combo pinouts'}
              </p>
            </div>
          </div>

          {/* 4 Main Sub-Modes Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              onClick={() => {
                setActiveSubMode('bitmap');
                setBoardSide('front');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeSubMode === 'bitmap' && boardSide !== 'split'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isMl ? '1. ബിറ്റ്‌മാപ്പ് (Single)' : '1. Bitmap (Single)'}</span>
            </button>

            <button
              onClick={() => {
                setActiveSubMode('bitmap');
                setBoardSide('split');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeSubMode === 'bitmap' && boardSide === 'split'
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>{isMl ? '2. സ്പ്ലിറ്റ് വ്യൂ (Front + Back)' : '2. Split (Front + Back)'}</span>
            </button>

            <button
              onClick={() => setActiveSubMode('subboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeSubMode === 'subboard'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{isMl ? '3. സബ്-ബോർഡ്' : '3. Sub-Board'}</span>
            </button>

            <button
              onClick={() => setActiveSubMode('combo')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeSubMode === 'combo'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              <span>{isMl ? '4. കോംബോ / ഫോൾഡർ' : '4. Combo / Folder'}</span>
            </button>
          </div>
        </div>

        {/* Parent-to-Sub-Model Banner */}
        {(device.parentModelName || (device.subModels && device.subModels.length > 0) || (device.compatibleFolders && device.compatibleFolders.length > 0)) && (
          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-2.5 flex flex-wrap items-center gap-2 text-xs">
            {device.parentModelName && (
              <div className="flex items-center gap-1.5 bg-cyan-950/70 border border-cyan-800/80 px-2.5 py-1 rounded-md text-cyan-300">
                <GitFork className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-medium">{isMl ? 'മാതൃ മോഡൽ (Parent):' : 'Parent Model:'}</span>
                <button
                  onClick={() => onSelectModelByName && onSelectModelByName(device.parentModelName!)}
                  className="font-bold underline hover:text-white transition"
                >
                  {device.parentModelName}
                </button>
              </div>
            )}

            {device.subModels && device.subModels.length > 0 && (
              <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/80 px-2.5 py-1 rounded-md text-purple-300">
                <GitFork className="w-3.5 h-3.5 text-purple-400" />
                <span className="font-medium">{isMl ? 'ഉപ മോഡലുകൾ (Sub-Models):' : 'Linked Sub-Models:'}</span>
                <div className="flex items-center gap-1">
                  {device.subModels.map((sm, i) => (
                    <button
                      key={i}
                      onClick={() => onSelectModelByName && onSelectModelByName(sm)}
                      className="font-bold underline hover:text-white transition mr-1"
                    >
                      {sm}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {device.compatibleFolders && device.compatibleFolders.length > 0 && (
              <div className="flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-800/80 px-2.5 py-1 rounded-md text-emerald-300">
                <Tv className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-medium">{isMl ? 'ഒരേ ഫോൾഡർ മാച്ച് (Cross-Combo):' : 'Cross-Compatible Folders:'}</span>
                <span className="font-bold text-white">
                  {device.compatibleFolders.join(' ↔ ')}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PRO BITMAP VIEWER (Single or Split View) */}
      {activeSubMode === 'bitmap' && (
        <div className="space-y-4">
          {/* Top Control Bar: Search, Side Switcher, Layer Toggles, Zoom */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Search component / net */}
            <div className="relative min-w-[200px]">
              <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder={isMl ? 'R74702, C102, VBUS, PMIC...' : 'Search R74702, C102, VBUS, PMIC...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Side Switcher Pills */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs font-semibold">
              <button
                onClick={() => setBoardSide('front')}
                className={`px-2.5 py-1 rounded transition ${
                  boardSide === 'front' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                MAIN (Front)
              </button>
              <button
                onClick={() => setBoardSide('back')}
                className={`px-2.5 py-1 rounded transition ${
                  boardSide === 'back' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                MAIN (Back)
              </button>
              <button
                onClick={() => setBoardSide('split')}
                className={`px-2.5 py-1 rounded flex items-center gap-1 transition ${
                  boardSide === 'split' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Columns className="w-3 h-3" />
                <span>SPLIT VIEW</span>
              </button>
            </div>

            {/* Layer Visibility Toggles */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none text-xs">
              <label className="flex items-center gap-1 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showPads}
                  onChange={(e) => setShowPads(e.target.checked)}
                  className="rounded border-slate-700 text-cyan-600 bg-slate-900 focus:ring-0"
                />
                <span>Pads</span>
              </label>
              <label className="flex items-center gap-1 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showTraces}
                  onChange={(e) => setShowTraces(e.target.checked)}
                  className="rounded border-slate-700 text-cyan-600 bg-slate-900 focus:ring-0"
                />
                <span>Traces</span>
              </label>
              <label className="flex items-center gap-1 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showNetGlow}
                  onChange={(e) => setShowNetGlow(e.target.checked)}
                  className="rounded border-slate-700 text-emerald-500 bg-slate-900 focus:ring-0"
                />
                <span className="text-emerald-400 font-bold">Net Glow</span>
              </label>
              <label className="flex items-center gap-1 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showDesignators}
                  onChange={(e) => setShowDesignators(e.target.checked)}
                  className="rounded border-slate-700 text-cyan-600 bg-slate-900 focus:ring-0"
                />
                <span>Designators</span>
              </label>
              <label className="flex items-center gap-1 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showGRValues}
                  onChange={(e) => setShowGRValues(e.target.checked)}
                  className="rounded border-slate-700 text-cyan-600 bg-slate-900 focus:ring-0"
                />
                <span>GR</span>
              </label>
            </div>

            {/* Pro Zoom, Rotate, Pan & HD Upload Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-slate-900 rounded-lg border border-slate-800 p-0.5">
                <button
                  onClick={() => setZoomLevel((z) => Math.max(0.6, Number((z - 0.25).toFixed(2))))}
                  className="p-1.5 text-slate-400 hover:text-white transition"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 font-mono text-xs text-cyan-300 font-bold min-w-[50px] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={() => setZoomLevel((z) => Math.min(10, Number((z + 0.25).toFixed(2))))}
                  className="p-1.5 text-slate-400 hover:text-white transition"
                  title="Zoom In (up to 1000%)"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={resetView}
                  className="p-1.5 text-slate-400 hover:text-white transition"
                  title="Reset 1:1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="p-1.5 text-slate-400 hover:text-white transition"
                  title="Rotate 90°"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* IndexedDB HD Schematic Upload */}
              <input
                ref={hdFileInputRef}
                type="file"
                accept="image/*,application/pdf"
                onChange={handleUploadHDFile}
                className="hidden"
              />
              <button
                onClick={() => hdFileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700 text-indigo-200 text-xs font-semibold transition"
                title="Upload full-resolution HD schematic or bitmap into IndexedDB (zero downsampling)"
              >
                <Upload className="w-3.5 h-3.5 text-indigo-400" />
                <span>{isMl ? 'എച്ച്.ഡി ഫയൽ (IndexedDB)' : 'Upload HD'}</span>
              </button>
            </div>
          </div>

          {/* Borneo-Style Clickable Color Legend Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none bg-slate-950/80 p-2 rounded-lg border border-slate-800 text-[11px] font-mono">
            <span className="text-slate-400 font-semibold px-1">{isMl ? 'ലൈൻ കളർ:' : 'Borneo Nets:'}</span>
            {legendItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveLegendColor(item.key)}
                className={`px-2 py-0.5 rounded-md flex items-center gap-1.5 transition ${
                  activeLegendColor === item.key
                    ? 'bg-slate-800 border border-slate-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Interactive Vector Canvas */}
          <div
            ref={bitmapContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={`relative bg-[#071510] border border-slate-800 rounded-xl overflow-hidden min-h-[460px] flex items-center justify-center p-4 shadow-inner ${
              isDragging ? 'cursor-grabbing' : zoomLevel > 1 ? 'cursor-grab' : 'cursor-default'
            }`}
          >
            {/* Microscope grid background */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage: `linear-gradient(to right, #1b4d3e 1px, transparent 1px), linear-gradient(to bottom, #1b4d3e 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
              }}
            />

            <div
              style={{
                transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel}) rotate(${rotation}deg)`,
                transformOrigin: 'center center',
              }}
              className="transition-transform duration-75 select-none w-full flex items-center justify-center"
            >
              {/* If SPLIT VIEW: Render Front and Back side-by-side */}
              {boardSide === 'split' ? (
                <div className="flex flex-col md:flex-row items-center gap-6 w-full max-w-5xl justify-center">
                  {renderBoardSvg('front', 'FRONT MOTHERBOARD (TOP)')}
                  {renderBoardSvg('back', 'BACK MOTHERBOARD (BOTTOM)')}
                </div>
              ) : (
                <div className="w-full max-w-xl flex justify-center">
                  {renderBoardSvg(boardSide, boardSide === 'front' ? 'FRONT MOTHERBOARD' : 'BACK MOTHERBOARD')}
                </div>
              )}
            </div>

            {/* Bottom Scale & Pan Tag */}
            <div className="absolute bottom-3 right-3 bg-slate-950/90 border border-slate-800 px-2.5 py-1 rounded text-[11px] font-mono text-slate-300">
              Zoom: <strong className="text-cyan-400">{Math.round(zoomLevel * 100)}%</strong>
              {zoomLevel > 1 && <span className="ml-2 text-slate-400">(Drag to pan)</span>}
            </div>
          </div>

          {/* Bottom Persistent Status Bar: COMPONENT | NET_NAME | Expected GR | Voltage | Complaint Fix Tip */}
          {selectedPad ? (
            <div className="bg-slate-950 border-2 border-cyan-500 rounded-xl p-4 shadow-2xl space-y-2 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-white">
                    {selectedPad.componentDesignator || selectedPad.id}
                  </span>
                  <span className="font-mono text-sm font-black text-cyan-300">
                    NET: {selectedPad.netName}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 uppercase font-semibold">
                    {selectedPad.boardSide?.toUpperCase() || 'BOARD'}
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                  <div className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    <span className="text-slate-400 mr-1.5 text-[10px] uppercase">Diode Drop:</span>
                    <strong className="text-cyan-300 font-bold">{selectedPad.expectedGR}</strong>
                  </div>
                  <div className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    <span className="text-slate-400 mr-1.5 text-[10px] uppercase">Operating Volt:</span>
                    <strong className="text-emerald-300 font-bold">{selectedPad.voltage}</strong>
                  </div>
                </div>
              </div>

              {/* Connected IC and Complaint Tip */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                <div>
                  <span className="text-slate-400 block font-semibold mb-0.5">
                    {isMl ? 'ബന്ധപ്പെട്ട ഐ.സി / റൂട്ട്:' : 'Connected IC & Route:'}
                  </span>
                  <p className="text-slate-200 font-mono bg-slate-900 p-2 rounded border border-slate-800">
                    {selectedPad.connectedIC}
                  </p>
                </div>
                <div>
                  <span className="text-amber-400 block font-bold mb-0.5 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{isMl ? 'കംപ്ലയിന്റ് ഫിക്സ് ടിപ്പ് (Complaint Fix Tip):' : 'Complaint Fix Tip:'}</span>
                  </span>
                  <p className="text-amber-200 bg-slate-900 p-2 rounded border border-slate-800">
                    {isMl ? selectedPad.complaintTipMl || selectedPad.notes : selectedPad.complaintTipEn || selectedPad.notes}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400 text-center">
              {isMl
                ? 'ബിറ്റ്‌മാപ്പിലെ ഏതെങ്കിലും പാഡിലോ കമ്പോണന്റിലോ ക്ലിക്ക് ചെയ്യുക. എല്ലാ കണക്റ്റഡ് പാഡുകളും പച്ച നിറത്തിൽ തെളിയുകയും (Net Glow), വോൾട്ടേജും പരിഹാര നിർദ്ദേശവും താഴെ കാണിക്കുകയും ചെയ്യും.'
                : 'Click any pad or component on the PCB above to illuminate all nodes on the same net (Net Glow) and display its diode reading, voltage, and complaint repair tip.'}
            </div>
          )}

          {/* Stored Full-Resolution HD Schematics in IndexedDB */}
          {hdFiles.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{isMl ? 'സംഭരിച്ച ഫുൾ-റെസലൂഷൻ HD സ്കീമാറ്റിക്കുകൾ (IndexedDB):' : 'Stored Full-Resolution HD Schematics (IndexedDB):'}</span>
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {(hdFiles[0].sizeBytes / (1024 * 1024)).toFixed(2)} MB uncompressed
                </span>
              </div>

              <div className="p-3 bg-slate-950 border border-indigo-900/60 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-300">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white truncate max-w-xs">{hdFiles[0].name}</h5>
                    <p className="text-[11px] text-slate-400">
                      {hdFiles[0].type} · {new Date(hdFiles[0].createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenLightbox(hdFiles[0].dataUrl, hdFiles[0].name)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View HD</span>
                  </button>
                  <a
                    href={hdFiles[0].dataUrl}
                    download={hdFiles[0].name}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 3: SUB-BOARD (CCB) */}
      {activeSubMode === 'subboard' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              {isMl
                ? 'സബ്-ബോർഡ് ഘടന (ടൈപ്പ്-സി പോർട്ട്, OVP ഐ.സി, പ്രൈമറി മൈക്ക്, ലൗഡ് സ്പീക്കർ കോൺടാക്റ്റുകൾ, ആന്റിന സ്വിച്ച്):'
                : 'Sub-board (CCB) layout showing Type-C, OVP IC, Main Mic, Speaker Spring Fingers, and Antenna traces:'}
            </span>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-hidden relative shadow-inner">
            <svg
              viewBox="0 0 600 240"
              className="w-full h-auto max-h-[340px] mx-auto filter drop-shadow-md select-none"
            >
              <defs>
                <linearGradient id="subGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>

              <rect x="30" y="20" width="540" height="200" rx="16" fill="url(#subGradient)" stroke="#334155" strokeWidth="2" />

              {/* Type-C Connector Housing */}
              <rect x="50" y="70" width="130" height="90" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
              <rect x="65" y="90" width="100" height="50" rx="4" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
              <text x="115" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                TYPE-C RECEPTACLE
              </text>
              <text x="115" y="130" fill="#94a3b8" fontSize="8" textAnchor="middle">
                VBUS 5V, D+, D-, CC1, CC2
              </text>

              {/* OVP Protection IC */}
              <rect x="210" y="55" width="55" height="55" rx="4" fill="#0c4a6e" stroke="#0ea5e9" strokeWidth="1.5" />
              <text x="237" y="85" fill="#7dd3fc" fontSize="9" fontWeight="bold" textAnchor="middle">
                OVP IC
              </text>
              <text x="237" y="98" fill="#bae6fd" fontSize="7" textAnchor="middle">
                OVER-VOLT
              </text>

              {/* Main Interconnect FPC to Motherboard */}
              <rect x="290" y="50" width="140" height="45" rx="4" fill="#065f46" stroke="#10b981" strokeWidth="2" />
              <text x="360" y="75" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">
                MAIN INTERCONNECT FPC
              </text>
              <text x="360" y="88" fill="#6ee7b7" fontSize="7" textAnchor="middle">
                VBUS · D+ / D- · CC · AUDIO · MIC
              </text>

              {/* Primary Microphone */}
              <circle cx="237" cy="165" r="18" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
              <circle cx="237" cy="165" r="4" fill="#000000" stroke="#fca5a5" strokeWidth="1" />
              <text x="237" y="198" fill="#f87171" fontSize="9" fontWeight="bold" textAnchor="middle">
                MAIN MIC
              </text>

              {/* Vibrator Motor Pads */}
              <rect x="310" y="145" width="45" height="40" rx="4" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="332" y="168" fill="#fde68a" fontSize="8" fontWeight="bold" textAnchor="middle">VIB MOTOR</text>
              <text x="332" y="180" fill="#fef3c7" fontSize="7" textAnchor="middle">+ / - PADS</text>

              {/* Loud Speaker Spring Finger Contacts */}
              <rect x="380" y="145" width="50" height="40" rx="4" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="405" y="168" fill="#fecdd3" fontSize="8" fontWeight="bold" textAnchor="middle">SPK PADS</text>
              <text x="405" y="180" fill="#ffe4e6" fontSize="7" textAnchor="middle">OUT+ / OUT-</text>

              {/* RF Antenna Coaxial Connector */}
              <circle cx="500" cy="100" r="14" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
              <circle cx="500" cy="100" r="4" fill="#a5b4fc" />
              <text x="500" y="130" fill="#c7d2fe" fontSize="9" fontWeight="bold" textAnchor="middle">
                RF COAXIAL
              </text>
              <text x="500" y="143" fill="#818cf8" fontSize="7" textAnchor="middle">
                ANTENNA JACK
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: COMBO / FOLDER CONNECTIONS & INTERACTIVE CAPACITOR DIAGRAM */}
      {activeSubMode === 'combo' && (
        <div className="space-y-6">
          {/* Interactive Combo Display FPC-to-Capacitor Diagram */}
          <ComboFpcDiagram lang={lang} />

          {/* Cross-Compatibility Warning Card */}
          {device.compatibleFolders && device.compatibleFolders.length > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/80 text-xs text-amber-200 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-bold mb-0.5">
                  {isMl ? 'കോംബോ ഫിറ്റിംഗ് & യൂണിവേഴ്സൽ മാച്ച് കുറിപ്പ്:' : 'Folder Cross-Compatibility & Bench Note:'}
                </strong>
                <p className="leading-relaxed">
                  {isMl
                    ? `ഈ മോഡലിന്റെ ഡിസ്പ്ലേ ഫോൾഡർ (${device.compatibleFolders.join(', ')}) എന്നിവയിൽ കൃത്യമായി ചേരും. ഇൻസെൽ (Incell) ഫോൾഡറുകൾ ഉപയോഗിക്കുമ്പോൾ ഫ്രെയിം ഗ്ലൂ ഗ്രൂവ് ക്ലീൻ ചെയ്യുക.`
                    : `This model shares an identical display folder / pinout with (${device.compatibleFolders.join(', ')}). When replacing with Copy/Incell displays, clean the frame bezel thoroughly.`}
                </p>
              </div>
            </div>
          )}

          {/* Pinout Table */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                <Tv className="w-4 h-4 text-amber-400" />
                <span>{isMl ? 'കോംബോ പിൻഔട്ട് & വോൾട്ടേജ് ടേബിൾ' : 'Combo FPC Pinout & Voltage Reference'}</span>
              </h4>

              {/* Subsystem filter buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                <button
                  onClick={() => setComboFilter('all')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                    comboFilter === 'all'
                      ? 'bg-amber-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  All Pins ({comboPins.length})
                </button>
                <button
                  onClick={() => setComboFilter('display')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition ${
                    comboFilter === 'display'
                      ? 'bg-cyan-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  <Tv className="w-3 h-3" />
                  <span>Display</span>
                </button>
                <button
                  onClick={() => setComboFilter('touch')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition ${
                    comboFilter === 'touch'
                      ? 'bg-purple-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  <Fingerprint className="w-3 h-3" />
                  <span>Touch</span>
                </button>
                <button
                  onClick={() => setComboFilter('backlight')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition ${
                    comboFilter === 'backlight'
                      ? 'bg-amber-500 text-slate-950 font-bold shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>Backlight</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800 shadow-inner">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 font-mono uppercase text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">Pin #</th>
                    <th className="px-3 py-2.5">Line / Rail Name</th>
                    <th className="px-3 py-2.5">Subsystem</th>
                    <th className="px-3 py-2.5">Expected GR (Diode)</th>
                    <th className="px-3 py-2.5">Operating Voltage</th>
                    <th className="px-3 py-2.5">Fault Symptom (തകരാർ ലക്ഷണം)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  {filteredComboPins.map((pin, idx) => (
                    <tr key={idx} className="hover:bg-slate-850/50 transition">
                      <td className="px-3 py-2.5 font-mono font-bold text-slate-400">{pin.pinNumber}</td>
                      <td className="px-3 py-2.5 font-mono font-bold text-white">
                        {pin.lineName}
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                            pin.subSystem === 'display'
                              ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                              : pin.subSystem === 'touch'
                              ? 'bg-purple-950 text-purple-300 border border-purple-800'
                              : pin.subSystem === 'backlight'
                              ? 'bg-amber-950 text-amber-300 border border-amber-800'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {pin.subSystem}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold text-cyan-300">
                        {pin.expectedGR}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-emerald-300">
                        {pin.normalVoltage}
                      </td>
                      <td className="px-3 py-2.5 text-slate-200">
                        <div className="font-semibold text-rose-300">
                          {isMl ? pin.faultSymptomMl : pin.faultSymptomEn}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {isMl ? pin.functionMl : pin.functionEn}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
