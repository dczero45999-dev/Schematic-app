export type Language = 'en' | 'ml';

export type DiodeStatus = 'normal' | 'short' | 'open' | 'leakage' | 'gnd' | 'nc';

export type PlatformType = 'android';

export interface PinEntry {
  id: string;
  pinNumber: string;
  railName: string;
  expectedGR: string; // e.g. "0.450" or "OL" or "0.000" (GND)
  measuredGR?: string; // Technician's live measured reading
  notes?: string;
}

export interface BoardConnector {
  id: string;
  name: string; // e.g. "Display & Touch FPC (J4502)", "Charging Port / Flex"
  type: 'fpc' | 'ic' | 'battery' | 'sub_board' | 'test_points';
  pins: PinEntry[];
  photos?: string[]; // compressed base64 images
  schematicNote?: string;
}

export interface ComboPinEntry {
  pinNumber: string;
  lineName: string;
  subSystem: 'display' | 'touch' | 'backlight' | 'passthrough';
  functionEn: string;
  functionMl: string;
  expectedGR: string; // e.g. "0.380" or "OL"
  normalVoltage: string; // e.g. "+5.5V", "1.8V", "18V-25V"
  faultSymptomEn: string; // e.g. "Open = No Light / Black Screen"
  faultSymptomMl: string;
}

export interface DeviceBoard {
  id: string;
  platform: PlatformType; // 'android'
  brand: string; // "Samsung", "Xiaomi", "Redmi", "POCO", "Vivo", "iQOO", "Oppo", "Realme", "OnePlus", "Motorola", "Google Pixel", "Nothing", "Infinix", "Tecno"
  brandGroup?: string; // For grouping in UI (e.g. "Samsung", "Xiaomi / Redmi / POCO", etc.)
  model: string; // e.g. "Galaxy S24", "Realme 6", "Redmi Note 13"
  boardNumber?: string; // e.g. "Qualcomm SM6225", "MT6768"
  parentModelId?: string; // Link to parent model (e.g., Realme 6 for Narzo 20 Pro)
  parentModelName?: string;
  subModels?: string[]; // e.g. ["Realme Narzo 20 Pro"]
  compatibleFolders?: string[]; // e.g. ["Realme 6", "Realme 6s", "Narzo 20 Pro"]
  comboPins?: ComboPinEntry[];
  connectors: BoardConnector[];
  photos?: string[];
  createdAt: string;
  updatedAt: string;
}

export type PartQuality = 'OG' | 'Copy' | 'Incell' | 'Pulled' | 'OLED' | 'Refurbished';

export type PartCategory = 'display' | 'battery' | 'charging' | 'ic' | 'camera' | 'housing' | 'speaker';

export interface SparePart {
  id: string;
  model: string; // e.g. "Redmi Note 11"
  partName: string; // e.g. "OLED Display Combo"
  category: PartCategory;
  quality: PartQuality;
  supplierName: string; // e.g. "Penta Wholesale Kochi"
  buyPrice: number; // in INR ₹
  customerPrice: number; // in INR ₹
  warranty: string; // e.g. "6 Months", "Testing Warranty"
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' | 'order_on_demand';
  notes?: string;
  updatedAt: string;
}

export interface DiagnosticStep {
  id: string;
  titleEn: string;
  titleMl: string;
  descriptionEn?: string;
  descriptionMl?: string;
  completed: boolean;
  isCustom?: boolean;
  microscopeTip?: string;
}

export type FaultCategory =
  | 'power'
  | 'charging'
  | 'display'
  | 'touch'
  | 'camera'
  | 'audio'
  | 'network'
  | 'bootloop';

export interface DiagnosticFault {
  id: string;
  key: string;
  category: FaultCategory;
  titleEn: string;
  titleMl: string;
  symptomsEn: string;
  symptomsMl: string;
  probableFaultyICEn: string; // Probable faulty IC or component
  probableFaultyICMl: string;
  voltageChecksEn: string; // Key operating voltage checks
  voltageChecksMl: string;
  grChecksEn: string; // Diode mode test rail values
  grChecksMl: string;
  solutionEn: string; // Practical bench repair solution
  solutionMl: string;
  steps: DiagnosticStep[];
}

