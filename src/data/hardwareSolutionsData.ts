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
}

export const HARDWARE_SECTIONS: HardwareSection[] = [
  'Display Light',
  'Touch Screen',
  'Network / PA',
  'Speaker / Mic',
  'Wi-Fi / Bluetooth',
  'Charging / USB',
  'Display Graphics',
  'SIM Card',
  'Dead',
  'Camera',
];

export const HARDWARE_BRANDS: string[] = [
  'All Brands',
  'Samsung',
  'Xiaomi / Redmi / POCO',
  'Vivo / iQOO',
  'Oppo',
  'Realme',
  'OnePlus',
  'Huawei',
  'Honor',
  'Google Pixel',
  'Motorola / Lenovo',
  'Sony Xperia',
  'Nokia / HMD',
  'Tecno / Infinix / Itel',
  'Nothing / CMF',
  'LG / HTC / Asus / ZTE',
  'Keypad Phones',
];

const BASE_TEMPLATES: Omit<HardwareSolutionItem, 'id' | 'brand'>[] = [
  {
    section: 'Display Light',
    title: 'No Backlight / Dim Display Visible Under Torch',
    symptoms: 'Phone powers on, touch responds, faint image visible under bright light, backlight stays dark.',
    keyLines: 'LED_A (Anode / +), LED_K1 / LED_K2 (Cathode / -), VPH_PWR, PWM / CABC',
    likelyParts: 'Display FPC, Boost Coil, Schottky Diode, Backlight IC, Display Flex',
    steps: [
      'Test with a known-good display combo first to rule out a blown LCD backlight strip.',
      'Clean the display FPC connector with IPA and inspect for burnt or corroded LED_A / LED_K pins.',
      'Check diode-mode (GR) readings on LED_A and LED_K pins.',
      'Check continuity across the boost coil and test the Schottky diode for open or short.',
      'Verify VPH_PWR reaches the backlight IC input; replace coil, diode, or Backlight IC as needed.',
    ],
  },
  {
    section: 'Touch Screen',
    title: 'Touch Not Working / Partial Dead Zone / Ghost Touch',
    symptoms: 'Display graphics are normal, but screen does not respond to touch or presses randomly.',
    keyLines: 'TP_VDD (1.8V / 3.0V), TP_RST, TP_INT, I2C (SDA / SCL) or SPI lines',
    likelyParts: 'Display/Touch Combo, Touch FPC Connector, Pull-up Resistors, Touch IC',
    steps: [
      'Remove thick/cracked tempered glass and test with a known-good combo before board work.',
      'Inspect touch FPC pins for bent contacts, moisture residue, or missing nearby SMD components.',
      'Check 1.8V / 3.0V touch supply voltage while the screen is awake.',
      'Measure diode-mode (GR) on TP_RST, TP_INT, and SDA/SCL (or SPI) pins for any OL (open) or short.',
      'Jumper broken line or replace faulty pull-up resistor / Touch IC.',
    ],
  },
  {
    section: 'Network / PA',
    title: 'No Service / Emergency Calls Only / Weak Signal',
    symptoms: 'SIM is detected, but signal bars show empty, X, or drop indoors.',
    keyLines: 'RF_ANT, RFFE_CLK / RFFE_DATA, VPA / APT, VPH_PWR, 26MHz/38.4MHz Clock',
    likelyParts: 'Coaxial Antenna Cable, Sub-board Antenna Pads, RF PA, Antenna Switch, WTR/SDR Transceiver',
    steps: [
      'Check IMEI (*#06#) and Baseband version in Settings first to confirm modem status.',
      'Verify the coaxial antenna cable is snapped tightly on both mainboard and sub-board.',
      'Inspect sub-board and middle-frame antenna spring contacts for dirt or bent pins.',
      'Check VPH_PWR and VPA rails around 2G/4G/5G PA for short or overheating.',
      'Check RFFE_CLK / RFFE_DATA GR readings and replace faulty PA, antenna switch, or transceiver.',
    ],
  },
  {
    section: 'Speaker / Mic',
    title: 'No Ringer / No Earpiece / Caller Cannot Hear (Mic Dead)',
    symptoms: 'Low, distorted, or completely missing audio during calls or media playback.',
    keyLines: 'SPK_P / SPK_N, RCV_P / RCV_N, MIC_BIAS, MIC_P / MIC_N, I2S',
    likelyParts: 'Ringer Box, Earpiece Capsule, Sub-board Mic, Main-to-Sub Flex, Audio Amplifier / Codec IC',
    steps: [
      'Ensure Bluetooth is off and clean speaker grills / mic pinholes gently with a soft brush.',
      'Test speaker/earpiece resistance with a multimeter (usually ~6Ω–32Ω) and replace if open.',
      'Re-seat or swap the main-to-sub flex strip and CC sub-board for bottom mic/ringer issues.',
      'Check continuity and GR on SPK_P/N or MIC_P/N lines from connector toward Audio IC.',
      'Check Audio Amplifier / Codec IC power supply and replace if speaker and mic both fail.',
    ],
  },
  {
    section: 'Wi-Fi / Bluetooth',
    title: 'Wi-Fi / Bluetooth Greyed Out, Won’t Turn On, or Very Weak Range',
    symptoms: 'Toggle snaps back off, no networks appear, or signal drops a few feet from router.',
    keyLines: 'WCN_VDD (1.8V / 1.3V / 3.3V), BT/WIFI_ANT, Clock, RF_EN',
    likelyParts: 'Wi-Fi/BT Antenna Pad, Coaxial Cable, WCN IC, Crystal / Power Rail',
    steps: [
      'Check if MAC address appears in About Phone (missing MAC typically points to WCN IC or software).',
      'Inspect middle-frame Wi-Fi/BT antenna spring contacts and coax connection.',
      'Check WCN IC power rails and surrounding capacitors for shorts.',
      'Reflow, reball, or replace WCN IC if power rails are present and toggle stays greyed out.',
    ],
  },
  {
    section: 'Charging / USB',
    title: 'Not Charging / Slow Charging / Fake Charging / USB Not Detected',
    symptoms: '0A draw, icon shows without % increasing, moisture warning, or PC does not detect device.',
    keyLines: 'VBUS (5V/9V), D+ / D-, CC1 / CC2, BAT_ID, NTC / THERM, VPH_PWR',
    likelyParts: 'USB-C Port, CC Sub-board, Main-to-Sub Flex, OVP IC, Charging IC (BQ/PMI/PMIC)',
    steps: [
      'Clean lint/corrosion from the USB-C port and test with a known-good original cable and adapter.',
      'Check USB meter draw and swap the CC sub-board / main-to-sub flex if charging or data is intermittent.',
      'Measure 5V at VBUS input and verify voltage after the OVP IC.',
      'Check GR on D+ / D- (USB data & fast charge) and CC1 / CC2 (PD handshake) lines.',
      'Check BAT_ID / NTC lines for Battery Error or Temperature Too Low/High warnings.',
    ],
  },
  {
    section: 'Display Graphics',
    title: 'No Graphics / Blank Screen / White Display / Vertical Stripes',
    symptoms: 'Backlight turns on (or phone vibrates) with black, white, green, or scrambled screen.',
    keyLines: 'MIPI DSI (DATA_P/N, CLK_P/N), AVDD (+5.5V/+6V), AVEE (-5.5V/-6V), ELVDD / ELVSS, LCD_RST',
    likelyParts: 'Display Combo, Display FPC, 4-pin EMI Filter Coils, Graphics / Display Bias IC',
    steps: [
      'Disconnect battery and test with a known-good display combo first.',
      'Inspect display FPC connector for water damage, cracked pins, or missing nearby filters.',
      'Check continuity across all 4-pin MIPI EMI filter coils near the FPC connector.',
      'Measure display bias voltages (AVDD / AVEE for LCD, ELVDD / ELVSS for OLED) after power press.',
      'Replace open EMI filter or faulty Display Bias / Graphics IC as needed.',
    ],
  },
  {
    section: 'SIM Card',
    title: 'Insert SIM / SIM Not Detected / Only One SIM Works',
    symptoms: 'Phone shows No SIM or Invalid SIM even with a known-working SIM card.',
    keyLines: 'VSIM (1.8V / 3.0V), SIM_RST, SIM_CLK, SIM_DATA, SIM_CD (Card Detect)',
    likelyParts: 'SIM Tray, SIM Socket Pins, ESD/TVS Filter, Sub-board Flex, PMIC / CPU',
    steps: [
      'Test with a second working SIM card and clean gold contacts gently.',
      'Inspect SIM socket pins for bent, broken, or pushed-down springs.',
      'Measure diode-mode (GR) on all 6 SIM pins (VCC/VSIM, RST, CLK, GND, VPP, DATA) plus SIM_CD.',
      'If SIM_CD is open, test continuity/resistor toward CPU or PMIC.',
      'Replace damaged SIM socket, faulty series resistor, or trace open line from bitmap.',
    ],
  },
  {
    section: 'Dead',
    title: 'Dead Set / No Power / Zero Response',
    symptoms: 'Phone shows no logo, no vibration, and no charging icon when plugged in.',
    keyLines: 'VBAT, VPH_PWR / VSYS, PWR_KEY, PS_HOLD, PMIC Buck / LDO Rails',
    likelyParts: 'Battery, Power Key Flex, VPH_PWR Capacitor/Diode, Charging IC, PMIC, CPU/RAM/UFS',
    steps: [
      'Test with a known-good charged battery and check power key flex continuity.',
      'Measure battery connector GR on VBAT (forward/reverse bias) to check for a primary short.',
      'Check VPH_PWR / VSYS coil for short; if shorted, use low-voltage injection + rosin/thermal cam to locate the faulty cap or IC.',
      'Connect to DC power supply and read current draw on power press.',
      'Check PC port detection (Qualcomm 9008 / MTK BROM) to separate software/storage from PMIC/CPU faults.',
    ],
  },
  {
    section: 'Camera',
    title: 'Camera Failed / Black Preview / Blurry / Hardware Mismatch',
    symptoms: 'Camera app crashes, shows black screen, fails to focus, or reports hardware mismatch.',
    keyLines: 'AVDD (2.8V), DVDD (1.2V/1.05V), DOVDD (1.8V), AFVDD (2.8V), I2C (SDA/SCL), MIPI CSI',
    likelyParts: 'Camera Module, Camera Glass, Camera FPC, LDO / Power IC, EMI Filters',
    steps: [
      'Wipe camera glass and clear Camera app cache/data in Android Settings.',
      'Re-seat camera FPC connector and inspect for dust, corrosion, or knocked-off nearby caps.',
      'Test with a matching replacement camera module (especially for cameralist not match errors).',
      'Measure AVDD, DVDD, DOVDD, and AFVDD rails when opening the camera app.',
      'Check GR on MIPI CSI and I2C lines; replace faulty LDO, EMI filter, or flash matching firmware.',
    ],
  },
];

// Generate all 10 hardware solution cards for EVERY brand in HARDWARE_BRANDS (excluding 'All Brands' filter label)
export const INITIAL_HARDWARE_SOLUTIONS: HardwareSolutionItem[] = HARDWARE_BRANDS.filter(
  (b) => b !== 'All Brands'
).flatMap((brand) => {
  const slug = brand.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return BASE_TEMPLATES.map((tpl, idx) => ({
    ...tpl,
    id: `hw-${slug}-${idx + 1}`,
    brand,
  }));
});

const HW_STORAGE_KEY = 'mst_hw_solutions_v2';

export const getStoredHardwareSolutions = (): HardwareSolutionItem[] => {
  try {
    const saved = localStorage.getItem(HW_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load hardware solutions:', e);
  }
  return INITIAL_HARDWARE_SOLUTIONS;
};

export const saveStoredHardwareSolutions = (items: HardwareSolutionItem[]): void => {
  try {
    localStorage.setItem(HW_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save hardware solutions:', e);
  }
};
