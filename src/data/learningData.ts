export interface BasicLesson {
  id: string;
  titleEn: string;
  titleMl: string;
  category: 'laws' | 'circuits' | 'power' | 'components';
  summaryEn: string;
  summaryMl: string;
  keyRuleEn: string;
  keyRuleMl: string;
  benchExampleEn: string;
  benchExampleMl: string;
  visualFormula?: string;
}

export interface StorageChip {
  id: string;
  standard: 'eMMC' | 'UFS';
  generation: string;
  releaseYear: string;
  maxReadSpeed: string;
  maxWriteSpeed: string;
  busType: string;
  voltageRails: string;
  supportedPackages: string[];
  keyPinouts: { pin: string; purposeEn: string; purposeMl: string }[];
  healthSignsEn: string;
  healthSignsMl: string;
  commonBrands: string[];
}

export interface SchematicCode {
  code: string;
  category: 'power' | 'signal' | 'circuit' | 'component';
  fullNameEn: string;
  fullNameMl: string;
  meaningEn: string;
  meaningMl: string;
  typicalVoltage?: string;
  diagnosticTipEn: string;
  diagnosticTipMl: string;
}

export interface RepairCourse {
  id: string;
  titleEn: string;
  titleMl: string;
  level: 'Beginner' | 'Intermediate' | 'Master / L4';
  duration: string;
  mode: 'Hands-on Lab' | 'Online + Bench Practicals' | 'Bootcamp';
  curriculumEn: string[];
  curriculumMl: string[];
  recommendedToolsEn: string;
  recommendedToolsMl: string;
  customNotes?: string;
  websiteUrl?: string;
}