export type JobStatus = 'received' | 'diagnosing' | 'waiting_parts' | 'ready' | 'delivered' | 'returned';

export interface JobSheet {
  id: string;
  jobNumber: string; // e.g. "FB-1042"
  customerName: string;
  customerPhone: string;
  deviceModel: string;
  deviceColor?: string;
  passcodePattern?: string;
  issueDescription: string;
  status: JobStatus;
  partsCost: number; // ₹
  laborCost: number; // ₹
  totalQuote: number; // ₹
  advancePaid?: number; // ₹
  photos?: string[];
  technicianNotes?: string;
  receivedDate: string;
  completedDate?: string;
}

export interface AppBackupData {
  version: number;
  timestamp: string;
  boards: DeviceBoard[];
  parts: SparePart[];
  jobs: JobSheet[];
  solutions?: HardwareSolution[];
  customFaults?: DiagnosticFault[];
  activeChecklistState?: Record<string, string[]>;
}

// Module 2: Interactive Bitmap & Board View Types
export type BoardViewSubMode = 'motherboard' | 'subboard' | 'bitmap' | 'split' | 'combo';

export interface BitmapPad {
  id: string;
  x: number;
  y: number;
  label?: string;
  componentDesignator?: string; // e.g. "R74702", "C102", "L301", "J2100_PIN_1", "U2700_BALL_A1"
  boardSide?: 'front' | 'back' | 'sub';
  radius?: number;
  netName: string;
  connectedIC: string;
  expectedGR: string;
  voltage: string;
  padType: 'signal' | 'power' | 'gnd' | 'nc';
  netType?: 'power' | 'usb_dp' | 'usb_dm' | 'mic_bl' | 'speaker' | 'mipi' | 'bias' | 'gnd';
  complaintTipEn?: string;
  complaintTipMl?: string;
  notes?: string;
}

// Module 3: Hardware Solutions Hub Types
export type SolutionFaultType =
  | 'charging'
  | 'light'
  | 'graphics'
  | 'touch'
  | 'network'
  | 'sim'
  | 'audio'
  | 'wifi'
  | 'camera'
  | 'dead';

export type HardwareSection =
  | 'Display Light'
  | 'Touch Screen'
  | 'Network / PA'
  | 'Speaker / Mic'
  | 'Wi-Fi / Bluetooth'
  | 'Charging / USB'
  | 'Display Graphics'
  | 'SIM Card'
  | 'Dead'
  | 'Camera';

export interface HardwareSolutionItem {
  id: string;
  section: HardwareSection;
  brand: string;
  title: string;
  symptoms: string;
  keyLines: string;
  likelyParts: string;
  steps: string[];
  photoUrl?: string;
  userNotes?: string;
  photos?: string[];
  updatedAt?: string;
}

export type HardwareSolution = HardwareSolutionItem;

// Module 1: Tools & Meters Types
export type ToolMeterType =
  | 'multimeter'
  | 'power_supply'
  | 'usb_meter'
  | 'smd_station'
  | 'oscilloscope'
  | 'thermal_rosin';

// Module 12: Easy Solutions Quick Fixes
export interface EasySolution {
  id: string;
  category: 'restart' | 'port' | 'connector' | 'static' | 'charging' | 'headphone' | 'mic';
  titleEn: string;
  titleMl: string;
  quickFixEn: string;
  quickFixMl: string;
  stepsEn: string[];
  stepsMl: string[];
  precautionEn: string;
  precautionMl: string;
  successRate: string; // e.g. "90% Fast Fix"
  timeMinutes: string; // e.g. "1 - 2 mins"
}

// Module 14: Keypad Phones Repairing Hub
export interface KeypadProblem {
  id: string;
  category: 'keypad' | 'power' | 'display' | 'charging' | 'network' | 'audio' | 'misc';
  titleEn: string;
  titleMl: string;
  symptomsEn: string;
  symptomsMl: string;
  stepsEn: string[];
  stepsMl: string[];
  jumperGuideEn: string;
  jumperGuideMl: string;
  keyVoltages?: string;
  expectedGR?: string;
}

