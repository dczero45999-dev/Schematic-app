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

export const CHECKUP_CATEGORIES: CheckupCategory[] = [
  'Battery & Power',
  'Charging & USB',
  'Display & Touch',
  'Audio & Mic',
  'Camera & Sensors',
  'Network & SIM',
  'Storage & Performance',
  'Board-Level & RF (Advanced)',
  'Pre-Delivery QA',
];

export const INITIAL_HEALTH_CHECKUP: HealthCheckItem[] = [
  // ================= BATTERY & POWER =================
  { id: 'hc-bat-1', category: 'Battery & Power', level: 'Standard', title: 'Visual Battery Check', method: 'Inspect back panel / battery cell', passCriteria: 'Flat, no swelling, no puncture or odor', status: 'pending' },
  { id: 'hc-bat-2', category: 'Battery & Power', level: 'Standard', title: 'Power Key & Boot Draw', method: 'Press power key on battery', passCriteria: 'Clean boot without logo hang or auto-restart', status: 'pending' },
  { id: 'hc-bat-3', category: 'Battery & Power', level: 'Advanced', title: 'Idle Current / Standby Leakage', method: 'Connect to DC supply (~4.0V), let screen sleep', passCriteria: 'Drops to minimal steady draw (~0–20mA typical)', status: 'pending' },
  { id: 'hc-bat-4', category: 'Battery & Power', level: 'Advanced', title: 'DC Boot Sequence Profile', method: 'Monitor DC power supply current from 0s to boot', passCriteria: 'Smooth step-up (~100mA → 300mA → 800mA+); no flat 20–60mA hang', status: 'pending' },
  { id: 'hc-bat-5', category: 'Battery & Power', level: 'Advanced', title: 'BAT_ID / NTC Thermistor GR Check', method: 'Multimeter diode mode on battery FPC (battery unplugged)', passCriteria: 'No OL (open) or short on ID / THERM pins', status: 'pending' },

  // ================= CHARGING & USB =================
  { id: 'hc-chg-1', category: 'Charging & USB', level: 'Standard', title: 'USB-C / Micro-USB Fit', method: 'Plug in test cable gently', passCriteria: 'Snug fit, no wiggle or lint obstruction', status: 'pending' },
  { id: 'hc-chg-2', category: 'Charging & USB', level: 'Standard', title: 'Charging Current (Amp Draw)', method: 'Check on 6-Port Hub / USB ammeter', passCriteria: 'Stable draw (~1.5A+ for fast charge; no 0.00A/fake charge)', status: 'pending' },
  { id: 'hc-chg-3', category: 'Charging & USB', level: 'Standard', title: 'USB Data & OTG Check', method: 'Connect to PC / OTG pen drive', passCriteria: 'PC detects MTP/ADB; no moisture warning', status: 'pending' },
  { id: 'hc-chg-4', category: 'Charging & USB', level: 'Advanced', title: 'USB-PD / QC Handshake (9V / 11V)', method: 'Test with original fast charger on USB meter', passCriteria: 'Voltage negotiates up smoothly above 5V (or high-current SuperVOOC/FlashCharge)', status: 'pending' },
  { id: 'hc-chg-5', category: 'Charging & USB', level: 'Advanced', title: 'CC1 / CC2 & D+ / D- GR Balance', method: 'Test with USB-C breakout board in diode mode', passCriteria: 'Balanced readings on CC1/CC2 and D+/D-; no short or OL', status: 'pending' },
  { id: 'hc-chg-6', category: 'Charging & USB', level: 'Advanced', title: 'OVP Input vs Output Voltage', method: 'Measure VBUS (5V) before and after OVP IC', passCriteria: 'Stable ~5V pass-through without heat or voltage drop', status: 'pending' },

  // ================= DISPLAY & TOUCH =================
  { id: 'hc-dsp-1', category: 'Display & Touch', level: 'Standard', title: 'Uniform Colors & Brightness', method: 'Test white, black, red, green, blue screens', passCriteria: 'No dead pixels, white spots, green tint, or lines', status: 'pending' },
  { id: 'hc-dsp-2', category: 'Display & Touch', level: 'Standard', title: 'Touch Grid & Multi-Touch', method: 'Drag icon across every edge & corner', passCriteria: 'Zero dead zones, zero ghost touch', status: 'pending' },
  { id: 'hc-dsp-3', category: 'Display & Touch', level: 'Standard', title: 'Frame Seating & Backlight', method: 'Inspect edges after gluing', passCriteria: 'Flush fit, no light bleed around corners', status: 'pending' },
  { id: 'hc-dsp-4', category: 'Display & Touch', level: 'Advanced', title: 'High/Low Brightness Flicker Stress', method: 'Slide brightness 0% → 100% repeatedly for 30s', passCriteria: 'No flicker, dimming drop, or green/purple tint shift', status: 'pending' },
  { id: 'hc-dsp-5', category: 'Display & Touch', level: 'Advanced', title: 'Display Bias & Backlight Rail Stability', method: 'Check AVDD/AVEE or ELVDD/ELVSS while screen awake', passCriteria: 'Stable rated voltages without rapid IC heating', status: 'pending' },

  // ================= AUDIO & MIC =================
  { id: 'hc-aud-1', category: 'Audio & Mic', level: 'Standard', title: 'Ringer & Media Speaker', method: 'Play high-volume test tone', passCriteria: 'Clear audio, no crackling or low muffled output', status: 'pending' },
  { id: 'hc-aud-2', category: 'Audio & Mic', level: 'Standard', title: 'Earpiece Speaker', method: 'Make a test call', passCriteria: 'Clear voice at normal volume', status: 'pending' },
  { id: 'hc-aud-3', category: 'Audio & Mic', level: 'Standard', title: 'Main & Top Noise-Cancel Mic', method: 'Record voice memo & short video', passCriteria: 'Clear recording with no hiss or cutout', status: 'pending' },
  { id: 'hc-aud-4', category: 'Audio & Mic', level: 'Advanced', title: '3.5mm Jack & Headphone Detection', method: 'Plug/unplug wired headset (if equipped)', passCriteria: 'Audio switches cleanly; no stuck headphone icon', status: 'pending' },

  // ================= CAMERA & SENSORS =================
  { id: 'hc-cam-1', category: 'Camera & Sensors', level: 'Standard', title: 'Rear & Front Cameras', method: 'Open all lenses (1x, ultrawide, macro, selfie)', passCriteria: 'Sharp focus, no black screen or mismatch error', status: 'pending' },
  { id: 'hc-cam-2', category: 'Camera & Sensors', level: 'Standard', title: 'Flash & Autofocus', method: 'Toggle torch & tap-to-focus near/far', passCriteria: 'Bright LED flash, fast focus lock', status: 'pending' },
  { id: 'hc-cam-3', category: 'Camera & Sensors', level: 'Standard', title: 'Proximity & Fingerprint Sensor', method: 'Cover top sensor during call; test unlock', passCriteria: 'Screen turns off/on properly; fingerprint responds', status: 'pending' },
  { id: 'hc-cam-4', category: 'Camera & Sensors', level: 'Advanced', title: 'Gyro, Accelerometer & Compass Check', method: 'Rotate screen & test compass/sensor app', passCriteria: 'Smooth rotation, steady heading (I2C bus healthy)', status: 'pending' },
  { id: 'hc-cam-5', category: 'Camera & Sensors', level: 'Advanced', title: 'OIS / 4K Video Thermal Test', method: 'Record 1–2 min video while moving phone', passCriteria: 'No camera shake/buzzing, no instant overheat close', status: 'pending' },

  // ================= NETWORK & SIM =================
  { id: 'hc-net-1', category: 'Network & SIM', level: 'Standard', title: 'IMEI & Baseband Status', method: 'Dial *#06# and check About Phone', passCriteria: 'Valid IMEI & Baseband version visible', status: 'pending' },
  { id: 'hc-net-2', category: 'Network & SIM', level: 'Standard', title: 'SIM 1 / SIM 2 & 4G/5G Signal', method: 'Insert test SIM & place call / browse', passCriteria: 'Both SIMs detected, stable indoor signal', status: 'pending' },
  { id: 'hc-net-3', category: 'Network & SIM', level: 'Standard', title: 'Wi-Fi, Bluetooth & GPS', method: 'Toggle Wi-Fi/BT and check nearby devices', passCriteria: 'Strong range, MAC address present, connects fast', status: 'pending' },
  { id: 'hc-net-4', category: 'Network & SIM', level: 'Advanced', title: 'Call Load Current & RF PA Heat Check', method: 'Place a 2-min call indoors with weak signal', passCriteria: 'No sudden call drop, no rapid heating near PA/shield', status: 'pending' },
  { id: 'hc-net-5', category: 'Network & SIM', level: 'Advanced', title: 'NFC & Antenna Contact Check', method: 'Test NFC tag/coil (if equipped) & hand-grip signal', passCriteria: 'NFC responds; signal does not drop when gripping frame', status: 'pending' },

  // ================= STORAGE & PERFORMANCE =================
  { id: 'hc-str-1', category: 'Storage & Performance', level: 'Standard', title: 'Thermal / Overheating Check', method: 'Run video/charge for 5 minutes', passCriteria: 'Warm only; no sudden hot spots or throttling', status: 'pending' },
  { id: 'hc-str-2', category: 'Storage & Performance', level: 'Standard', title: 'Storage Free Space & Stability', method: 'Check Settings > Storage & open apps', passCriteria: 'No random app crashes or freeze/reboot', status: 'pending' },
  { id: 'hc-str-3', category: 'Storage & Performance', level: 'Advanced', title: 'eMMC / UFS Read-Write & NAND Health', method: 'Test large file copy or box dump (if opened)', passCriteria: 'Normal write speed; no encryption/reset failure', status: 'pending' },

  // ================= BOARD-LEVEL & RF (ADVANCED) =================
  { id: 'hc-brd-1', category: 'Board-Level & RF (Advanced)', level: 'Advanced', title: 'VPH_PWR / VBAT Primary Rail GR', method: 'Multimeter diode mode (battery disconnected)', passCriteria: 'Normal ~0.350–0.550 range (typical); no dead short', status: 'pending' },
  { id: 'hc-brd-2', category: 'Board-Level & RF (Advanced)', level: 'Advanced', title: 'Board Flex / Pressure Reboot Test', method: 'Gently press around PCB/back during screen-on', passCriteria: 'No flicker, signal drop, or reboot (rules out cold joint)', status: 'pending' },
  { id: 'hc-brd-3', category: 'Board-Level & RF (Advanced)', level: 'Advanced', title: 'Thermal Camera / Hotspot Scan', method: 'Scan board under charging + 4G/5G load', passCriteria: 'No localized hot capacitor, diode, or stressed IC', status: 'pending' },
  { id: 'hc-brd-4', category: 'Board-Level & RF (Advanced)', level: 'Advanced', title: 'Board Thermistor Reading Check', method: 'Check battery/board temp in diagnostic app', passCriteria: 'Matches ambient (~25°C–38°C idle); no fake 75°C+ throttle', status: 'pending' },
  { id: 'hc-brd-5', category: 'Board-Level & RF (Advanced)', level: 'Advanced', title: 'PC EDL / BROM / Preloader Sanity', method: 'Verify normal boot does not drop to 9008/BROM', passCriteria: 'Clean Android OS boot with zero crash dumps', status: 'pending' },

  // ================= PRE-DELIVERY QA =================
  { id: 'hc-qa-1', category: 'Pre-Delivery QA', level: 'Standard', title: 'All Screws & Shields Installed', method: 'Final visual check before closing', passCriteria: 'No leftover screws, thermal paste applied', status: 'pending' },
  { id: 'hc-qa-2', category: 'Pre-Delivery QA', level: 'Standard', title: 'Side Keys & Vibration Motor', method: 'Test Power, Vol+, Vol-, and vibrate toggle', passCriteria: 'Crisp clicks, steady vibration', status: 'pending' },
  { id: 'hc-qa-3', category: 'Pre-Delivery QA', level: 'Advanced', title: '10-Minute Combined Burn-In Test', method: 'Charge + Wi-Fi video stream + brightness at 80%', passCriteria: 'No reboot, no thermal warning, steady charging % climb', status: 'pending' },
];

const CHECKUP_STORAGE_KEY = 'mst_health_checkup_v2';

export const getStoredHealthCheckup = (): HealthCheckItem[] => {
  try {
    const saved = localStorage.getItem(CHECKUP_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load health checkup data:', e);
  }
  return INITIAL_HEALTH_CHECKUP;
};

export const saveStoredHealthCheckup = (items: HealthCheckItem[]): void => {
  try {
    localStorage.setItem(CHECKUP_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save health checkup data:', e);
  }
};
