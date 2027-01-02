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

export const INITIAL_FAULT_TREE: FaultTreeRoot[] = [
  // 1. DEAD PHONE
  {
    id: 'ft-dead',
    problem: 'Dead Phone / No Power / Zero Response',
    category: 'Power',
    summary: 'Start from battery and power key before checking shorts, PMIC, or CPU/storage.',
    branches: [
      {
        id: 'ft-dead-1',
        level: 'Level 1 - Small',
        condition: 'Battery completely drained or stuck below 3.4V',
        check: 'Check battery voltage with multimeter (should be >= 3.7V) or boost on charger.',
        solution: 'Charge battery externally or test with a known-good charged battery.',
        keyLineOrPart: 'Battery Voltage (VBAT)',
      },
      {
        id: 'ft-dead-2',
        level: 'Level 1 - Small',
        condition: 'Power key stuck or not making contact',
        check: 'Check power button click and continuity; try shorting PWR_KEY test point to GND briefly.',
        solution: 'Clean dome sheet with IPA or replace power key flex strip.',
        keyLineOrPart: 'PWR_KEY Flex',
      },
      {
        id: 'ft-dead-3',
        level: 'Level 2 - Medium',
        condition: 'Battery connector loose / oxidized / protection tripped',
        check: 'Inspect battery FPC pins for carbon or bent pins under microscope.',
        solution: 'Clean FPC with IPA, re-seat firmly, or replace battery.',
        keyLineOrPart: 'Battery FPC Connector',
      },
      {
        id: 'ft-dead-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Primary rail short (VBAT / VPH_PWR)',
        check: 'Measure GR on battery connector and VPH_PWR coil (beep to ground = 0.000V).',
        solution: 'Inject low voltage (1V–1.8V, 2A limit) with rosin/thermal camera; remove shorted capacitor, diode, or IC.',
        keyLineOrPart: 'VBAT / VPH_PWR Short',
      },
      {
        id: 'ft-dead-5',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'DC supply stuck at 20–60mA or drops to 9008 / BROM mode',
        check: 'Connect to DC supply & PC to check EDL 9008 / MTK BROM port in Device Manager.',
        solution: 'Reflash firmware if software; otherwise reball CPU/RAM or check eMMC/UFS storage health.',
        keyLineOrPart: 'CPU / RAM / eMMC / UFS',
      },
      {
        id: 'ft-dead-6',
        level: 'Level 3 - Big (Chip-Level)',
        condition: '0.000A draw on power key press (No short to ground)',
        check: 'Verify PWR_KEY voltage (~1.8V–3.7V) and PMIC standby LDO outputs.',
        solution: 'Repair open PWR_KEY line or replace faulty PMIC / Charging IC.',
        keyLineOrPart: 'PMIC / Charging IC',
      },
    ],
  },

  // 2. NOT CHARGING / BATTERY ERROR
  {
    id: 'ft-chg',
    problem: 'Not Charging / Fake Charging / Battery & Temp Errors',
    category: 'Charging',
    summary: 'Covers 0.00A draw, slow charge, moisture warning, and Battery Contact / Temperature errors.',
    branches: [
      {
        id: 'ft-chg-1',
        level: 'Level 1 - Small',
        condition: 'Cable loose or pocket lint packed in port',
        check: 'Try original cable/adapter and inspect USB-C / Micro-USB port under light.',
        solution: 'Clean lint out gently with non-metallic toothpick + IPA brush.',
        keyLineOrPart: 'USB-C / Micro-USB Port',
      },
      {
        id: 'ft-chg-2',
        level: 'Level 1 - Small',
        condition: '"Moisture Detected" warning sticks after drying',
        check: 'Inspect port for green corrosion and clear USBSettings cache in Android Settings.',
        solution: 'Clean & dry port thoroughly with warm air (80°C); clear cache and reboot.',
        keyLineOrPart: 'USBSettings / Port Pins',
      },
      {
        id: 'ft-chg-3',
        level: 'Level 2 - Medium',
        condition: '0.00A / intermittent charge / no fast charge handshake',
        check: 'Check USB ammeter / 6-Port Hub draw; swap test CC sub-board.',
        solution: 'Replace damaged CC sub-board (charging board) or main-to-sub flex strip.',
        keyLineOrPart: 'CC Sub-board / Main Flex',
      },
      {
        id: 'ft-chg-4',
        level: 'Level 2 - Medium',
        condition: 'Battery swelling / sudden shutdown at 20%–50%',
        check: 'Inspect cell visually and test with a known-good battery.',
        solution: 'Replace the worn-out or swollen battery.',
        keyLineOrPart: 'Battery Cell',
      },
      {
        id: 'ft-chg-5',
        level: 'Level 3 - Big (Chip-Level)',
        condition: '"Battery Contact Error" / "Temperature Too Low or High"',
        check: 'Measure GR on BAT_ID and NTC/THERM pins on battery FPC (battery unplugged).',
        solution: 'Replace faulty 10k/47k thermistor, 1.8V pull-up resistor, or jumper broken ID/NTC track.',
        keyLineOrPart: 'BAT_ID / NTC / BSI',
      },
      {
        id: 'ft-chg-6',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Fake charging (icon shows, % stuck) or 5V stops at OVP IC',
        check: 'Measure VBUS (5V) before and after OVP IC; check D+/D- and CC1/CC2 GR.',
        solution: 'Bypass/replace blown OVP IC, or replace Charging IC (BQ/PMI/Charge Pump).',
        keyLineOrPart: 'OVP IC / Charging IC / D+ D-',
      },
    ],
  },

  // 3. NO DISPLAY / NO BACKLIGHT
  {
    id: 'ft-dsp',
    problem: 'No Display / No Backlight / White or Green Screen',
    category: 'Display',
    summary: 'Separate panel/combo faults from backlight boost and MIPI graphics issues.',
    branches: [
      {
        id: 'ft-dsp-1',
        level: 'Level 1 - Small',
        condition: 'System freeze or dim brightness set to 0%',
        check: 'Hold Power + Vol Down (10–15s) to force restart; shine torch on screen.',
        solution: 'Force reboot and raise brightness slider.',
        keyLineOrPart: 'Software / Force Restart',
      },
      {
        id: 'ft-dsp-2',
        level: 'Level 2 - Medium',
        condition: 'Cracked panel, black spots, green/pink lines, or popped flex',
        check: 'Disconnect battery, re-seat display FPC, and test with a known-good combo.',
        solution: 'Replace the display combo (folder).',
        keyLineOrPart: 'Display Combo / FPC',
      },
      {
        id: 'ft-dsp-3',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'No Backlight (faint image visible under flashlight)',
        check: 'Check GR on LED_A / LED_K pins; test boost coil continuity and Schottky diode.',
        solution: 'Replace blown boost coil, diode, or Backlight IC; jumper open anode/cathode line.',
        keyLineOrPart: 'LED_A / LED_K / Boost Coil',
      },
      {
        id: 'ft-dsp-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'No Graphics / Blank / Vertical Stripes (backlight ON)',
        check: 'Test 4-pin MIPI EMI filters near FPC and measure AVDD/AVEE or ELVDD/ELVSS rails.',
        solution: 'Replace open EMI filter or faulty Display Bias / Graphics IC.',
        keyLineOrPart: 'MIPI DSI / AVDD / ELVDD',
      },
    ],
  },

  // 4. TOUCH NOT WORKING
  {
    id: 'ft-tch',
    problem: 'Touch Not Working / Dead Zones / Ghost Touch',
    category: 'Display',
    summary: 'Troubleshoot from screen protector to combo swap and I2C/SPI touch lines.',
    branches: [
      {
        id: 'ft-tch-1',
        level: 'Level 1 - Small',
        condition: 'Cracked/thick tempered glass or moisture on screen',
        check: 'Remove tempered glass and wipe screen clean and dry.',
        solution: 'Clean display surface and test touch response.',
        keyLineOrPart: 'Screen Guard / Moisture',
      },
      {
        id: 'ft-tch-2',
        level: 'Level 1 - Small',
        condition: 'Touch freezes randomly or ghost touches during charging',
        check: 'Unplug third-party cheap charger; test with original adapter.',
        solution: 'Discard noisy adapter creating high-frequency capacitive grounding noise.',
        keyLineOrPart: 'Charger EMI / Noise',
      },
      {
        id: 'ft-tch-3',
        level: 'Level 2 - Medium',
        condition: 'Dead touch rows, partial touch failure, or corner ghost touch',
        check: 'Inspect display/touch FPC connector pins for bent pins or corrosion.',
        solution: 'Re-seat connector firmly with IPA cleaning; swap with a known-good test combo.',
        keyLineOrPart: 'Touch FPC / Digitizer Flex',
      },
      {
        id: 'ft-tch-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Zero touch response on all tested new screens (Folder Good)',
        check: 'Check Diode GR on Touch I2C/SPI lines: TP_SDA, TP_SCL, TP_INT, TP_RST, and 1.8V / 2.8V VDD.',
        solution: 'Replace open 2.2k pull-up resistors or repair missing 1.8V/2.8V LDO from PMIC.',
        keyLineOrPart: 'TP_SDA / TP_SCL / TP_INT / TP_RST',
      },
    ],
  },

  // 5. NO SERVICE / NO SIM / NETWORK
  {
    id: 'ft-net',
    problem: 'No Service / Emergency Calls Only / No SIM / Low Signal',
    category: 'Network',
    summary: 'From SIM tray contacts and antenna coax to RFFE bus and RF Power Amplifiers.',
    branches: [
      {
        id: 'ft-net-1',
        level: 'Level 1 - Small',
        condition: 'Airplane mode stuck or incorrect APN / Network Operator',
        check: 'Toggle Airplane mode, reset network settings, and manually select network operator in Settings.',
        solution: 'Reset network settings and re-insert SIM with gold contacts cleaned.',
        keyLineOrPart: 'APN / Network Settings',
      },
      {
        id: 'ft-net-2',
        level: 'Level 1 - Small',
        condition: 'Null IMEI / Unknown Baseband in Settings > About',
        check: 'Dial *#06# to see if IMEI 1 and IMEI 2 appear or show null/empty.',
        solution: 'Reflash modem/radio firmware or restore EFS / QCN / NVRAM partition backup.',
        keyLineOrPart: 'Baseband / Modem EFS',
      },
      {
        id: 'ft-net-3',
        level: 'Level 2 - Medium',
        condition: 'Zero signal bars indoors / weak signal only outside',
        check: 'Inspect coaxial antenna cable, sub-board antenna contacts, and housing antenna spring prongs.',
        solution: 'Re-clip loose coax cable, replace torn sub-flex, or adjust housing antenna spring fingers.',
        keyLineOrPart: 'Coaxial Cable / Antenna Flex',
      },
      {
        id: 'ft-net-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Radio Off / Searching... / Emergency Calls (IMEI is Valid)',
        check: 'Measure VPA / VDD_RF supply (3.8V) from APT/ET Modulator and probe RFFE clock/data lines.',
        solution: 'Replace 2G/3G/4G Power Amplifier (PA IC) or SDR/WTR Transceiver chip.',
        keyLineOrPart: 'PA IC / Transceiver (WTR/SDR) / RFFE',
      },
    ],
  },

  // 6. AUDIO / MIC / SPEAKER
  {
    id: 'ft-aud',
    problem: 'Audio Faults / No Loudspeaker / Mic Not Working / Earpiece Low',
    category: 'Audio',
    summary: 'Isolate clogged speaker grilles and sub-board mics from Audio Codec IC lines.',
    branches: [
      {
        id: 'ft-aud-1',
        level: 'Level 1 - Small',
        condition: 'Earpiece volume extremely low during voice calls',
        check: 'Inspect top earpiece mesh grille under microscope for earwax/dust blockage.',
        solution: 'Brush grille gently with dry toothbrush + light IPA dab; do not soak diaphragm.',
        keyLineOrPart: 'Earpiece Mesh Grille',
      },
      {
        id: 'ft-aud-2',
        level: 'Level 1 - Small',
        condition: 'Stuck in Headphone Mode (Audio plays only via earphones)',
        check: 'Check headphone icon in status bar; inspect 3.5mm jack or Type-C port pins.',
        solution: 'Clean lint out of jack or clear USB port corrosion triggering false audio accessory detect.',
        keyLineOrPart: 'Headphone Jack Detect Pin',
      },
      {
        id: 'ft-aud-3',
        level: 'Level 2 - Medium',
        condition: 'Mic silent in calls or loudspeaker crackles/dead',
        check: 'Record voice memo; swap ringer box and CC sub-board to test bottom mic.',
        solution: 'Replace CC sub-board (bottom mic) or swap modular ringer speaker box.',
        keyLineOrPart: 'Ringer Box / Sub-board Mic',
      },
      {
        id: 'ft-aud-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Complete sound failure (no mic, no speaker, voice memo cannot record)',
        check: 'Measure Diode GR on SPK_OUT_P / SPK_OUT_N and check I2S digital audio bus.',
        solution: 'Reball or replace dedicated Smart PA audio amplifier or Main Audio Codec / PMIC.',
        keyLineOrPart: 'Audio Codec / Smart PA IC / I2S Bus',
      },
    ],
  },

  // 7. CAMERA & SENSORS
  {
    id: 'ft-cam',
    problem: 'Camera & Sensors Failed / Black Screen / Blurry / Proximity Hang',
    category: 'Camera & Sensors',
    summary: 'Fix camera freeze, black lens preview, and proximity/gyroscope sensor failures.',
    branches: [
      {
        id: 'ft-cam-1',
        level: 'Level 1 - Small',
        condition: '"Camera Error: Cannot connect to camera" app popup',
        check: 'Clear Camera app storage & cache in Settings > Apps; reboot phone.',
        solution: 'Reset camera app data and test in Android Safe Mode.',
        keyLineOrPart: 'Camera App Cache',
      },
      {
        id: 'ft-cam-2',
        level: 'Level 2 - Medium',
        condition: 'Main camera black screen or blurry; ultra-wide works fine',
        check: 'Disconnect battery, inspect camera module FPC pins, and swap suspect camera module.',
        solution: 'Replace defective camera sensor module with matching revision.',
        keyLineOrPart: 'Camera Module / Lens OIS',
      },
      {
        id: 'ft-cam-3',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Both front and rear cameras fail after module replacement',
        check: 'Measure camera power rails: DVDD (1.05V–1.2V core), AVDD (2.8V analog), IOVDD (1.8V), and AF_VDD (2.8V).',
        solution: 'Replace camera LDO power regulator IC or repair open MIPI CSI data pair.',
        keyLineOrPart: 'Camera LDO (1.2V / 1.8V / 2.8V) / MIPI CSI',
      },
      {
        id: 'ft-cam-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Screen stays black during calls (proximity sensor stuck)',
        check: 'Clean upper glass sensor window; measure I2C SDA/SCL pull-up voltage on sensor flex.',
        solution: 'Replace rubber proximity light guide gasket or replace ambient light/proximity sensor IC.',
        keyLineOrPart: 'Proximity Sensor / I2C Bus',
      },
    ],
  },

  // 8. SOFTWARE / BOOT LOOP / HANG
  {
    id: 'ft-sw',
    problem: 'Software Crash / Boot Loop / Restart on Logo / Stuck in EDL',
    category: 'Software',
    summary: 'Diagnose whether bootloop is caused by battery/keys, corrupt OS, or UFS/eMMC failure.',
    branches: [
      {
        id: 'ft-sw-1',
        level: 'Level 1 - Small',
        condition: 'Loops on brand logo every 10–20 seconds continuously',
        check: 'Inspect power key and volume keys to verify button is not physically stuck down.',
        solution: 'Disconnect side key flex and test if device boots normally.',
        keyLineOrPart: 'Power / Volume Key Flex',
      },
      {
        id: 'ft-sw-2',
        level: 'Level 1 - Small',
        condition: 'Phone restarts immediately after entering Android home screen',
        check: 'Boot into Android Recovery mode; wipe cache partition or factory reset.',
        solution: 'Wipe cache partition or perform safe factory reset in Recovery Mode.',
        keyLineOrPart: 'Recovery Mode / Cache',
      },
      {
        id: 'ft-sw-3',
        level: 'Level 2 - Medium',
        condition: 'Phone restarts only when battery level drops below 60%',
        check: 'Battery internal resistance too high under peak CPU boot burst.',
        solution: 'Replace aged battery cell.',
        keyLineOrPart: 'Battery Internal Fuse',
      },
      {
        id: 'ft-sw-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Stuck on logo or directly enters Qualcomm 9008 / MTK BROM port',
        check: 'Connect to PC USB. If 9008 port appears without pressing keys, check eMMC/UFS health.',
        solution: 'Flash official stock firmware via EDL/BROM box; if flash fails with write timeout, replace eMMC/UFS chip.',
        keyLineOrPart: 'eMMC / UFS / BROM / EDL 9008',
      },
    ],
  },

  // 9. PHYSICAL & LIQUID DAMAGE
  {
    id: 'ft-dmg',
    problem: 'Physical & Liquid Damage / Corroded PCB / Shorted Rails',
    category: 'Physical',
    summary: 'Systematic wash, ultrasonic decontamination, and micro-short hunting protocol.',
    branches: [
      {
        id: 'ft-dmg-1',
        level: 'Level 1 - Small',
        condition: 'Fresh liquid exposure within last 1–2 hours',
        check: 'IMMEDIATELY disconnect battery! DO NOT plug into charger to "test"!',
        solution: 'Disconnect battery connector immediately to cut galvanic electrolysis and corrosion.',
        keyLineOrPart: 'Battery Disconnect Rule',
      },
      {
        id: 'ft-dmg-2',
        level: 'Level 2 - Medium',
        condition: 'White/green corrosion powder on FPC connectors and shield borders',
        check: 'Strip motherboard of cameras and microphones; run 3-minute cycle in ultrasonic cleaner with 99% IPA.',
        solution: 'Clean thoroughly in ultrasonic cleaner; dry board completely under 85°C hot plate for 10 minutes.',
        keyLineOrPart: 'Ultrasonic Cleaning / IPA',
      },
      {
        id: 'ft-dmg-3',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Heavy current short on DC power supply after liquid cleaning',
        check: 'Remove soldered RF shields; spray white rosin smoke or inspect with thermal camera at 1.2V–1.5V injection.',
        solution: 'Remove burnt MLCC capacitor or corroded protection diode causing the short.',
        keyLineOrPart: 'Rosin Smoke / Thermal Cam / MLCC Short',
      },
      {
        id: 'ft-dmg-4',
        level: 'Level 3 - Big (Chip-Level)',
        condition: 'Corrosion underneath BGA chips (PMIC, Audio, Wi-Fi)',
        check: 'Check Diode GR on all surrounding inductors and test points for line open or short.',
        solution: 'Remove BGA chip, wick corroded board pads clean, reball with fresh 183°C solder paste, and reinstall.',
        keyLineOrPart: 'BGA Reballing / Pad Cleaning',
      },
    ],
  },
];

const FAULT_TREE_STORAGE_KEY = 'mst_fault_tree_v1';

export const getStoredFaultTree = (): FaultTreeRoot[] => {
  try {
    const saved = localStorage.getItem(FAULT_TREE_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load fault tree data:', e);
  }
  return INITIAL_FAULT_TREE;
};

export const saveStoredFaultTree = (items: FaultTreeRoot[]): void => {
  try {
    localStorage.setItem(FAULT_TREE_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save fault tree data:', e);
  }
};