export interface KeypadModel {
  id: string;
  brand: string;
  model: string;
  chipset?: string; // e.g. "Spreadtrum SC6531", "MediaTek MT6261"
  displayType?: string; // e.g. "1.8 inch SPI Solder flex 14-pin / 24-pin"
  batteryModel?: string; // e.g. "BL-5C", "BP-4L", "AB463446BU"
  chargingConnector?: string; // e.g. "Micro-USB 5-pin" or "Nokia 2.0mm Pin"
  problems: KeypadProblem[];
  notes?: string;
}

// Module 15: Phone Health Checkup
export type CheckupCategory =
  | 'Battery & Power'
  | 'Charging & USB'
  | 'Display & Touch'
  | 'Audio & Mic'
  | 'Camera & Sensors'
  | 'Network & SIM'
  | 'Storage & Performance'
  | 'Board-Level & RF (Advanced)'
  | 'Pre-Delivery QA';

export type CheckLevel = 'Standard' | 'Advanced';
export type CheckStatus = 'pending' | 'pass' | 'fail';

export interface HealthCheckItem {
  id: string;
  category: CheckupCategory;
  level: CheckLevel;
  title: string;
  method: string;
  passCriteria: string;
  status: CheckStatus;
  note?: string;
}

export interface HardwareTestTile {
  id: string;
  nameEn: string;
  nameMl: string;
  iconName: string;
  status: 'pending' | 'passed' | 'failed' | 'skipped';
  scoreImpact: number;
}

// Module 16: Universal List (Master Schematics Tool)
export type UniversalFolderId =
  | 'combo'
  | 'battery'
  | 'connector'
  | 'frame'
  | 'flex'
  | 'subboard'
  | 'mainflex'
  | 'ringer';

export interface UniversalEntry {
  id: string;
  folderId: UniversalFolderId;
  brand?: string;
  groupCode: string;
  compatibleModels: string;
  price: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Module 17: Worldwide GR Model Directory
export interface GrModelDirectoryItem {
  id: string;
  brand: string;
  category: 'Android' | 'Keypad';
  series: string;
  models: string[];
}

// Module 18: Brand-wise Fault & Solution Guide
export interface FaultSolutionEntry {
  id: string;
  brand: string;
  category: 'Android' | 'Keypad';
  severity: 'Level 1 - Basic' | 'Level 2 - Hardware' | 'Level 3 - Chip-Level';
  models: string;
  complaint: string;
  likelyCause: string;
  solutionSteps: string[];
  checkPoints: string;
}
// Module 19: Tools, Heat Presets & Workshop Advice
export type ToolCategory =
  | 'Diagnostics'
  | 'Soldering & Rework'
  | 'Opening & Prep'
  | 'OCA & Display Refurb'
  | 'Software & Flashing'
  | 'Consumables & Safety';

export interface ToolItem {
  id: string;
  name: string;
  category: ToolCategory;
  usage: string;
  advisableTip: string;
  examples?: string;
}

export interface HeatPresetItem {
  id: string;
  task: string;
  hotAirTemp: string;
  airflow: string;
  ironTemp: string;
  notes: string;
}

export interface ToolAdviceItem {
  id: string;
  type: 'Do' | 'Avoid';
  title: string;
  detail: string;
}

// Module 20: Parts & Price List (INR)
export type InrPartCategory =
  | 'Display / Combo'
  | 'Battery'
  | 'CC Board / Charging'
  | 'Speaker / Mic / Ringer'
  | 'IC & Board Parts'
  | 'Body / Back Panel / Keys';

export interface PartPriceItem {
  id: string;
  category: InrPartCategory;
  brand: string;
  modelOrPart: string;
  quality: string;
  priceInr: number;
  maxPriceInr?: number;
  supplierRef: string;
  notes?: string;
  wholesalePrice?: number;
  retailCharge?: number;
}

// Module 21: Fault Tree (Diagnostic Decision Tree)
export type FaultLevel = 'Level 1 - Small' | 'Level 2 - Medium' | 'Level 3 - Big (Chip-Level)';

export interface FaultTreeBranch {
  id: string;
  level: FaultLevel;
  condition: string;
  check: string;
  solution: string;
  keyLineOrPart: string;
}

export interface FaultTreeRoot {
  id: string;
  problem: string;
  category: 'Power' | 'Charging' | 'Display' | 'Network' | 'Audio' | 'Camera & Sensors' | 'Software' | 'Physical';
  summary: string;
  branches: FaultTreeBranch[];
}