export const BASIC_LESSONS: BasicLesson[] = [
  {
    id: 'ohm_law',
    titleEn: "Ohm's Law & Wattage in Mobile Circuits",
    titleMl: 'ഓംസ് നിയമവും മൊബൈൽ സർക്യൂട്ട് വാട്ടേജും',
    category: 'laws',
    summaryEn: 'The fundamental law connecting Voltage (V), Current (I), Resistance (R), and Power (P). In mobile boards, voltage drop across current-sense resistors informs the PMIC of charge rate.',
    summaryMl: 'വോൾട്ടേജ് (V), കറന്റ് (I), റെസിസ്റ്റൻസ് (R), പവർ (P) എന്നിവ തമ്മിലുള്ള ബന്ധം. ചാർജ്ജിംഗ് ആംപിയർ കണക്കാക്കാൻ ഇത് അത്യാവശ്യമാണ്.',
    keyRuleEn: 'V = I × R | I = V / R | R = V / I | P = V × I',
    keyRuleMl: 'വോൾട്ട് = ആംപിയർ × റെസിസ്റ്റൻസ് | പവർ (വാട്ട്) = വോൾട്ട് × ആംപിയർ',
    benchExampleEn: 'A 0.01Ω current-sense resistor with 2.0A charging current develops a 20mV drop (V = 2A × 0.01Ω). If this drop is 0V, charging IC halts.',
    benchExampleMl: '0.01Ω കറന്റ് സെൻസ് റെസിസ്റ്ററിലൂടെ 2A കറന്റ് പോകുമ്പോൾ 20mV വോൾട്ടേജ് ഡ്രോപ്പ് ഉണ്ടാകുന്നു. ഇത് ഇല്ലാതായാൽ ചാർജ്ജിംഗ് നിൽക്കും.',
    visualFormula: 'V = I × R  ·  P = V × I',
  },
  {
    id: 'series_parallel',
    titleEn: 'Series vs Parallel Circuits on Motherboards',
    titleMl: 'സീരീസ് & പാരലൽ സർക്യൂട്ടുകൾ മദർബോർഡിൽ',
    category: 'circuits',
    summaryEn: 'Components connected in series share current; open in series breaks the whole rail. Components in parallel share voltage; short in one parallel cap grounds the entire rail.',
    summaryMl: 'സീരീസ് കണക്ഷനിൽ കറന്റ് തുല്യമാണ് (ഒന്ന് കട്ടായാൽ ലൈൻ പൂർണ്ണമായി നിലയ്ക്കും). പാരലലിൽ വോൾട്ടേജ് തുല്യമാണ് (ഒരു കപ്പാസിറ്റർ ഷോർട്ടായാൽ മുഴുവൻ ലൈനും ഗ്രൗണ്ട് ആകും).',
    keyRuleEn: 'Series: R_total = R1 + R2 (Coils, fuses, 0Ω jumpers). Parallel: 1/R = 1/R1 + 1/R2 (Filter capacitors, TVS diodes).',
    keyRuleMl: 'സീരീസ്: കോയിലുകൾ, ഫ്യൂസുകൾ, സീറോ-ഓം ജമ്പറുകൾ. പാരലൽ: ഫിൽട്ടർ കപ്പാസിറ്ററുകൾ, ടിവിഎസ് ഡയോഡുകൾ.',
    benchExampleEn: 'If VDD_MAIN has 30 parallel decoupling caps, ANY single defective cap will drag down the entire rail to 0.000V GND.',
    benchExampleMl: 'VDD_MAIN ലൈനിൽ 30 പാരലൽ കപ്പാസിറ്ററുകൾ ഉണ്ടാകും. ഇതിൽ ഏതെങ്കിലും ഒരെണ്ണം ഷോർട്ടായാൽ മുഴുവൻ ലൈനും ഡെഡ് ഷോർട്ടാകും.',
  },
  {
    id: 'ac_dc',
    titleEn: 'DC vs High-Frequency AC Switching (Buck/Boost)',
    titleMl: 'ഡിസി & ഹൈ-ഫ്രീക്വൻസി സ്വിച്ചിംഗ് സിഗ്നലുകൾ',
    category: 'power',
    summaryEn: 'Batteries provide pure Direct Current (DC). However, internal PMIC Buck & Boost regulators switch at 1MHz to 3MHz AC to step voltages up or down efficiently without overheating.',
    summaryMl: 'ബാറ്ററി നൽകുന്നത് പ്യുവർ DC ആണ്. എന്നാൽ PMIC അതിനെ 1MHz-3MHz സ്വിച്ചിംഗ് വഴി കാര്യക്ഷമമായി ബക്ക്/ബൂസ്റ്റ് വോൾട്ടേജുകളാക്കി മാറ്റുന്നു.',
    keyRuleEn: 'Never test switching inductor AC waveform with a DC multimeter—use an oscilloscope for peak-to-peak switching ripple.',
    keyRuleMl: 'സ്വിച്ചിംഗ് കോയിലുകളിലെ ഹൈ-ഫ്രീക്വൻസി പൾസുകൾ കൃത്യമായി കാണാൻ ഓസിലോസ്കോപ്പ് ഉപയോഗിക്കണം.',
    benchExampleEn: 'Backlight Boost Circuit converts 3.8V DC battery into 20V DC by pulsing through boost coil and Schottky rectifying diode.',
    benchExampleMl: 'ബാക്ക്‌ലൈറ്റ് സർക്യൂട്ടിൽ 3.8V ബാറ്ററി വോൾട്ടിനെ ബൂസ്റ്റ് കോയിലും ഡയോഡും ചേർന്ന് 20V ആക്കി ഉയർത്തുന്നു.',
  },
  {
    id: 'pullup_pulldown',
    titleEn: 'Pull-Up and Pull-Down Resistors (I2C / Buttons)',
    titleMl: 'പുൾ-അപ്പ് & പുൾ-ഡൗൺ റെസിസ്റ്ററുകൾ (I2C / ബട്ടണുകൾ)',
    category: 'circuits',
    summaryEn: 'Digital lines float in an undefined state without biasing. Pull-up resistors tie the line to 1.8V; pull-down resistors tie it to 0.0V (GND) until an active signal triggers.',
    summaryMl: 'സിഗ്നൽ ലൈനുകൾ ചുമ്മാ കിടക്കാതിരിക്കാൻ പുൾ-അപ്പ് റെസിസ്റ്ററുകൾ 1.8V-ലേക്കും, പുൾ-ഡൗൺ റെസിസ്റ്ററുകൾ ഗ്രൗണ്ടിലേക്കും കണക്റ്റ് ചെയ്യുന്നു.',
    keyRuleEn: 'I2C lines (SDA/SCL) always require 2.2kΩ to 4.7kΩ pull-up resistors to VREG_1V8. Power keys usually have 100kΩ pull-up.',
    keyRuleMl: 'I2C ലൈനുകളിൽ (SDA/SCL) എപ്പോഴും 1.8V-ലേക്ക് 2.2kΩ പുൾ-അപ്പ് റെസിസ്റ്റർ ആവശ്യമാണ്.',
    benchExampleEn: 'If a 2.2k pull-up resistor is knocked off during shield removal, Touch or Camera will fail completely with "Hardware disconnected" error.',
    benchExampleMl: 'ഷീൽഡ് അഴിക്കുമ്പോൾ 2.2k പുൾ-അപ്പ് റെസിസ്റ്റർ ഇളകിപ്പോയാൽ ടച്ച് അല്ലെങ്കിൽ ക്യാമറ വർക്ക് ചെയ്യില്ല.',
  },
  {
    id: 'component_ident',
    titleEn: 'Visual Component Identification on Board (Color, Shape, Marking)',
    titleMl: 'മദർബോർഡിലെ കമ്പോണന്റുകളെ തിരിച്ചറിയൽ (നിറം, ആകൃതി, കോഡ്)',
    category: 'components',
    summaryEn: 'Technician guide to instantly distinguishing MLCC capacitors, resistors, coils, diodes, MOSFETs, and IC packages under microscope.',
    summaryMl: 'മൈക്രോസ്കോപ്പിനടിയിൽ കപ്പാസിറ്റർ, റെസിസ്റ്റർ, കോയിൽ, ഡയോഡ്, മോസ്ഫെറ്റ് എന്നിവയെ നിറവും ആകൃതിയും നോക്കി തിരിച്ചറിയാനുള്ള ഗൈഡ്.',
    keyRuleEn: 'Capacitor = Brown/Beige, non-magnetic, no markings. Resistor = Matte Black, flat ceramic, often has code. Inductor = Charcoal Grey/Black, tall ferrite, magnetic.',
    keyRuleMl: 'കപ്പാസിറ്റർ = തവിട്ട്/മഞ്ഞ കലർന്ന നിറം. റെസിസ്റ്റർ = കറുത്ത പരന്ന പ്രതലം. കോയിൽ = കറുത്ത കട്ടിയുള്ള ഫെറൈറ്റ് ശരീരം.',
    benchExampleEn: 'Diode = Shiny black with a silver or white cathode bar on one side. MOSFET = 3-pin or 6-pin small rectangular black package.',
    benchExampleMl: 'ഡയോഡ് = ഒരു വശത്ത് വരയുള്ള തിളങ്ങുന്ന കറുത്ത ബോഡി. മോസ്ഫെറ്റ് = 3 അല്ലെങ്കിൽ 6 പിന്നുകളുള്ള ചെറിയ പാക്കേജ്.',
  },
];

