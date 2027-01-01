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

export const INITIAL_FAULT_SOLUTIONS: FaultSolutionEntry[] = [
  // --- Vivo / iQOO ---
  {
    id: 'flt-vivo-1',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Vivo Y11, Y12, Y15, Y17, Y20, Y21, Y91, V15 Pro',
    complaint: 'Battery Contact Error / Low or High Temperature Error',
    likelyCause: 'BAT_ID / THERM (NTC) line open, battery flex damage, or pull-up resistor fault.',
    solutionSteps: [
      'Clean battery FPC connector and test with a known-good battery.',
      'Check diode-mode (GR) readings on BAT_ID and NTC/THERM pins.',
      'Trace pull-up resistor (typically 1.8V line) and thermistor near charging IC / PMIC.',
      'Jumper broken track or replace faulty pull-up resistor / thermistor.',
    ],
    checkPoints: 'BAT_ID & THERM GR, 1.8V pull-up, Battery NTC',
  },
  {
    id: 'flt-vivo-2',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Vivo Y20, Y21, Y91, V15 Pro, T1 5G',
    complaint: 'Fake Charging / Slow Charging (Icon shows, % stays stuck)',
    likelyCause: 'OVP IC fault, Charging IC (PMI/BQ) failure, or loose sub-board flex.',
    solutionSteps: [
      'Inspect USB-C/Micro-USB port and main-to-sub flex strip.',
      'Measure 5V at VBUS input and check voltage after OVP IC.',
      'Check VPH_PWR / VSYS rail and charging current on USB meter.',
      'Replace OVP IC or Charging IC if input voltage is fine but battery current is low.',
    ],
    checkPoints: 'VBUS 5V, OVP output, VPH_PWR 3.7V–4.2V',
  },
  {
    id: 'flt-vivo-3',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Vivo Y-Series / V-Series (e.g. V15 Pro, Y20)',
    complaint: 'Error: cameralist not match (Camera Diagnostic Failed)',
    likelyCause: 'Incompatible camera module replacement, loose FPC, or firmware mismatch.',
    solutionSteps: [
      'Re-seat camera FPC connector and inspect for bent pins or corrosion.',
      'Verify camera module matches exact hardware revision for the board.',
      'Check camera I2C / AVDD / DVDD / DOVDD rails if hardware is original.',
      'Reflash matching stock firmware if mismatch persists after replacement.',
    ],
    checkPoints: 'Camera FPC, I2C, AVDD/DVDD/DOVDD',
  },
  {
    id: 'flt-vivo-4',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Vivo Y11, Y12, Y15, Y20',
    complaint: 'No Display / No Backlight (Dark Screen)',
    likelyCause: 'Liquid damage on backlight boost coil, Schottky diode, or anode line.',
    solutionSteps: [
      'Inspect display FPC for corrosion and clean with IPA.',
      'Check diode-mode (GR) on LED_A (Anode) and LED_K (Cathode) pins.',
      'Test backlight boost coil continuity and diode polarity.',
      'Replace boost coil, diode, or Backlight IC as required.',
    ],
    checkPoints: 'LED_A / LED_K GR, Boost Coil, Backlight IC',
  },
  {
    id: 'flt-vivo-5',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 1 - Basic',
    models: 'Vivo Y21, Y33s, V20, V23, T1',
    complaint: 'System UI Not Responding / Fingerprint Failed After Update',
    likelyCause: 'Corrupt cache partition, dirty optical sensor glass, or background OTA mismatch.',
    solutionSteps: [
      'Perform hard reboot by holding Power + Volume Down for 12 seconds.',
      'Wipe Dalvik/system cache in stock Vivo Recovery mode without wiping user data.',
      'Clean fingerprint sensor lens thoroughly and re-calibrate via engineering mode (*#558#).',
    ],
    checkPoints: 'Engineering Mode *#558#, Recovery Cache Wipe',
  },

  // --- Xiaomi / Redmi / POCO ---
  {
    id: 'flt-mi-1',
    brand: 'Xiaomi / Redmi / POCO',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'POCO X3, POCO X3 Pro, Redmi Note 10 Pro',
    complaint: 'Dead / No Camera / Audio Gone (Common Board Fault)',
    likelyCause: 'CPU / RAM dry solder (cold joint) causing broken communication rails.',
    solutionSteps: [
      'Check VBAT and VPH_PWR rails for short before heating.',
      'Verify DC power supply current draw (typically stuck or low boot draw).',
      'Check Qualcomm 9008 / EDL detection on PC.',
      'Reball CPU and RAM carefully with proper stencil and temperature profile.',
    ],
    checkPoints: 'VBAT, VPH_PWR, DC Boot Current, PC 9008',
  },
  {
    id: 'flt-mi-2',
    brand: 'Xiaomi / Redmi / POCO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Redmi Note 9, Note 10 Series',
    complaint: 'Stuck on Recovery / Fastboot Loop',
    likelyCause: 'Shorted volume key flex or eMMC/UFS storage corruption.',
    solutionSteps: [
      'Disconnect volume flex strip and power on to rule out stuck keys.',
      'Check diode-mode reading on Vol+ / Vol- test points.',
      'Reflash firmware or check eMMC/UFS health if key lines are normal.',
    ],
    checkPoints: 'Vol+ / Vol- FPC, eMMC/UFS health',
  },
  {
    id: 'flt-mi-3',
    brand: 'Xiaomi / Redmi / POCO',
    category: 'Android',
    severity: 'Level 1 - Basic',
    models: 'Redmi 9, 9A, 10, Note 11, POCO M4',
    complaint: 'Ear Speaker Low Volume / Muffled Sound During Calls',
    likelyCause: 'Debris/dust accumulated on front acoustic mesh filter.',
    solutionSteps: [
      'Inspect front top speaker grill under microscope for packed dirt/wax.',
      'Use 99% IPA with ESD fine nylon brush while holding device face down.',
      'Run Xiaomi Hardware Diagnostic Speaker Sound Test (*#*#6484#*#*).',
    ],
    checkPoints: 'Top Earpiece Mesh, CIT Menu *#*#6484#*#*',
  },

  // --- Samsung ---
  {
    id: 'flt-sam-1',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Samsung A12, A20s, A30, A50, M21',
    complaint: 'Moisture Detected / Temperature Too Low Error',
    likelyCause: 'USB-C port corrosion on sub-board (CC board) or thermistor fault.',
    solutionSteps: [
      'Inspect and clean USB-C port pins with IPA and soft brush.',
      'Replace CC sub-board if moisture error persists.',
      'Check thermistor (TH) line continuity on sub-board and main flex.',
    ],
    checkPoints: 'USB-C CC1/CC2, Sub-board TH line',
  },
  {
    id: 'flt-sam-2',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Samsung M21, M31, F41',
    complaint: 'Logo Hang / Auto Restart Loop',
    likelyCause: 'CPU / RAM dry solder or battery protection circuit drop.',
    solutionSteps: [
      'Test with a new known-good battery first.',
      'Check if board reboots in Recovery/Download mode.',
      'Perform CPU/RAM reballing if software and battery checks pass.',
    ],
    checkPoints: 'VBAT, DC Boot Current, CPU/RAM',
  },
  {
    id: 'flt-sam-3',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Samsung S20, S21, A52, A71',
    complaint: 'Green Line / Pink Line / Blank OLED',
    likelyCause: 'OLED display flex / COF bond damage.',
    solutionSteps: [
      'Test with a known-good display assembly to confirm board health.',
      'Inspect display FPC for liquid damage before replacing OLED panel.',
    ],
    checkPoints: 'Display FPC, OLED COF bond',
  },
  {
    id: 'flt-sam-4',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 1 - Basic',
    models: 'Samsung Galaxy A-Series & M-Series',
    complaint: 'Black Screen / Phone Vibrates but No Picture (Soft Brick)',
    likelyCause: 'Frozen display driver thread after background firmware update.',
    solutionSteps: [
      'Connect original charger and wait 30 seconds.',
      'Force soft reset: Press and hold Volume Down + Power button together for 10-15 seconds until Samsung logo appears.',
      'If device boots with normal display, run Samsung Members interactive diagnostic.',
    ],
    checkPoints: 'Vol Down + Power (15s), Charger Current',
  },

  // --- Realme / Oppo / OnePlus ---
  {
    id: 'flt-rm-1',
    brand: 'Realme / Oppo / OnePlus',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Realme C11, C12, C15, Oppo A15, A53',
    complaint: 'Battery Temperature Too Low / High',
    likelyCause: 'Broken BAT_ID / NTC pin on battery FPC or pull-up resistor.',
    solutionSteps: [
      'Test with a fresh battery and inspect battery connector pins.',
      'Check GR reading on ID/NTC pins and trace pull-up resistor.',
      'Replace resistor or jumper open track to PMIC/charging IC.',
    ],
    checkPoints: 'BAT_ID, NTC/THERM GR',
  },
  {
    id: 'flt-rm-2',
    brand: 'Realme / Oppo / OnePlus',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Realme / Oppo / OnePlus (General)',
    complaint: 'Orange / Yellow Recovery or Error: Recovery',
    likelyCause: 'Stuck volume key or eMMC/UFS storage degradation.',
    solutionSteps: [
      'Disconnect side key flex and reboot.',
      'Check storage health / reflash stock ROM if keys are clean.',
    ],
    checkPoints: 'Volume flex, eMMC/UFS',
  },
  {
    id: 'flt-rm-3',
    brand: 'Realme / Oppo / OnePlus',
    category: 'Android',
    severity: 'Level 1 - Basic',
    models: 'OnePlus Nord, 8T, 9, 10R, Realme GT, Oppo Reno',
    complaint: 'Warp / SuperVOOC Fast Charging Not Triggering (Standard Slow 5V Only)',
    likelyCause: 'Dirty CC pins inside Type-C port preventing VOOC protocol handshake.',
    solutionSteps: [
      'Inspect 5-pin / Type-C inner contacts with torch and microscope.',
      'Scrape packed lint from base of connector with fine ESD tweezers.',
      'Verify with original 65W/80W VOOC adapter and high-current original cable.',
    ],
    checkPoints: 'Type-C CC1/CC2 contacts, VOOC Handshake',
  },

  // --- Motorola / Transsion ---
  {
    id: 'flt-moto-1',
    brand: 'Motorola / Transsion',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Moto G Series, Tecno Spark/Pova, Infinix Hot/Note',
    complaint: 'Charging Pause / Battery Disconnected Icon / Slow Draw',
    likelyCause: 'Sub-to-main interconnection FPC cracked or cold solder on CC board pins.',
    solutionSteps: [
      'Test direct 5V continuity across main-to-sub interconnect ribbon cable.',
      'Inspect battery FPC thermal sense trace.',
      'Resolder or replace the sub-board charging PCB.',
    ],
    checkPoints: 'Main-to-Sub FPC Ribbon, VBUS 5V drop, Battery FPC',
  },
  {
    id: 'flt-moto-2',
    brand: 'Motorola / Transsion',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Moto G51 5G, G60, Infinix Note 12, Tecno Camon 19',
    complaint: 'Dead Set / Auto 9008 EDL Port Detection on PC',
    likelyCause: 'PMIC (PM6150 / MT6357) secondary buck short or CPU solder fatigue.',
    solutionSteps: [
      'Measure VPH_PWR coil diode drop (should be ~0.350-0.420V).',
      'Check all surrounding PMIC buck coils for low-impedance ground shorts.',
      'Replace PMIC if VREG shorted; if resistance normal, check CPU balling.',
    ],
    checkPoints: 'VPH_PWR, PMIC Buck Coils, EDL 9008 port',
  },

  // --- Google Pixel ---
  {
    id: 'flt-pix-1',
    brand: 'Google Pixel',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Pixel 5a, Pixel 6, Pixel 7',
    complaint: 'Dead Set / Sudden Brick',
    likelyCause: 'SoC (Tensor/Snapdragon) dry solder or main PMIC power rail short.',
    solutionSteps: [
      'Check VBAT and primary power rails for short using multimeter.',
      'Monitor DC power supply current draw on power press.',
      'Check PMIC LDO/Buck outputs before attempting SoC reball.',
    ],
    checkPoints: 'VBAT, PMIC Buck/LDO, DC Current',
  },
  {
    id: 'flt-pix-2',
    brand: 'Google Pixel',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Pixel 6, Pixel 7, Pixel 8 Series',
    complaint: 'No Service / Modem Crash / Cellular Drop',
    likelyCause: 'RF transceiver fault, antenna switch issue, or heat-sensitive baseband rail.',
    solutionSteps: [
      'Check Baseband version and IMEI status in Settings.',
      'Inspect coaxial cables and RF antenna pads.',
      'Check RF transceiver power rails and reball/replace if failing under heat.',
    ],
    checkPoints: 'Baseband/IMEI, RF PA, WTR/Transceiver',
  },

  // --- Sony Xperia ---
  {
    id: 'flt-sony-1',
    brand: 'Sony Xperia',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Xperia 1 / 5 II, III, IV',
    complaint: 'Side Fingerprint Sensor Stopped Working',
    likelyCause: 'Power-button fingerprint flex tear or FPC power rail open.',
    solutionSteps: [
      'Inspect sensor flex and board FPC connector.',
      'Check 1.8V / 2.8V supply on sensor connector before replacing flex.',
    ],
    checkPoints: 'Fingerprint FPC, 1.8V/2.8V rail',
  },
  {
    id: 'flt-sony-2',
    brand: 'Sony Xperia',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Xperia 1 / 5 / 10 / XZ Series',
    complaint: 'Wi-Fi / Bluetooth Greyed Out',
    likelyCause: 'WCN IC dry solder or clock/power rail open.',
    solutionSteps: [
      'Check Wi-Fi/BT IC power supply rails and clock signal.',
      'Reflow or reball WCN IC if rails are present.',
    ],
    checkPoints: 'WCN IC power rail, clock',
  },

  // --- Nothing / CMF ---
  {
    id: 'flt-nth-1',
    brand: 'Nothing / CMF',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Nothing Phone (1), Phone (2), Phone (2a), CMF Phone 1',
    complaint: 'Dead / Stuck on Crash Dump / Qualcomm 9008',
    likelyCause: 'CPU/RAM dry solder or UFS storage corruption.',
    solutionSteps: [
      'Confirm 9008 port detection on PC and check DC power draw.',
      'Attempt safe firmware inspection before hardware rework.',
      'Reball CPU/RAM if crash dump persists.',
    ],
    checkPoints: 'PC 9008, DC Current, UFS/CPU',
  },
  {
    id: 'flt-nth-2',
    brand: 'Nothing / CMF',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Nothing Phone (1) / (2) / (2a)',
    complaint: 'Glyph LED Strip Not Lighting Up',
    likelyCause: 'Loose rear LED FPC connector or LED driver IC/line fault.',
    solutionSteps: [
      'Re-seat back-panel Glyph LED FPC connector.',
      'Check continuity and driver IC output voltage on LED lines.',
    ],
    checkPoints: 'Glyph LED FPC, Driver IC',
  },

  // --- Huawei / Honor ---
  {
    id: 'flt-hw-1',
    brand: 'Huawei / Honor',
    category: 'Android',
    severity: 'Level 3 - Chip-Level',
    models: 'Honor 7A, 7C, 8X, X-Series, Huawei Global',
    complaint: 'Charging Error / Check Charger',
    likelyCause: 'Charging IC (e.g., Hi6522/Hi6523), USB-C CC line, or OVP IC fault.',
    solutionSteps: [
      'Test with original cable/adapter and inspect USB-C port.',
      'Check CC1/CC2 lines and OVP IC output.',
      'Replace charging IC if input is normal but charging terminates.',
    ],
    checkPoints: 'CC1/CC2, OVP IC, Charging IC',
  },

  // --- Keypad Phones ---
  {
    id: 'flt-kp-1',
    brand: 'Keypad Phones',
    category: 'Keypad',
    severity: 'Level 3 - Chip-Level',
    models: 'Nokia, Samsung Guru/Metro, JioPhone, Itel, Lava',
    complaint: 'Insert SIM / SIM Not Detected',
    likelyCause: 'Bent SIM pin, open VSIM/RST/CLK/DATA track, or faulty SIM filter/resistor.',
    solutionSteps: [
      'Clean SIM contacts and check pin spring tension.',
      'Take diode-mode (GR) reading on all 6 SIM pins (VCC, RST, CLK, GND, VPP, DATA).',
      'Jumper open track or replace faulty SIM filter/resistor toward CPU.',
    ],
    checkPoints: 'VSIM, RST, CLK, DATA GR',
  },
  {
    id: 'flt-kp-2',
    brand: 'Keypad Phones',
    category: 'Keypad',
    severity: 'Level 3 - Chip-Level',
    models: 'JioPhone F90M, F220B, F320B',
    complaint: 'Auto Restart / Hang on Logo',
    likelyCause: 'BSI (Battery Status Indicator) line open, charging IC/PMIC fault, or flash corruption.',
    solutionSteps: [
      'Check battery BSI pin GR reading and resistor path.',
      'Test with a known-good battery before flashing firmware.',
      'Inspect charging IC/PMIC for overheating or leakage.',
    ],
    checkPoints: 'BSI line GR, Flash/Software, PMIC',
  },
  {
    id: 'flt-kp-3',
    brand: 'Keypad Phones',
    category: 'Keypad',
    severity: 'Level 2 - Hardware',
    models: 'Nokia 105, 1100, 1280, Samsung Guru',
    complaint: 'White Display / No Backlight',
    likelyCause: 'Open display flex track (LED+ / LED-), faulty light driver transistor, or boost coil.',
    solutionSteps: [
      'Check LED+ and LED- tracks from LCD strip to board.',
      'Inspect backlight driver transistor and boost coil for open/short.',
      'Jumper broken copper track or replace driver component.',
    ],
    checkPoints: 'LED+ / LED- continuity, Boost Coil',
  },
  {
    id: 'flt-kp-4',
    brand: 'Keypad Phones',
    category: 'Keypad',
    severity: 'Level 2 - Hardware',
    models: 'All Keypad Phones',
    complaint: 'Keypad Not Working (Specific Keys Dead)',
    likelyCause: 'Carbon/water damage on keypad matrix or shorted ESD/TVS diode on row/column line.',
    solutionSteps: [
      'Clean keypad dome sheet and copper pads with IPA.',
      'Check row/column diode-mode readings for any dead key.',
      'Remove shorted ESD diode or jumper broken matrix track.',
    ],
    checkPoints: 'Row/Column Matrix GR, ESD Diode',
  },

  // ================= ANDROID BASIC & HARDWARE REPLACEMENT FAULTS (NO CHIP-LEVEL, NO iPHONE) =================
  // --- Battery & Charging (Non-Chip-Level) ---
  {
    id: 'flt-and-hw-1',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android (Samsung, Xiaomi, Vivo, Oppo, Realme, Motorola)',
    complaint: 'Not Charging / Loose Charging Cable (Wiggle to Charge)',
    likelyCause: 'Pocket lint packed inside USB-C/Micro-USB port, worn port pins, or damaged CC sub-board.',
    solutionSteps: [
      'Try a known-good original cable and adapter first.',
      'Clean out lint/dust inside the charging port carefully with a non-metallic toothpick and IPA.',
      'If still loose or not charging, replace the complete CC sub-board (charging board).',
    ],
    checkPoints: 'USB Meter amp draw, Cable snug fit, Sub-board replacement',
  },
  {
    id: 'flt-and-hw-2',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android (Especially Vivo Y/V Series, Oppo, Realme)',
    complaint: 'Battery Error / Unable to Charge / Temperature Too Low or High',
    likelyCause: 'Loose battery FPC connector, aged/swollen battery, or damaged charging sub-board.',
    solutionSteps: [
      'Open the back cover, disconnect and firmly re-seat the battery flex connector.',
      'Clean the battery connector pins gently with IPA.',
      'Test with a brand-new battery and replace if the error clears.',
      'If the error still shows, swap the CC sub-board and main-to-sub flex strip.',
    ],
    checkPoints: 'Battery FPC click, New battery test, CC sub-board swap',
  },
  {
    id: 'flt-and-hw-3',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'Samsung A / M / F / S Series (USB-C)',
    complaint: 'Moisture Detected in Charging Port (Won’t Go Away)',
    likelyCause: 'Water residue, sweat, or corrosion inside the USB-C port.',
    solutionSteps: [
      'Power off the phone and gently brush the USB-C port with IPA.',
      'Dry completely with warm air (not high heat) for a few minutes.',
      'Clear USBSettings cache in Android Settings if the warning sticks after drying.',
      'Replace the CC sub-board if corrosion remains inside the port.',
    ],
    checkPoints: 'USB-C port visual check, Clear USBSettings cache, CC sub-board',
  },
  {
    id: 'flt-and-hw-4',
    brand: 'Xiaomi / Redmi / POCO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android Smartphones',
    complaint: 'Fast Battery Drain / Battery Swelling / Shutdown at 20%–40%',
    likelyCause: 'Worn-out battery cell due to age and charge cycles.',
    solutionSteps: [
      'Check battery health or inspect visually for swelling pushing up the back cover.',
      'Power off, remove the old battery using pull tabs or gentle heat + IPA.',
      'Install a fresh replacement battery and verify normal charge/discharge.',
    ],
    checkPoints: 'Visual bulge check, Back panel gap, New battery test',
  },
  {
    id: 'flt-and-hw-5',
    brand: 'Realme / Oppo / OnePlus',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android (2-Board Designs)',
    complaint: 'Slow Charging / No Fast Charge (Cable & Adapter OK)',
    likelyCause: 'Dirty USB-C port, failing sub-board, or loose main-to-sub flex cable.',
    solutionSteps: [
      'Clean the USB-C port and test with an original fast-charge cable and brick.',
      'Re-seat the main-to-sub flex strip on both ends.',
      'Replace the CC sub-board if fast charging still does not trigger.',
    ],
    checkPoints: 'Original charger test, Main-to-sub flex, Sub-board swap',
  },
  // --- Display, Touch & Back Glass (Non-Chip-Level) ---
  {
    id: 'flt-and-hw-6',
    brand: 'Xiaomi / Redmi / POCO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android LCD & OLED',
    complaint: 'Cracked Screen / Dead Touch / Black Spots / Green Line',
    likelyCause: 'Physically damaged display panel (combo/folder) or torn screen flex.',
    solutionSteps: [
      'Power off the phone and disconnect the battery first.',
      'Disconnect the old display flex and test-fit a new combo before gluing.',
      'Check touch response across the entire screen and verify brightness/colors.',
      'Remove old adhesive residue, apply fresh glue/tape, and seat the new combo cleanly.',
    ],
    checkPoints: 'Pre-glue touch test, Brightness check, Frame alignment',
  },
  {
    id: 'flt-and-hw-7',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android (After Drop)',
    complaint: 'Phone Vibrates / Rings, Screen Stays Completely Black',
    likelyCause: 'Popped-off display flex connector from a drop, or cracked inner screen.',
    solutionSteps: [
      'Open the back cover and disconnect the battery.',
      'Unplug and firmly re-seat the display FPC connector until it clicks.',
      'Reconnect battery and power on; if still black, test with a known-good display combo.',
    ],
    checkPoints: 'Display FPC re-seat, Known-good combo test',
  },
  // --- Audio, Mic, Speaker & Buttons (Non-Chip-Level) ---
  {
    id: 'flt-and-hw-8',
    brand: 'Realme / Oppo / OnePlus',
    category: 'Android',
    severity: 'Level 1 - Basic',
    models: 'All Android',
    complaint: 'Low Earpiece / Muffled Speaker / Caller Can’t Hear (Low Mic)',
    likelyCause: 'Dust, wax, or debris clogging the speaker mesh, earpiece grill, or mic hole.',
    solutionSteps: [
      'Gently brush the earpiece grill and bottom speaker holes with a soft dry brush.',
      'Use a tiny drop of IPA on a brush for hardened dirt (avoid pushing debris inward).',
      'Clean the mic pinhole carefully without puncturing the inner membrane.',
      'Test with a voice recorder and phone call.',
    ],
    checkPoints: 'Voice recorder playback, Test call audio',
  },
  {
    id: 'flt-and-hw-9',
    brand: 'Vivo / iQOO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android',
    complaint: 'No Ringer Sound / Crackling Speaker / Dead Earpiece',
    likelyCause: 'Blown ringer box or earpiece speaker after drop or moisture exposure.',
    solutionSteps: [
      'Check media/call volume and make sure Bluetooth isn’t connected to another device.',
      'Open the phone and inspect speaker contact springs/pads for dirt or bend.',
      'Replace the ringer speaker module or earpiece capsule.',
    ],
    checkPoints: 'Volume/BT check, Spring contacts, Speaker swap',
  },
  {
    id: 'flt-and-hw-10',
    brand: 'Xiaomi / Redmi / POCO',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android',
    complaint: 'Power / Volume Button Stuck, Hard to Press, or Auto-Pressing',
    likelyCause: 'Worn side-key flex strip, bent outer button cap, or stuck dome switch.',
    solutionSteps: [
      'Remove the case and check if the outer plastic/metal key cap is jammed.',
      'Clean around the button seam with a drop of IPA while clicking gently.',
      'If stuck in Fastboot/Recovery or unresponsive, replace the power/volume flex strip.',
    ],
    checkPoints: 'Physical click feel, Side-key flex replacement',
  },
  // --- Camera, Sensors & Network (Non-Chip-Level) ---
  {
    id: 'flt-and-hw-11',
    brand: 'Samsung',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android',
    complaint: 'Blurry Camera / Can’t Focus / Scratched Camera Lens',
    likelyCause: 'Cracked outer camera glass, smudge/fog inside lens, or faulty camera module.',
    solutionSteps: [
      'Remove the protective film/case and wipe the lens with a microfiber cloth.',
      'Replace cracked outer camera lens glass carefully without touching the sensor.',
      'If focus still fails or image shakes, replace the rear/front camera module.',
    ],
    checkPoints: '1x / Ultrawide / Macro focus test, Glass clarity',
  },
  {
    id: 'flt-and-hw-12',
    brand: 'Motorola / Transsion',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android',
    complaint: 'No SIM / SIM Not Detected / Weak Signal After Drop',
    likelyCause: 'Damaged SIM tray, loose coaxial antenna cable, or dirty SIM contacts.',
    solutionSteps: [
      'Eject SIM tray, wipe SIM gold contacts, and test with another working SIM card.',
      'Open the phone and check that the thin black/white coaxial antenna cable is snapped tight on both mainboard and sub-board.',
      'Replace the sub-board or coaxial cable if signal stays weak.',
    ],
    checkPoints: 'Second SIM test, Coaxial cable snap check',
  },
  {
    id: 'flt-and-hw-13',
    brand: 'Realme / Oppo / OnePlus',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android (After Screen Replacement)',
    complaint: 'Proximity Sensor Fault (Screen Goes Black or Stays On During Calls)',
    likelyCause: 'Missing rubber sensor gasket, dust over sensor window, or thick screen guard blocking it.',
    solutionSteps: [
      'Remove any thick or tinted tempered glass covering the top bezel sensor area.',
      'Open the phone and verify the tiny black rubber proximity gasket is seated properly.',
      'Clean the clear sensor window on the inside of the new display frame.',
    ],
    checkPoints: 'Test call screen on/off, Rubber gasket check',
  },
  {
    id: 'flt-and-hw-14',
    brand: 'Nothing / CMF',
    category: 'Android',
    severity: 'Level 2 - Hardware',
    models: 'All Android (Side/Rear Fingerprint)',
    complaint: 'Fingerprint Sensor Not Working / Not Responding',
    likelyCause: 'Loose fingerprint flex connector, torn ribbon, or dirty sensor surface.',
    solutionSteps: [
      'Clean the fingerprint button/pad and test re-registering a finger in Settings.',
      'Open the back cover and check if the fingerprint flex connector popped loose.',
      'Replace the fingerprint flex cable if torn or damaged.',
    ],
    checkPoints: 'Flex click-in, Settings registration test',
  },
];

const FAULT_STORAGE_KEY = 'mst_fault_solutions_v1';

export const getStoredFaultSolutions = (): FaultSolutionEntry[] => {
  try {
    const saved = localStorage.getItem(FAULT_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as FaultSolutionEntry[];
      const existingIds = new Set(parsed.map((item) => item.id));
      const missing = INITIAL_FAULT_SOLUTIONS.filter((item) => !existingIds.has(item.id));
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        saveStoredFaultSolutions(merged);
        return merged;
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load fault solutions:', e);
  }
  return INITIAL_FAULT_SOLUTIONS;
};

export const saveStoredFaultSolutions = (items: FaultSolutionEntry[]): void => {
  try {
    localStorage.setItem(FAULT_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save fault solutions:', e);
  }
};
