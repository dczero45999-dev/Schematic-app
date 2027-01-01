import { DeviceBoard, SparePart, DiagnosticFault, JobSheet } from '../types';
import { COMPREHENSIVE_FAULTS } from './faultEncyclopedia';
import { generatePreloadedBoards } from './modelDirectory';

const BASE_BOARDS: DeviceBoard[] = [
  {
    id: 'board-redmi-note-11',
    platform: 'android',
    brand: 'Redmi',
    brandGroup: 'Xiaomi / Redmi / POCO',
    model: 'Redmi Note 11 (4G)',
    boardNumber: 'Qualcomm Snapdragon 680 (SM6225)',
    createdAt: '2026-01-15T09:00:00Z',
    updatedAt: '2026-03-20T11:00:00Z',
    photos: [],
    connectors: [
      {
        id: 'conn-rn11-sub',
        name: 'Sub-board to Mainboard FPC Connector',
        type: 'sub_board',
        schematicNote: 'Carries USB 5V, Fast Charge lines, Mic, Vibrator and Lower Antenna.',
        photos: [],
        pins: [
          { id: 'p21', pinNumber: '1-3', railName: 'VBUS_5V_IN', expectedGR: '0.580', notes: 'Charging 5V-9V VBUS from Type-C port' },
          { id: 'p22', pinNumber: '5', railName: 'USB_DP (D+)', expectedGR: '0.640', notes: 'USB 2.0 Data Positive to PMIC/CPU' },
          { id: 'p23', pinNumber: '6', railName: 'USB_DM (D-)', expectedGR: '0.640', notes: 'USB 2.0 Data Negative' },
          { id: 'p24', pinNumber: '8', railName: 'CC1_TYPE_C', expectedGR: '0.590', notes: 'Type-C configuration channel 1' },
          { id: 'p25', pinNumber: '9', railName: 'CC2_TYPE_C', expectedGR: '0.590', notes: 'Type-C configuration channel 2' },
          { id: 'p26', pinNumber: '12', railName: 'SPK_OUT_P', expectedGR: '0.490', notes: 'Loudspeaker output positive' },
          { id: 'p27', pinNumber: '13', railName: 'SPK_OUT_N', expectedGR: '0.490', notes: 'Loudspeaker output negative' },
          { id: 'p28', pinNumber: '16', railName: 'GND', expectedGR: '0.000', notes: 'Ground' },
        ],
      },
      {
        id: 'conn-rn11-oled',
        name: 'AMOLED Display FPC Connector',
        type: 'fpc',
        schematicNote: 'Samsung 90Hz AMOLED panel interface.',
        photos: [],
        pins: [
          { id: 'p29', pinNumber: '2', railName: 'VDD_1V8_IO', expectedGR: '0.410', notes: '1.8V digital logic supply from PMIC' },
          { id: 'p30', pinNumber: '4', railName: 'VDD_3V0_DISP', expectedGR: '0.540', notes: '3.0V analog power to display panel' },
          { id: 'p31', pinNumber: '7', railName: 'MIPI_DSI0_CLK_P', expectedGR: '0.380', notes: 'MIPI clock positive' },
          { id: 'p32', pinNumber: '8', railName: 'MIPI_DSI0_CLK_N', expectedGR: '0.380', notes: 'MIPI clock negative' },
          { id: 'p33', pinNumber: '11', railName: 'DISP_RESET_N', expectedGR: '0.510', notes: 'Display reset line from CPU' },
          { id: 'p34', pinNumber: '14', railName: 'DISP_TE', expectedGR: '0.550', notes: 'Tearing effect sync pin' },
          { id: 'p35', pinNumber: '18', railName: 'TOUCH_I2C_SCL', expectedGR: '0.620', notes: 'Touchscreen I2C clock' },
          { id: 'p36', pinNumber: '19', railName: 'TOUCH_I2C_SDA', expectedGR: '0.620', notes: 'Touchscreen I2C data' },
        ],
      },
      {
        id: 'conn-rn11-pmic',
        name: 'PM6150 / PM6125 Power Rails (Capacitors Test Points)',
        type: 'test_points',
        schematicNote: 'Probe large capacitors surrounding main PMIC under shield.',
        photos: [],
        pins: [
          { id: 'p37', pinNumber: 'C1021', railName: 'VSYS / VPH_PWR', expectedGR: '0.395', notes: 'Main system bus. If 0.000, whole phone is shorted' },
          { id: 'p38', pinNumber: 'L1001', railName: 'VREG_S1A_0V8_CORE', expectedGR: '0.038', notes: 'CPU Core low-resistance buck rail. Normal ~0.03-0.05' },
          { id: 'p39', pinNumber: 'C1045', railName: 'VREG_L5A_1V8', expectedGR: '0.415', notes: 'Always-on 1.8V LDO logic rail' },
          { id: 'p40', pinNumber: 'C1060', railName: 'VREG_L19A_2V8', expectedGR: '0.520', notes: '2.8V sensor & display rail' },
        ],
      },
    ],
  },
  {
    id: 'board-samsung-a51',
    platform: 'android',
    brand: 'Samsung',
    brandGroup: 'Samsung',
    model: 'Galaxy A50 / A51 (SM-A515F)',
    boardNumber: 'Exynos 9611 Motherboard',
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-03-18T16:00:00Z',
    photos: [],
    connectors: [
      {
        id: 'conn-a51-fpc',
        name: 'Main to Sub-board FPC Connector (HD700)',
        type: 'fpc',
        schematicNote: 'Known for loose solder joints causing no-charging & mic issues.',
        photos: [],
        pins: [
          { id: 'p41', pinNumber: '1-4', railName: 'VBUS_IN_5V', expectedGR: '0.550', notes: '5V charging bus from Type-C sub-board' },
          { id: 'p42', pinNumber: '6', railName: 'IF_PMIC_SDA', expectedGR: '0.620', notes: 'S2MU106 Sub-PMIC I2C Data' },
          { id: 'p43', pinNumber: '7', railName: 'IF_PMIC_SCL', expectedGR: '0.620', notes: 'S2MU106 Sub-PMIC I2C Clock' },
          { id: 'p44', pinNumber: '10', railName: 'USB_DP', expectedGR: '0.680', notes: 'USB Data Positive' },
          { id: 'p45', pinNumber: '11', railName: 'USB_DM', expectedGR: '0.680', notes: 'USB Data Negative' },
          { id: 'p46', pinNumber: '18', railName: 'MAIN_MIC_IN', expectedGR: '0.510', notes: 'Primary microphone bias line' },
          { id: 'p47', pinNumber: '24', railName: 'GND', expectedGR: '0.000', notes: 'Chassis ground pins' },
        ],
      },
      {
        id: 'conn-a51-disp',
        name: 'Super AMOLED Display Connector (HDC701)',
        type: 'fpc',
        schematicNote: 'Display FPC connector near battery bay.',
        photos: [],
        pins: [
          { id: 'p48', pinNumber: '3', railName: 'ELVDD_4V6', expectedGR: '0.520', notes: 'OLED positive supply from display PMIC' },
          { id: 'p49', pinNumber: '5', railName: 'ELVSS_-4V4', expectedGR: '0.590', notes: 'OLED negative bias supply' },
          { id: 'p50', pinNumber: '9', railName: 'VDD_1V8_AP', expectedGR: '0.410', notes: '1.8V AP IO rail' },
          { id: 'p51', pinNumber: '14', railName: 'TSP_SCL_1V8', expectedGR: '0.620', notes: 'Touch panel I2C SCL' },
          { id: 'p52', pinNumber: '15', railName: 'TSP_SDA_1V8', expectedGR: '0.620', notes: 'Touch panel I2C SDA' },
        ],
      },
    ],
  },
  {
    id: 'board-poco-x3-pro',
    platform: 'android',
    brand: 'POCO',
    brandGroup: 'Xiaomi / Redmi / POCO',
    model: 'Poco X3 / X3 Pro (Vayu)',
    boardNumber: 'Qualcomm Snapdragon 860 + PM7150',
    createdAt: '2026-02-12T12:00:00Z',
    updatedAt: '2026-03-25T17:00:00Z',
    photos: [],
    connectors: [
      {
        id: 'conn-poco-pmic',
        name: 'PM7150 / PM7150A Main Power Rails',
        type: 'ic',
        schematicNote: 'Known CPU dry-solder joint (reballing needed if PMIC rails are intact but CPU does not boot).',
        photos: [],
        pins: [
          { id: 'p53', pinNumber: 'C1201', railName: 'VPH_PWR', expectedGR: '0.395', notes: 'System Power rail from battery/charger' },
          { id: 'p54', pinNumber: 'L1202', railName: 'VDD_APC0_0V8', expectedGR: '0.035', notes: 'CPU Silver cluster core voltage (low Ohm normal)' },
          { id: 'p55', pinNumber: 'L1203', railName: 'VDD_APC1_0V8', expectedGR: '0.035', notes: 'CPU Gold cluster core voltage' },
          { id: 'p56', pinNumber: 'C1240', railName: 'VREG_L5A_1V8', expectedGR: '0.415', notes: '1.8V Always-on logic power' },
          { id: 'p57', pinNumber: 'C1255', railName: 'VDD_LPDDR4X_1V1', expectedGR: '0.220', notes: 'RAM VDD rail. If 0.000, reball CPU/RAM' },
        ],
      },
      {
        id: 'conn-poco-fpc',
        name: 'Main to Sub-board Charging FPC',
        type: 'fpc',
        schematicNote: 'Check pins after drop impact; connector solder pads crack often.',
        photos: [],
        pins: [
          { id: 'p58', pinNumber: '1-2', railName: 'VBUS_5V', expectedGR: '0.575', notes: 'Type-C 33W Fast charge input' },
          { id: 'p59', pinNumber: '5', railName: 'USB_DP', expectedGR: '0.640', notes: 'Data Plus' },
          { id: 'p60', pinNumber: '6', railName: 'USB_DM', expectedGR: '0.640', notes: 'Data Minus' },
          { id: 'p61', pinNumber: '8', railName: 'CC1', expectedGR: '0.590', notes: 'Type-C CC1' },
          { id: 'p62', pinNumber: '9', railName: 'CC2', expectedGR: '0.590', notes: 'Type-C CC2' },
        ],
      },
    ],
  },
  {
    id: 'board-vivo-y20',
    platform: 'android',
    brand: 'Vivo',
    brandGroup: 'Vivo / iQOO',
    model: 'Vivo Y20 / Y20G / Y12s',
    boardNumber: 'MediaTek Helio G80 / Snapdragon 460',
    createdAt: '2026-02-18T14:00:00Z',
    updatedAt: '2026-03-22T10:00:00Z',
    photos: [],
    connectors: [
      {
        id: 'conn-y20-disp',
        name: 'LCD & Backlight FPC Connector',
        type: 'fpc',
        schematicNote: 'Inspect backlight anode diode if phone is on but black screen.',
        photos: [],
        pins: [
          { id: 'p63', pinNumber: '1', railName: 'LED_ANODE (+)', expectedGR: '0.560', notes: 'Backlight boost voltage (20V - 30V when active)' },
          { id: 'p64', pinNumber: '2', railName: 'LED_CATHODE_1 (-)', expectedGR: '0.610', notes: 'Backlight feedback cathode 1' },
          { id: 'p65', pinNumber: '3', railName: 'LED_CATHODE_2 (-)', expectedGR: '0.610', notes: 'Backlight feedback cathode 2' },
          { id: 'p66', pinNumber: '6', railName: 'VCC_1V8_LCD', expectedGR: '0.410', notes: '1.8V LCD digital supply' },
          { id: 'p67', pinNumber: '12', railName: 'TP_I2C_SDA', expectedGR: '0.630', notes: 'Touchscreen SDA' },
          { id: 'p68', pinNumber: '13', railName: 'TP_I2C_SCL', expectedGR: '0.630', notes: 'Touchscreen SCL' },
        ],
      },
    ],
  },
];

const preloadedBoards = generatePreloadedBoards();
const uniqueBoardsMap = new Map<string, DeviceBoard>();
const seenModelNames = new Set<string>();

for (const b of BASE_BOARDS) {
  uniqueBoardsMap.set(b.id, b);
  seenModelNames.add(b.model.toLowerCase().trim());
}

for (const p of preloadedBoards) {
  const normModel = p.model.toLowerCase().trim();
  if (!seenModelNames.has(normModel) && !uniqueBoardsMap.has(p.id)) {
    uniqueBoardsMap.set(p.id, p);
    seenModelNames.add(normModel);
  }
}

export const INITIAL_BOARDS: DeviceBoard[] = Array.from(uniqueBoardsMap.values());

export const INITIAL_PARTS: SparePart[] = [];

export const INITIAL_FAULTS: DiagnosticFault[] = COMPREHENSIVE_FAULTS;

export const INITIAL_JOBS: JobSheet[] = [];