export const EMMC_UFS_DATA: StorageChip[] = [
  {
    id: 'emmc_51',
    standard: 'eMMC',
    generation: 'eMMC 5.1',
    releaseYear: '2015 - Present (Budget Phones)',
    maxReadSpeed: '250 - 300 MB/s',
    maxWriteSpeed: '125 - 200 MB/s',
    busType: 'Parallel 8-bit Half-Duplex (DAT0 - DAT7)',
    voltageRails: 'VCC: 2.7V - 3.3V (NAND Core) | VCCQ: 1.8V / 1.2V (IO Controller)',
    supportedPackages: ['BGA-153', 'BGA-169', 'BGA-221 (eMCP with RAM)', 'BGA-254'],
    keyPinouts: [
      { pin: 'CLK', purposeEn: 'System Clock input up to 200MHz', purposeMl: 'സിസ്റ്റം ക്ലോക്ക് ഇൻപുട്ട് (200MHz വരെ)' },
      { pin: 'CMD', purposeEn: 'Command / Response bi-directional line', purposeMl: 'കമാൻഡ് & റെസ്പോൺസ് ലൈൻ' },
      { pin: 'DAT0 - DAT7', purposeEn: 'Parallel 8-bit data bus (DAT0 is minimum for ISP 1-bit read)', purposeMl: '8-ബിറ്റ് ഡാറ്റാ ബസ് (ISP വഴി ഫ്ലാഷ് ചെയ്യാൻ DAT0 മതി)' },
      { pin: 'RST_N', purposeEn: 'Hardware Reset signal from CPU', purposeMl: 'സി.പിയുവിൽ നിന്നുള്ള ഹാർഡ്‌വെയർ റീസെറ്റ്' },
      { pin: 'VCC & VCCQ', purposeEn: 'Core and IO power supplies', purposeMl: 'NAND പവറും IO കൺട്രോളർ വോൾട്ടേജും' },
    ],
    healthSignsEn: 'Easy JTAG / UFI Box shows "0x01 Normal" (0%-10% life used). When it shows "0x09 - 90%-100% life consumed", chip enters permanent write-protection (read-only lock/bootloop).',
    healthSignsMl: 'UFI ബോക്സിൽ 0x01 Normal കാണിച്ചാൽ ഹെൽത്ത് ശരിയാണ്. 0x09 (90%-100% ലൈഫ് തീർന്നു) എന്ന് കാണിച്ചാൽ ഫോൺ റീസ്റ്റാർട്ട് ആവുകയോ റീഡ്-ഒൺലി ആകുകയോ ചെയ്യും.',
    commonBrands: ['Samsung (SEC)', 'SK Hynix', 'Micron', 'SanDisk / WD', 'Kingston'],
  },
  {
    id: 'ufs_21',
    standard: 'UFS',
    generation: 'UFS 2.1 / 2.2',
    releaseYear: '2017 - 2021 (Midrange & Flags)',
    maxReadSpeed: '850 - 1000 MB/s',
    maxWriteSpeed: '260 - 500 MB/s',
    busType: 'Serial Full-Duplex Differential Pairs (DIN / DOUT)',
    voltageRails: 'VCC: 3.3V | VCCQ: 1.2V | VCCQ2: 1.8V',
    supportedPackages: ['BGA-153', 'BGA-254 (uMCP with LPDDR4X)'],
    keyPinouts: [
      { pin: 'DIN_T / DIN_C', purposeEn: 'High-speed differential input data pair', purposeMl: 'ഹൈ-സ്പീഡ് ഡിഫറൻഷ്യൽ ഇൻപുട്ട് ജോഡി' },
      { pin: 'DOUT_T / DOUT_C', purposeEn: 'High-speed differential output data pair', purposeMl: 'ഹൈ-സ്പീഡ് ഡിഫറൻഷ്യൽ ഔട്ട്പുട്ട് ജോഡി' },
      { pin: 'REF_CLK', purposeEn: '19.2MHz / 26MHz Reference Clock from PMIC/CPU', purposeMl: 'റഫറൻസ് ക്ലോക്ക് സിഗ്നൽ' },
      { pin: 'RESET_N', purposeEn: 'Active-low reset signal', purposeMl: 'റീസെറ്റ് ലൈൻ' },
    ],
    healthSignsEn: 'Supports SCSI Command Queuing. Health checked via UFS BGA socket on EasyJTAG Plus or MiTester. Pre-EOL and Lifetime estimation registers A & B.',
    healthSignsMl: 'ഫുൾ-ഡ്യൂപ്ലെക്സ് സീരിയൽ സിസ്റ്റം. UFS സോക്കറ്റ് ഉപയോഗിച്ച് ഈസി ജെടാഗിൽ ലൈഫ് എസ്റ്റിമേഷൻ പരിശോധിച്ച് ഹെൽത്ത് അറിയാം.',
    commonBrands: ['Samsung', 'SK Hynix', 'Kioxia (Toshiba)', 'Micron'],
  },
  {
    id: 'ufs_31',
    standard: 'UFS',
    generation: 'UFS 3.1 / 4.0',
    releaseYear: '2020 - Present (Upper Midrange & Flagships)',
    maxReadSpeed: '2100 - 4200 MB/s',
    maxWriteSpeed: '1200 - 2800 MB/s',
    busType: 'Multi-lane M-PHY Gear 4/5 Serial Architecture',
    voltageRails: 'VCC: 2.5V - 3.3V | VCCQ: 1.2V',
    supportedPackages: ['BGA-153', 'BGA-254', 'BGA-297 (UFS 4.0)'],
    keyPinouts: [
      { pin: 'LANE0_RX / TX', purposeEn: 'Primary bidirectional M-PHY differential lanes', purposeMl: 'പ്രധാന ഹൈ-സ്പീഡ് ഡിഫറൻഷ്യൽ ലൈൻ' },
      { pin: 'LANE1_RX / TX', purposeEn: 'Secondary lane for double throughput', purposeMl: 'ഡബിൾ സ്പീഡിനായുള്ള സെക്കൻഡറി ലൈൻ' },
      { pin: 'REF_CLK', purposeEn: 'High-precision low-jitter reference clock', purposeMl: 'ഹൈ-പ്രിസിഷൻ ക്ലോക്ക്' },
    ],
    healthSignsEn: 'Write Booster technology. Highly sensitive to thermal reballing stress. Reball strictly with 183°C or 158°C low-melt paste to avoid NAND die delamination.',
    healthSignsMl: 'ഹൈ-സ്പീഡ് ചിപ്പുകൾ. റീബോൾ ചെയ്യുമ്പോൾ അധികം ചൂടാകരുത്; 183°C അല്ലെങ്കിൽ 158°C പേസ്റ്റ് മാത്രം ഉപയോഗിക്കുക.',
    commonBrands: ['Samsung', 'Micron', 'SK Hynix', 'Kioxia'],
  },
];

export const SCHEMATIC_DICTIONARY: SchematicCode[] = [
  // Power Rails
  {
    code: 'VBUS',
    category: 'power',
    fullNameEn: 'USB Voltage Bus (5V - 20V)',
    fullNameMl: 'യു.എസ്.ബി ഇൻപുട്ട് വോൾട്ടേജ് (5V - 20V)',
    meaningEn: 'The external 5V to 20V DC power rail supplied from the charger via the USB or Lightning port.',
    meaningMl: 'ചാർജർ കേബിളിൽ നിന്ന് ഫോണിലേക്ക് കയറുന്ന 5V മുതൽ 20V വരെയുള്ള മെയിൻ പവർ ലൈൻ.',
    typicalVoltage: '5.0V / 9.0V / 12.0V DC',
    diagnosticTipEn: 'If missing at Sub-board flex, replace Type-C port; if 5V enters OVP but does not exit, OVP IC is blown.',
    diagnosticTipMl: 'സബ്-ബോർഡിൽ 5V ഇല്ലെങ്കിൽ പോർട്ട് മാറ്റുക; OVP ഐ.സിയിലേക്ക് 5V കയറുന്നുണ്ടെങ്കിലും പുറത്തേക്ക് വരുന്നില്ലെങ്കിൽ OVP ബൈപ്പാസ് ചെയ്യുക.',
  },
  {
    code: 'VBAT / PP_BATT_VCC',
    category: 'power',
    fullNameEn: 'Battery Positive Voltage Rail',
    fullNameMl: 'ബാറ്ററി പോസിറ്റീവ് വോൾട്ടേജ് ലൈൻ',
    meaningEn: 'Direct battery power line connected to the positive terminal of the lithium battery pack.',
    meaningMl: 'ബാറ്ററിയുടെ പോസിറ്റീവ് പിന്നിൽ നിന്ന് നേരിട്ട് ബോർഡിലേക്ക് വരുന്ന വോൾട്ടേജ് ലൈൻ.',
    typicalVoltage: '3.7V - 4.35V DC',
    diagnosticTipEn: 'Direct dead short on VBAT instantly heats up battery terminal area or Tigris/PMI charging IC.',
    diagnosticTipMl: 'ഈ ലൈൻ ഷോർട്ടായാൽ ഡിസി പവർ സപ്ലൈയിൽ കുത്തുമ്പോൾ തന്നെ ഫുൾ ഷോർട്ട് അടിക്കും.',
  },
  {
    code: 'VPH_PWR / VDD_MAIN',
    category: 'power',
    fullNameEn: 'System Phase Power / Main Logic Rail',
    fullNameMl: 'സിസ്റ്റം മെയിൻ പവർ ലൈൻ (VPH_PWR)',
    meaningEn: 'The primary system power plane generated by the Charging IC / Sub-PMIC (PMI632, PM6150L, Tigris). Powers 80% of phone circuitry.',
    meaningMl: 'ചാർജ്ജിംഗ് ഐ.സി ഉത്പാദിപ്പിക്കുന്ന പ്രധാന സിസ്റ്റം വോൾട്ടേജ്. ഫോണിലെ പ്രധാന ചിപ്പുകളിലേക്കെല്ലാം പോകുന്നത് ഇതാണ്.',
    typicalVoltage: '3.80V - 4.20V DC',
    diagnosticTipEn: 'Most common dead-short rail in smartphones. Diode drop is typically 0.380V. If 0.000V, find shorted MLCC cap with rosin smoke.',
    diagnosticTipMl: 'സ്മാർട്ട്‌ഫോണുകളിൽ ഏറ്റവും കൂടുതൽ ഷോർട്ട് ആകുന്ന ലൈൻ. റോസിൻ പുകയോ തെർമൽ ക്യാമറയോ വെച്ച് ഷോർട്ട് കണ്ടെത്തുക.',
  },
  {
    code: 'LDO',
    category: 'power',
    fullNameEn: 'Low Dropout Linear Regulator',
    fullNameMl: 'ലോ ഡ്രോപ്പ്-ഔട്ട് ലീനിയർ റെഗുലേറ്റർ (LDO)',
    meaningEn: 'Low-noise, ripple-free linear regulators inside PMIC providing clean power to cameras, audio, sensors, and display bias.',
    meaningMl: 'ക്യാമറ, ഓഡിയോ, സെൻസറുകൾ എന്നിവയ്ക്ക് കൃത്യവും നോയ്സ് ഇല്ലാത്തതുമായ വോൾട്ടേജ് നൽകുന്ന ലൈനുകൾ.',
    typicalVoltage: '1.2V, 1.8V, 2.8V, 3.0V, 3.3V',
    diagnosticTipEn: 'LDO outputs will not turn on until PMIC receives enable (EN) command from CPU. Check Diode drop first.',
    diagnosticTipMl: 'സി.പിയുവിൽ നിന്ന് കമാൻഡ് കിട്ടിയാൽ മാത്രമേ LDO വോൾട്ടുകൾ ഓൺ ആകൂ.',
  },
  {
    code: 'BUCK',
    category: 'power',
    fullNameEn: 'Buck Switching Step-Down Regulator',
    fullNameMl: 'ബക്ക് സ്വിച്ചിംഗ് സ്റ്റെപ്പ്-ഡൗൺ റെഗുലേറ്റർ',
    meaningEn: 'High-current, high-efficiency inductor-based switching supplies for CPU cores, GPU, modem, and RAM.',
    meaningMl: 'സി.പിയു, റാം എന്നിവയ്ക്ക് ഉയർന്ന കറന്റ് കുറഞ്ഞ വോൾട്ടേജിൽ നൽകുന്ന ഹൈ-എഫിഷ്യൻസി റെഗുലേറ്റർ.',
    typicalVoltage: '0.65V - 1.25V DC (High Amps)',
    diagnosticTipEn: 'CPU core buck coils normally measure low resistance (5Ω - 20Ω to GND). Do NOT mistake for a short!',
    diagnosticTipMl: 'സി.പിയു ബക്ക് കോയിലുകളിൽ സ്വാഭാവികമായി 5Ω-20Ω കുറഞ്ഞ റീഡിംഗ് ഉണ്ടാവും. അത് ഷോർട്ടല്ല.',
  },
  {
    code: 'AVDD / DVDD / IOVDD',
    category: 'power',
    fullNameEn: 'Analog, Digital, and Input/Output VDD Supplies',
    fullNameMl: 'അനലോഗ്, ഡിജിറ്റൽ, ഐ.ഒ പവർ ലൈനുകൾ',
    meaningEn: 'Sensor & display power rails: AVDD is analog core power; DVDD is digital logic core; IOVDD is 1.8V interface logic.',
    meaningMl: 'ക്യാമറകളിലും ഡിസ്‌പ്ലേകളിലും ഉള്ള അനലോഗ് (AVDD 2.8V), ഡിജിറ്റൽ (DVDD 1.05V), ഇന്റർഫേസ് (IOVDD 1.8V) പവറുകൾ.',
    typicalVoltage: 'AVDD: 2.8V | DVDD: 1.05V | IOVDD: 1.8V',
    diagnosticTipEn: 'Camera failure is 90% caused by missing AVDD 2.8V or DVDD 1.05V from a blown LDO filter bead.',
    diagnosticTipMl: 'ക്യാമറ പ്രവർത്തിക്കാതിരിക്കാൻ കാരണം പ്രധാനമായും AVDD 2.8V വോൾട്ട് കാണാത്തതാണ്.',
  },

  // Signals and Buses
  {
    code: 'I2C (SDA / SCL)',
    category: 'signal',
    fullNameEn: 'Inter-Integrated Circuit (Serial Data / Serial Clock)',
    fullNameMl: 'I2C കമ്മ്യൂണിക്കേഷൻ ബസ് (ഡാറ്റ & ക്ലോക്ക്)',
    meaningEn: 'Two-wire serial bus linking CPU to Touch, Cameras, Charging IC, PMIC, and Gyro sensors at 400kHz.',
    meaningMl: 'സി.പിയു മറ്റ് ഐ.സികളുമായി ആശയവിനിമയം നടത്തുന്ന രണ്ട് വയർ ബസ് (SDA ഡാറ്റ, SCL ക്ലോക്ക്).',
    typicalVoltage: '1.80V (Pulled-up)',
    diagnosticTipEn: 'Both SDA and SCL must measure identical diode drop (~0.620V) and have 1.8V with pull-up. If SDA is 0V, a slave chip is clamping bus.',
    diagnosticTipMl: 'രണ്ട് ലൈനുകളിലും തുല്യ ഡയോഡ് വാല്യൂ (0.620V) ഉണ്ടാവണം. ഒരെണ്ണത്തിൽ 0V ആണെങ്കിൽ ഏതെങ്കിലും ഒരു ഐ.സി കേടാണ്.',
  },
  {
    code: 'SPI (MOSI / MISO / CLK / CS)',
    category: 'signal',
    fullNameEn: 'Serial Peripheral Interface',
    fullNameMl: 'സീരിയൽ പെരിഫറൽ ഇന്റർഫേസ് (SPI ബസ്)',
    meaningEn: 'High-speed 4-wire synchronous bus for fingerprint scanners, display controllers, and baseband modem.',
    meaningMl: 'ഫിംഗർപ്രിന്റ് സ്കാനർ, ഡിസ്‌പ്ലേ എന്നിവയിൽ ഉപയോഗിക്കുന്ന ഹൈ-സ്പീഡ് 4-വയർ ബസ്.',
    typicalVoltage: '1.80V',
    diagnosticTipEn: 'Check Chip Select (CS) line; if CS is never pulled low by CPU, the peripheral is never selected.',
    diagnosticTipMl: 'ഫിംഗർപ്രിന്റ് വർക്ക് ആകാത്തതിൽ SPI ലൈനുകൾ പ്രധാന പങ്കുവഹിക്കുന്നു.',
  },
  {
    code: 'MIPI (DSI / CSI)',
    category: 'signal',
    fullNameEn: 'Mobile Industry Processor Interface (Display / Camera)',
    fullNameMl: 'MIPI ഹൈ-സ്പീഡ് ലൈനുകൾ (ഡിസ്‌പ്ലേ & ക്യാമറ)',
    meaningEn: 'Ultra-high-speed differential pairs carrying pixel video data to screen (DSI) and from cameras (CSI).',
    meaningMl: 'ഡിസ്‌പ്ലേയിലേക്കും ക്യാമറയിലേക്കും ഹൈ-സ്പീഡ് വീഡിയോ ഡാറ്റ എത്തിക്കുന്ന ലൈനുകൾ.',
    typicalVoltage: '1.2V Differential Signaling',
    diagnosticTipEn: 'Every differential pair (CLK_P/N, D0_P/N, D1_P/N) MUST have perfectly balanced diode drop (±15mV). Any open pair breaks image.',
    diagnosticTipMl: 'എല്ലാ MIPI ലൈനുകളിലും ഡയോഡ് റീഡിംഗ് തികച്ചും തുല്യമായിരിക്കണം (0.380V). ഒരെണ്ണം കട്ടായാൽ ഡിസ്‌പ്ലേ ബ്ലാങ്കാകും.',
  },
  {
    code: 'RST_N / RESET_L',
    category: 'signal',
    fullNameEn: 'Active-Low Hardware Reset',
    fullNameMl: 'ആക്ടീവ്-ലോ ഹാർഡ്‌വെയർ റീസെറ്റ് ലൈൻ',
    meaningEn: 'Signals that hold a peripheral or chip in reset state when 0.0V (LOW). Must rise to 1.8V (HIGH) for normal operation.',
    meaningMl: 'ഐ.സികളെ റീസെറ്റ് ചെയ്യുന്ന ലൈൻ. സാധാരണ അവസ്ഥയിൽ ഇതിൽ 1.8V ഉണ്ടാവണം.',
    typicalVoltage: '1.80V (Normal Active)',
    diagnosticTipEn: 'If LCD_RESET_N stays 0.0V, display panel stays in permanent hardware shutdown.',
    diagnosticTipMl: 'ഡിസ്‌പ്ലേ റീസെറ്റ് ലൈനിൽ 1.8V വരാതിരുന്നാൽ ഡിസ്‌പ്ലേ ഓൺ ആവില്ല.',
  },
  {
    code: 'TP / DNP',
    category: 'signal',
    fullNameEn: 'Test Point / Do Not Populate',
    fullNameMl: 'ടെസ്റ്റ് പോയിന്റ് / ഘടിപ്പിക്കാത്ത കമ്പോണന്റ്',
    meaningEn: 'TP = Round gold test pad on PCB for factory probing. DNP / NC = Schematic component footprint intentionally left empty.',
    meaningMl: 'TP = ബോർഡിലെ സ്വർണ്ണ ടെസ്റ്റ് പോയിന്റ്. DNP = കമ്പനി മനപ്പൂർവ്വം ഒഴിവാക്കിയ കമ്പോണന്റ് (അവിടെ സാധനം കാണില്ല).',
    typicalVoltage: 'N/A',
    diagnosticTipEn: 'Do not worry if you see an empty pad labeled DNP/NC in the schematic—it is not a missing knocked-off part.',
    diagnosticTipMl: 'സ്കീമാറ്റിക്സിൽ DNP എന്ന് കണ്ടാൽ അവിടെ പാർട്ട് ഇല്ലാത്തത് തകരാറല്ലെന്ന് മനസ്സിലാക്കുക.',
  },

  // Circuit Codes
  {
    code: 'OVP / OCP / OTP',
    category: 'circuit',
    fullNameEn: 'Over-Voltage, Over-Current, and Over-Temperature Protection',
    fullNameMl: 'ഓവർ വോൾട്ടേജ്, കറന്റ്, ടെമ്പറേച്ചർ സംരക്ഷണ സർക്യൂട്ടുകൾ',
    meaningEn: 'Safety circuits: OVP disconnects VBUS if charger exceeds 6.5V/14V; OCP limits short current; OTP shuts down PMIC on thermal runaway.',
    meaningMl: 'കൂടിയ വോൾട്ടേജോ ചൂടോ വരുമ്പോൾ ബോർഡ് കത്താതെ സംരക്ഷിക്കുന്ന സേഫ്റ്റി ചിപ്പുകൾ.',
    typicalVoltage: 'OVP cutoff > 6.0V on 5V lines',
    diagnosticTipEn: 'Burnt OVP chip on sub-board is #1 reason for dead 0.000A USB draw; bypass input to output pad with jumper.',
    diagnosticTipMl: 'ചാർജ്ജിംഗ് ആംപിയർ 0.00A ആകാൻ പ്രധാന കാരണം OVP കത്തിയതാണ്; ഇത് ജമ്പർ ഇട്ട് ബൈപ്പാസ് ചെയ്യാം.',
  },
  {
    code: 'WTR / SDR / RFFE',
    category: 'circuit',
    fullNameEn: 'Wireless Transceiver / RF Front-End',
    fullNameMl: 'റേഡിയോ ഫ്രീക്വൻസി ട്രാൻസീവർ & ഫ്രണ്ട് എൻഡ്',
    meaningEn: 'RF silicon handling 2G/3G/4G/5G modulation, frequency up/down conversion, and antenna switching.',
    meaningMl: 'നെറ്റ്‌വർക്ക് റേഞ്ചും കോളിംഗും സാധ്യമാക്കുന്ന ആർ.എഫ് ട്രാൻസീവർ ചിപ്പുകൾ.',
    typicalVoltage: '1.0V & 1.8V LDO supplies',
    diagnosticTipEn: 'No Service or Unknown Baseband in settings is typically cured by reballing or replacing WTR/SDR transceiver.',
    diagnosticTipMl: 'ഫോണിൽ ബേസ്ബാൻഡ് കാണിക്കാതിരിക്കുകയോ റേഞ്ച് വരാതിരിക്കുകയോ ചെയ്താൽ WTR ഐ.സി മാറ്റുക.',
  },
  {
    code: 'BSI / BATT_NTC',
    category: 'circuit',
    fullNameEn: 'Battery Size Indicator / Negative Temperature Coefficient Thermistor',
    fullNameMl: 'ബാറ്ററി ഐഡി & തെർമിസ്റ്റർ ലൈനുകൾ',
    meaningEn: 'Senses battery capacity and real-time internal battery temperature. Protects against thermal explosion during fast charging.',
    meaningMl: 'ബാറ്ററിയുടെ ചൂടും കപ്പാസിറ്റിയും PMIC-ക്ക് അറിയിച്ചു നൽകുന്ന സെൻസിംഗ് ലൈൻ.',
    typicalVoltage: '1.8V Pull-up (reads ~0.600V - 0.750V)',
    diagnosticTipEn: 'Broken BSI/NTC line causes instant "Battery temperature too low/high - Charging stopped" warning or reboot every 3 minutes.',
    diagnosticTipMl: 'ഈ ലൈൻ കട്ടായാൽ "Battery Temperature Error" വരികയോ ഫോൺ ഓരോ 3 മിനിറ്റിലും റീസ്റ്റാർട്ട് ആവുകയോ ചെയ്യും.',
  },
];

export const REPAIR_COURSES: RepairCourse[] = [
  {
    id: 'course_l3_l4',
    titleEn: 'Smartphone Chiplevel Hardware (L3 / L4 Mastery)',
    titleMl: 'സ്മാർട്ട്‌ഫോൺ ചിപ്‌ലെവൽ ഹാർഡ്‌വെയർ (L3 / L4 കോഴ്സ്)',
    level: 'Master / L4',
    duration: '30 to 45 Days (Full-time Hands-on)',
    mode: 'Hands-on Lab',
    curriculumEn: [
      'Microscope soldering & precision 0.02mm jumper track rebuilding',
      'SoC layered CPU + RAM double-decker reballing (Snapdragon & Exynos)',
      'Black glue underfilled CPU & RAM separation without blistering',
      'DC Power supply boot sequence 4-digit reading & fault isolation',
      'Thermal camera & Rosin smoke micro-short tracing',
      'Display touch, backlight boost, and audio codec line repair',
    ],
    curriculumMl: [
      'മൈക്രോസ്കോപ്പ് സോൾഡറിംഗും 0.02mm ജമ്പർ ട്രാക്ക് നിർമ്മാണവും',
      'സ്നാപ്ഡ്രാഗൺ / എക്സിനോസ് CPU + RAM ഡബിൾ ഡെക്കർ റീബോളിംഗ്',
      'സി.പിയു & റാം ബ്ലാക്ക് ഗ്ലൂ സേഫായി എടുക്കലും റീബോളിംഗും',
      'ഡിസി പവർ സപ്ലൈ ആംപിയർ കണ്ട് തകരാർ കണ്ടെത്തൽ',
      'റോസിൻ പുകയും തെർമൽ ക്യാമറയും ഉപയോഗിച്ചുള്ള ഷോർട്ട് കണ്ടെത്തൽ',
    ],
    recommendedToolsEn: 'Stereo Zoom Microscope (7X-45X), Quick 861DW Hot Air Station, JBC / T12 Precision Iron, QianLi / Mechanic iShell Screwdrivers.',
    recommendedToolsMl: 'സ്റ്റീരിയോ മൈക്രോസ്കോപ്പ്, ക്വിക്ക് 861DW ഹോട്ട് എയർ സ്റ്റേഷൻ, T12 / JBC സോൾഡറിംഗ് അയൺ.',
    websiteUrl: 'https://fixbench.local/courses/hardware',
  },
  {
    id: 'course_emmc_ufs',
    titleEn: 'eMMC & UFS Chip Programming & ISP Data Recovery',
    titleMl: 'ഇ.എം.എം.സി & യു.എഫ്.എസ് പ്രോഗ്രാമിംഗും ഡാറ്റാ റിക്കവറിയും',
    level: 'Intermediate',
    duration: '15 to 20 Days',
    mode: 'Online + Bench Practicals',
    curriculumEn: [
      'UFI Box, EasyJTAG Plus, and MiTester operational mastery',
      'ISP (In-System Programming) 1-bit pinpoint micro-soldering (DAT0, CLK, CMD, GND)',
      'RPMB partition clean & write-protection unlocking',
      'Diagnosing 90%-100% pre-EOL memory health decay and dead bootloop',
      'Partition table dump, firmware unbrick, and user lock removal without data loss',
      'eMMC to eMMC / UFS upgrade and donor board cloning',
    ],
    curriculumMl: [
      'UFI ബോക്സും EasyJTAG പ്ലസും ഉപയോഗിച്ചുള്ള ട്രെയിനിംഗ്',
      'ISP 1-ബിറ്റ് ജമ്പർ വയറിംഗ് (DAT0, CLK, CMD, GND)',
      'RPMB ക്ലീനിംഗും മെമ്മറി ഹെൽത്ത് റിക്കവറിയും',
      'ഡെഡ് ബൂട്ട് റിപ്പയറും ഡാറ്റാ നഷ്ടപ്പെടാതെയുള്ള അൺലോക്കിംഗും',
    ],
    recommendedToolsEn: 'EasyJTAG Plus Box, UFI Box with BGA-153/254 Sockets, High-magnification microscope, 0.02mm silver jumper wire.',
    recommendedToolsMl: 'EasyJTAG പ്ലസ് ബോക്സ്, UFI ബോക്സ്, BGA സോക്കറ്റുകൾ, സിൽവർ ജമ്പർ വയർ.',
    websiteUrl: 'https://fixbench.local/courses/emmc',
  },
  {
    id: 'course_software_flash',
    titleEn: 'Android & Keypad Software, Flashing & Unlocking',
    titleMl: 'ആൻഡ്രോയിഡ് & കീപാഡ് സോഫ്റ്റ്‌വെയർ, ഫ്ലാഷിംഗ് & അൺലോക്കിംഗ്',
    level: 'Beginner',
    duration: '15 Days',
    mode: 'Online + Bench Practicals',
    curriculumEn: [
      'Qualcomm EDL 9008 mode test point shorting and auth flashing',
      'MediaTek MTK BROM bypass & scatter flashing via SP Flash Tool / UnlockTool',
      'Samsung Odin flashing, CSC change, and Knox bypass',
      'Unisoc / Spreadtrum SPD Research Download flashing and dead boot repair',
      'FRP bypass protocols, IMEI repair guidelines, and network unlock standards',
    ],
    curriculumMl: [
      'ക്വാൽകോം 9008 EDL ടെസ്റ്റ് പോയിന്റ് ഫ്ലാഷിംഗ്',
      'മീഡിയാടെക് BROM ബൈപ്പാസും അൺലോക്കിംഗും',
      'സാംസങ് ഒഡിൻ ഫ്ലാഷിംഗും FRP അൺലോക്കും',
      'Unisoc / SPD ടൂൾ ഉപയോഗിച്ച് കീപാഡ്, ബജറ്റ് ആൻഡ്രോയിഡ് ഫോൺ ഫ്ലാഷിംഗ്',
    ],
    recommendedToolsEn: 'UnlockTool, Chimera, UMT Dongle, Hydra Tool, CM2 Dongle, high-speed 100W PD Type-C data cables.',
    recommendedToolsMl: 'UnlockTool, UMT ഡോംഗിൾ, CM2 ഡോംഗിൾ, നല്ല ക്വാളിറ്റിയുള്ള ടൈപ്പ്-സി കേബിളുകൾ.',
    websiteUrl: 'https://fixbench.local/courses/software',
  },
];
