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

// =========================================================================
// 1. ALL 46 PROFESSIONAL TOOLS & EQUIPMENT DIRECTORY
// =========================================================================
export const INITIAL_TOOLS: ToolItem[] = [
  // ================= 1. DIAGNOSTICS (10 Tools) =================
  {
    id: 'tl-1',
    name: 'Digital Multimeter (True RMS)',
    category: 'Diagnostics',
    usage: 'Measure diode-mode (GR) readings, DC voltage, resistance, and continuity across smartphone motherboard test points.',
    advisableTip: 'Test GR with battery and charger disconnected. Always place RED probe on GND and BLACK probe on test line for forward PN-junction drop.',
    examples: 'Sunshine DT-17N, Mechanic DT-19N, Fluke 15B+/17B+',
  },
  {
    id: 'tl-2',
    name: 'DC Power Supply (30V / 5A)',
    category: 'Diagnostics',
    usage: 'Power motherboards without battery, read boot current wave draw, and perform safe short-circuit voltage injection.',
    advisableTip: 'Never exceed 4.2V on VBAT/VPH_PWR lines. Start low (1.0V–1.8V, 1A–2A limit) for short injection to prevent blown IC dies.',
    examples: 'Korad KA3005D, Wanptek WPS305H, Sunshine P-3005',
  },
  {
    id: 'tl-3',
    name: '6-Port USB Power Detector & Fast-Charge Analyzer',
    category: 'Diagnostics',
    usage: 'Monitor real-time USB charging current (0A to 3A+) and identify handshake protocols (QC, PD, VOOC, AFC) without opening the phone.',
    advisableTip: '0.00A indicates open port or blown OVP IC; 0.45A steady indicates fake charging (PMIC not bucking); 1.5A–2.5A indicates active fast charge handshake.',
    examples: 'Sunshine SS-302D, Mechanic 861Pro, ChargerLAB POWER-Z',
  },
  {
    id: 'tl-4',
    name: 'Short Killer / Precision Voltage Injector',
    category: 'Diagnostics',
    usage: 'Inject regulated sub-2V high-current pulses into shorted capacitors and power lines to produce immediate localized thermal melt.',
    advisableTip: 'NEVER inject higher voltage than the rail nominal rating (max 1.0V on CPU/RAM bucks, max 4.0V on VBAT). Always pulse momentarily.',
    examples: 'Sunshine Short Killer, Kaisi Short Circuit Detector, Relife RL-084',
  },
  {
    id: 'tl-5',
    name: 'Thermal Imaging Camera (PCB Macro Focus)',
    category: 'Diagnostics',
    usage: 'Instant non-contact visual heat mapping to detect micro-leakage and direct shorts down to 10mA without guessing.',
    advisableTip: 'Mount with a macro lens to focus on microscopic 0201/0402 caps. Compare suspicious spots against known-good board thermal signatures.',
    examples: 'InfiRay P2 Pro, QianLi SuperCam X, Sunshine TB-01',
  },
  {
    id: 'tl-6',
    name: 'USB Rosin Atomizer Pen',
    category: 'Diagnostics',
    usage: 'Deposit an ultra-thin layer of white rosin vapor across suspected logic board regions for quick visual short hunting.',
    advisableTip: 'Hold 1-2 cm above board so vapor settles velvety white. As soon as voltage is applied, the shorted component turns clear in 0.2s.',
    examples: 'Mechanic Rosin Dispenser Pen, Sunshine S-918E, Relife RL-069A',
  },
  {
    id: 'tl-7',
    name: 'Digital Storage Oscilloscope (DSO 100MHz+)',
    category: 'Diagnostics',
    usage: 'Analyze dynamic clock pulses (32.768kHz sleep crystal, 19.2MHz SysClk), I2C/SPI serial communication, and MIPI differential packets.',
    advisableTip: 'Always use 10X probe attenuation to avoid capacitive loading on sensitive high-speed crystal tracks.',
    examples: 'Rigol DS1054Z, Hantek 2D72, FNIRSI 1014D',
  },
  {
    id: 'tl-8',
    name: 'LCR Digital Smart Tweezers',
    category: 'Diagnostics',
    usage: 'Rapidly test SMD capacitors, inductors, and resistors directly on logic board test points without desoldering.',
    advisableTip: 'Discharge large filtering caps before testing capacitance to protect delicate tweezer input circuitry.',
    examples: 'Miniware DT71, LCR-Reader-MPA, Sunshine Smart Tweezer',
  },
  {
    id: 'tl-9',
    name: 'Multi-Brand Battery Activation & Quick-Charge Jig',
    category: 'Diagnostics',
    usage: 'Re-activate deeply discharged 0V lithium-ion batteries and safely test battery terminal voltage and charging current.',
    advisableTip: 'Do not leave aged or physically swollen batteries on boost mode for more than 5 minutes.',
    examples: 'Sunshine SS-909, Mechanic BA27 / BA33, Kaisi K-9208',
  },
  {
    id: 'tl-10',
    name: 'Trinocular Stereo Microscope with 0.5X Barlow Lens & LED Ring',
    category: 'Diagnostics',
    usage: 'High-magnification optical inspection of micro-cracks, burnt pads, torn flex traces, solder bridging, and BGA ball alignment.',
    advisableTip: 'Use a 0.5X or 0.7X Barlow lens to double the working clearance underneath, leaving ample room for hot air rework nozzles and irons.',
    examples: 'Sunshine SZM45T-B1, Mechanic MC75T, AmScope SM-4TP',
  },

  // ================= 2. SOLDERING & REWORK (10 Tools) =================
  {
    id: 'tl-11',
    name: 'Digital Hot Air Rework Station (1000W High Flow)',
    category: 'Soldering & Rework',
    usage: 'Desolder and resolder SMD passives, RF shields, FPC connectors, and BGA chips with precise digital temperature and airflow curves.',
    advisableTip: 'Pre-warm the board perimeter before lifting large ICs; maintain 90° perpendicular nozzle angle and never scrape forcibly.',
    examples: 'Quick 861DW (1000W), Sugon 8620DX, Atten ST-862D',
  },
  {
    id: 'tl-12',
    name: 'High-Frequency Precision Micro-Soldering Station',
    category: 'Soldering & Rework',
    usage: 'Nano-soldering jumper wires, rebuilding torn pads, touch-up FPC pins, and micro-wicking logic board ground pads.',
    advisableTip: 'Use C210 cartridge for fine jumper work (0.01mm/0.02mm) and C245 cartridge for heavy ground thermal mass pads.',
    examples: 'JBC CD-2BQF, Aixun T3A/T3B, Sugon T26D',
  },
  {
    id: 'tl-13',
    name: 'Intelligent Preheating / Heating Platform',
    category: 'Soldering & Rework',
    usage: 'Even bottom heating of motherboards to prevent thermal shock, board bending, and layer blister during CPU/BGA rework.',
    advisableTip: 'Set bottom plate between 130°C–160°C to allow lower top-side hot air temperatures and reduce stress on adjacent glued chips.',
    examples: 'Miniware MHP30, Sunshine SS-T12A modular series, Mechanic ET-10',
  },
  {
    id: 'tl-14',
    name: 'Multi-Axis Motherboard PCB Fixture & Clamp',
    category: 'Soldering & Rework',
    usage: 'Firmly clamp and stabilize irregularly shaped Android smartphone logic boards during high-temperature rework.',
    advisableTip: 'Choose synthetic stone or ceramic-composite fixtures that resist up to 500°C without transferring excessive heat to the table.',
    examples: 'Mechanic Universal Fixture MR6, Sunshine SS-601B, QianLi iClamp',
  },
  {
    id: 'tl-15',
    name: 'Ultra-Fine Titanium Anti-Magnetic Tweezers',
    category: 'Soldering & Rework',
    usage: 'Place microscopic 01005/0201 SMD parts, handle delicate 0.009mm jumper wire, and lift melted BGA ICs vertically.',
    advisableTip: 'Keep tips protected with silicone sleeve when not in use. Clean flux residue with alcohol wipes; never bend tips on shield frames.',
    examples: '2UUL Ti-Tweezers, Mechanic 009 King, Relife RT-14A',
  },
  {
    id: 'tl-16',
    name: 'Leaded / Lead-Free Precision Solder Wire (63/37 & SAC305)',
    category: 'Soldering & Rework',
    usage: 'Create reliable low-resistance electrical joints, tin pad surfaces, and bridge micro jumper points.',
    advisableTip: '0.3mm to 0.5mm 63/37 Sn/Pb alloy flows smoothly at 183°C. For lead-free compliance, use Sn96.5/Ag3.0/Cu0.5.',
    examples: 'Mechanic Sn63/Pb37 0.3mm, Relife RL-440, Kester 44',
  },
  {
    id: 'tl-17',
    name: 'Low-Melting Bismuth Solder Alloy (138°C)',
    category: 'Soldering & Rework',
    usage: 'Lower the effective melting point of high-temperature factory solder pads (FPC connectors, charging ports, sensitive camera sockets).',
    advisableTip: 'Thoroughly wick away all low-melt alloy before installing the final new part; residual bismuth makes joints brittle over time.',
    examples: 'Mechanic 138°C Low-Melt Paste/Wire, Relife RL-404, Chip Quik SMD291',
  },
  {
    id: 'tl-18',
    name: 'No-Clean RMA / NC Rosin Soldering Flux',
    category: 'Soldering & Rework',
    usage: 'Prevent metal oxidation, reduce surface tension, and ensure smooth spherical BGA solder ball formation during reflow.',
    advisableTip: 'Use syringe plunger with curved metal needle for exact drop dosing. Keep flux away from microphone acoustic mesh holes.',
    examples: 'Amtech NC-559-V2-TF, Kingbo RMA-218, Relife RL-422-IM',
  },
  {
    id: 'tl-19',
    name: 'Desoldering Copper Wick / Braid (0.8mm - 2.5mm)',
    category: 'Soldering & Rework',
    usage: 'Remove excess solder and flatten BGA pads on PCBs and IC chips before reballing.',
    advisableTip: 'Add fresh flux before wicking. Glide the iron flat over the braid; never drag dry braid across delicate logic board pads.',
    examples: 'Goot Wick CP-2015, Sunshine SS-033, Relife RL-2015',
  },
  {
    id: 'tl-20',
    name: 'Universal Magnetic BGA Reballing Stencil & Base Set',
    category: 'Soldering & Rework',
    usage: 'Align and reball solder paste grids onto power ICs, audio codecs, charging ICs, baseband modems, and CPUs.',
    advisableTip: 'Ensure 0.12mm Japanese steel stencils with anti-bulging square holes. Blot excess solvent from solder paste with tissue before spreading.',
    examples: 'Amaoe Universal Android Stencils, QianLi Black Stencil Set, Mechanic Stencils',
  },

  // ================= 3. OPENING & PREP (6 Tools) =================
  {
    id: 'tl-21',
    name: 'Digital Vacuum LCD Screen / Back Cover Heating Separator Plate',
    category: 'Opening & Prep',
    usage: 'Soften waterproof adhesive around Android rear glass, battery covers, and front display assemblies with built-in vacuum suction.',
    advisableTip: 'Set temperature between 80°C and 85°C for 3–5 minutes. Avoid exceeding 90°C to prevent backlight polarizer yellowing on LCD panels.',
    examples: 'Sunshine S-918K, UYUE 948T, Mechanic 361 Pro',
  },
  {
    id: 'tl-22',
    name: 'Ultra-Thin Flexible Curved-Screen Steel Pry Blades',
    category: 'Opening & Prep',
    usage: 'Slice through factory adhesive gaskets on modern curved OLED edges and tight back panels without cracking glass.',
    advisableTip: 'Dip tip slightly in IPA (alcohol) to neutralize glue friction; insert at a shallow angle and never lever against inner OLED panel.',
    examples: 'Mechanic King Kong Blade, QianLi Curved Screen Disassembly Card, Sunshine SS-027',
  },
  {
    id: 'tl-23',
    name: 'Anti-Static Anti-Scratch Plastic Spudgers & Opening Picks',
    category: 'Opening & Prep',
    usage: 'Safely disconnect battery flex connectors, camera FPCs, display sockets, and antenna cables without shorting pins or marring frames.',
    advisableTip: 'Never use metal tweezers or steel blades to pop open live battery connectors; ESD plastic prevents accidental trace shorts.',
    examples: 'QianLi iPry, Relife RL-068, Mechanic Plastic Triangle Picks',
  },
  {
    id: 'tl-24',
    name: 'Ergonomic Heavy-Duty Suction Cup Plier Clamp',
    category: 'Opening & Prep',
    usage: 'Deliver even perpendicular tensile pull to safely pop stubborn screen assemblies and tight glued rear panels.',
    advisableTip: 'Lock suction cups near the frame edge; ensure vacuum lever is fully engaged before pulling.',
    examples: 'Jakemy JM-OP05, Sunshine SS-040, Kaisi Suction Clamp',
  },
  {
    id: 'tl-25',
    name: 'Heated Ultrasonic Cleaner Tank (35W / 60W)',
    category: 'Opening & Prep',
    usage: 'Clean water-damaged logic boards, remove corrosion underneath BGA chips, and eliminate flux residue.',
    advisableTip: 'Submerge stripped boards in specialized PCB cleaning liquid or 99% IPA. Run 3-minute cycles; remove microphones and cameras first.',
    examples: 'Baku BK-9050, Sunshine SS-6508, Codyson Ultrasonic',
  },
  {
    id: 'tl-26',
    name: 'High-Speed Rechargeable Electric Micro-Grinder / Dremel Pen',
    category: 'Opening & Prep',
    usage: 'Cut stubborn soldered RF shields, mill away stripped screws, and polish cut logic board edges.',
    advisableTip: 'Use miniature tungsten carbide burrs at low vibration; shield board components with Kapton tape to catch conductive metal dust.',
    examples: 'QianLi iTool Dremel Pen, Sunshine SS-101A, Mechanic Grinder',
  },

  // ================= 4. OCA & DISPLAY REFURB (6 Tools) =================
  {
    id: 'tl-27',
    name: 'Electric OCA Glue Remover Motor Tool',
    category: 'OCA & Display Refurb',
    usage: 'Effortlessly roll up and spin off stubborn old OCA glue and polarizing residue from separated LCD/OLED glass.',
    advisableTip: 'Run motor clockwise/counter-clockwise with light horizontal sweeps; do not press down against bare display digitizer.',
    examples: 'Sunshine S-918B, Mechanic IR10 Pro, Relife RL-056B',
  },
  {
    id: 'tl-28',
    name: 'Automatic Vacuum OCA Laminating Machine',
    category: 'OCA & Display Refurb',
    usage: 'Laminate replacement glass and OCA film onto phone display panels in a vacuum chamber with zero initial bubbles.',
    advisableTip: 'Verify vacuum pressure reaches -98kPa before rubber press descends; calibrate sponge mould height for each screen thickness.',
    examples: 'MT-102 Mini Laminator, Sunshine S-918F Plus, Forward Blue Laminator',
  },
  {
    id: 'tl-29',
    name: 'Air Bubble Remover Autoclave De-Bubbler Tank',
    category: 'OCA & Display Refurb',
    usage: 'Eliminate microscopic air pockets remaining in laminated OCA displays using 5-6 bar heated air compression.',
    advisableTip: 'Run for 8–12 minutes at 45°C–50°C under 0.5–0.6 MPa pressure. Never exceed 60°C to prevent LCD discoloration.',
    examples: 'Sunshine S-918L, Mechanic iBubble, YMJ Bubble Remover',
  },
  {
    id: 'tl-30',
    name: 'Ultra-High-Tensile Golden Molybdenum Wire (0.028mm / 0.035mm)',
    category: 'OCA & Display Refurb',
    usage: 'Slice cleanly through the glue bond between cracked top glass and the fragile underlying display digitizer.',
    advisableTip: 'Pull wire horizontally flat against the heated separation plate; avoid angling upward to prevent slicing into polarizer layers.',
    examples: 'Sunshine SS-051 (0.03mm), Mechanic Golden Wire, Relife RL-059',
  },
  {
    id: 'tl-31',
    name: 'Universal Phone Display OCA Film Positioning & Alignment Mold',
    category: 'OCA & Display Refurb',
    usage: 'Precisely register and bond replacement glass lenses to OLED/LCD panels with sub-millimeter edge symmetry.',
    advisableTip: 'Clean screen with anti-dust cloth in a laminar flow booth before placing in alignment mould.',
    examples: 'QianLi Universal Alignment Mold, Mechanic Screen Positioner, Sunshine Universal Fixture',
  },
  {
    id: 'tl-32',
    name: 'Dust-Free Cleanroom Workbench (HEPA Filter Laminar Flow)',
    category: 'OCA & Display Refurb',
    usage: 'Provide a pressurized stream of particulate-free air to eliminate dust specks during glass lamination and screen refurbishing.',
    advisableTip: 'Run fan unit 5 minutes before beginning glass assembly; use green dust-detection LED light strip to spot stray fibers.',
    examples: 'Sunshine SS-917C Dust-Free Booth, Mechanic Clean Room Bench, Relife RL-918',
  },

  // ================= 5. SOFTWARE & FLASHING (6 Tools) =================
  {
    id: 'tl-33',
    name: 'Qualcomm 9008 EDL Deep Flash Auto-Boot Cable',
    category: 'Software & Flashing',
    usage: 'Force Qualcomm Snapdragon Android devices (Xiaomi, Vivo, Oppo, Realme, OnePlus) into Emergency Download Mode (EDL 9008) without test points.',
    advisableTip: 'Hold the cable push-button for 5 seconds while plugging into PC USB, then release to trigger HS-USB QDLoader 9008 port.',
    examples: 'QianLi EDL Cable, Sunshine SS-905D, Hydra EDL Cable',
  },
  {
    id: 'tl-34',
    name: 'ISP / eMMC / UFS Chip-Off High-Speed Programmer Box',
    category: 'Software & Flashing',
    usage: 'Read/write health partitions, repair RPMB corruptions, flash dead bootloaders, and recover data via direct motherboard ISP test points.',
    advisableTip: 'Keep DAT0, CMD, CLK, and VCC/VCCQ jumper wires under 5cm in length to maintain high-frequency signal integrity.',
    examples: 'EasyJTAG Plus, Medusa Pro II, UFi Box',
  },
  {
    id: 'tl-35',
    name: 'Multi-Boot Android Test & Factory Mode Jig Hub',
    category: 'Software & Flashing',
    usage: 'Hardware jig box for putting Samsung into Odin Download Mode, MTK devices into BROM mode, and Spreadtrum/Unisoc into Diag mode.',
    advisableTip: 'Connect ground first; choose 300K / 523K / 619K resistance modes for Samsung Download / UART modes.',
    examples: 'Z3X Micro UART Jig, Chimera Multi-Port Cable, Octoplus Cable Set',
  },
  {
    id: 'tl-36',
    name: 'Dedicated Bench Diagnostic PC / Laptop (Windows 10/11 64-bit)',
    category: 'Software & Flashing',
    usage: 'Run board schematic viewers (Pragmafix, Borneo, ZXW, XinZhiZao), flashing tools, and USB diagnostic suites.',
    advisableTip: 'Disable Windows Driver Signature Enforcement when installing specialized MediaTek / Qualcomm VCOM USB drivers.',
    examples: 'Lenovo ThinkPad / Dell Latitude with dedicated USB 3.0 controller ports',
  },
  {
    id: 'tl-37',
    name: 'Professional Multi-Brand Hardware Security Dongles',
    category: 'Software & Flashing',
    usage: 'FRP bypass, bootloader unlock, flash repair, IMEI NVRAM restore, and firmware flashing across all major Android OEM platforms.',
    advisableTip: 'Keep dongle firmware and client software updated; always back up modem EFS / QCN / NVRAM partitions before flashing.',
    examples: 'UnlockTool, UMT (Ultimate Multi Tool), Hydra Tool, Chimera Tool',
  },
  {
    id: 'tl-38',
    name: 'High-Speed Shielded USB Type-C & Micro-USB Data Flashing Cables',
    category: 'Software & Flashing',
    usage: 'High-integrity data transfer preventing sudden disconnections during critical multi-gigabyte Android firmware flashes.',
    advisableTip: 'Use cables with 24AWG power cores and braided shielding under 1 meter in length; discard cables with loose port latch springs.',
    examples: 'Baseus Kevlar Fast-Data, Anker PowerLine III, Mechanic High-Speed Flash Cable',
  },

  // ================= 6. CONSUMABLES & SAFETY (8 Tools) =================
  {
    id: 'tl-39',
    name: '99.9% High-Purity Isopropyl Alcohol (IPA)',
    category: 'Consumables & Safety',
    usage: 'Strip away dried flux, dissolve frame glue adhesives, and evaporate moisture from liquid-damaged motherboards.',
    advisableTip: 'Always use ESD squeeze dispenser bottle with needle nozzle. Never spray IPA directly into acoustic mic holes or camera lens housings.',
    examples: 'Sunshine S-901 IPA Bottle, MG Chemicals 99.9% IPA, Mechanic Pure IPA',
  },
  {
    id: 'tl-40',
    name: 'UV Curable Solder Mask Insulating Resin & 3W UV Lamp',
    category: 'Consumables & Safety',
    usage: 'Insulate jumper wires, cover exposed copper ground planes, and secure rebuilt BGA solder pads against accidental bridges.',
    advisableTip: 'Apply microscopic dab with needle tip, stretch jumper wire taut, and cure under 395nm UV torch for 10–15 seconds until rock solid.',
    examples: 'Mechanic UV Solder Mask (Green/Black), Sunshine SS-014 UV Curing Light',
  },
  {
    id: 'tl-41',
    name: 'High-Temperature Polyimide Kapton Insulating Tape',
    category: 'Consumables & Safety',
    usage: 'Protect heat-sensitive plastic connectors, microphones, and camera sockets from direct hot air exposure during rework up to 300°C.',
    advisableTip: 'Smooth down tape edges firmly so stray hot air cannot slip underneath and melt plastic connector latches.',
    examples: '3M Polyimide Kapton Tape, Sunshine High-Temp Tape, Relife RL-064',
  },
  {
    id: 'tl-42',
    name: 'Pure Copper Foil EMI & Heat Dissipation Shielding Tape',
    category: 'Consumables & Safety',
    usage: 'Bridge RF shield ground enclosures, shield sensitive audio circuits, and channel heat away from processor chips.',
    advisableTip: 'Solder foil edges to ground pad rim for solid RF grounding; ensure conductive adhesive side contacts clean metal.',
    examples: '3M Copper Foil Tape, Mechanic Conductive Shielding Tape',
  },
  {
    id: 'tl-43',
    name: 'ESD Grounding Wrist Strap & Conductive Bench Mat',
    category: 'Consumables & Safety',
    usage: 'Safely dissipate electrostatic charges from the technician body to true earth ground before touching sensitive CMOS ICs.',
    advisableTip: 'Verify 1 Megaohm safety resistor inside strap wire; clip grounding snap firmly to verified earth ground point.',
    examples: 'Hakko ESD Safe Mat, Sunshine Antistatic Mat, 3M Static Control',
  },
  {
    id: 'tl-44',
    name: 'Heat-Resistant Magnetic Silicone Project Mat (500°C)',
    category: 'Consumables & Safety',
    usage: 'Organize disassembled screws, components, and tools on an insulated surface that withstands direct soldering iron contact.',
    advisableTip: 'Group screws by section into numbered magnetic compartments to prevent long-screw damage into PCB display tracks.',
    examples: 'Mechanic S-160 Magnetic Mat, Sunshine S-160, Relife RL-004M',
  },
  {
    id: 'tl-45',
    name: 'Heavy-Duty Workbench Fume Extractor / Smoke Absorber',
    category: 'Consumables & Safety',
    usage: 'Filter out hazardous rosin fumes, lead vapors, and volatilized flux particulates directly at the soldering iron tip.',
    advisableTip: 'Position flexible suction hood within 5cm–10cm of the PCB; replace activated carbon / HEPA filter quarterly.',
    examples: 'Sunshine SS-6604 Fume Extractor, Quick 6101A, Kaisi K-618',
  },
  {
    id: 'tl-46',
    name: 'Fireproof Lithium Battery Safety Bag & Ceramic Safety Scissors',
    category: 'Consumables & Safety',
    usage: 'Safe isolation and storage of punctured, swollen, or smoking lithium-ion battery packs to prevent workshop fires.',
    advisableTip: 'Use non-conductive ceramic scissors to cut battery flexes; never pierce swollen lithium battery pouches with metal tools.',
    examples: 'Lipo Guard Fireproof Battery Bag, QianLi Ceramic Non-Conductive Scissors, Mechanic Fireproof Bag',
  },
];

// =========================================================================
// 2. SMD REWORK HEAT & AIRFLOW PRESET BENCHMARKS (10 Profiles)
// =========================================================================
export const INITIAL_HEAT_PRESETS: HeatPresetItem[] = [
  {
    id: 'ht-1',
    task: 'Back Glass / Screen Adhesive Softening',
    hotAirTemp: '80°C – 90°C',
    airflow: '30% – 40%',
    ironTemp: 'N/A',
    notes: 'Heat evenly around perimeter in sweeping motions. Never hover on one spot. Softens polyurethane/acrylic tape without distorting plastic chassis or polarizer.',
  },
  {
    id: 'ht-2',
    task: 'SMD 0201 / 0402 Cap, Resistor, Diode Removal',
    hotAirTemp: '300°C – 320°C',
    airflow: '20% – 30%',
    ironTemp: '320°C – 340°C',
    notes: 'Use low airflow so micro passives do not fly away. Apply drop of flux; nudge with fine curved tweezers before lifting.',
  },
  {
    id: 'ht-3',
    task: 'Plastic FPC Connector Removal & Replacement',
    hotAirTemp: '280°C – 310°C',
    airflow: '30% – 40%',
    ironTemp: '300°C – 320°C',
    notes: 'Shield neighboring connectors with Kapton tape or heat sink. Pre-tin anchor legs with 138°C low-melt alloy. Heat predominantly from board underside if clear.',
  },
  {
    id: 'ht-4',
    task: 'USB-C & Micro-USB Charging Port Replacement',
    hotAirTemp: '330°C – 350°C',
    airflow: '40% – 50%',
    ironTemp: '340°C – 360°C',
    notes: 'Pre-tin heavy ground anchor legs with low-melt 138°C solder alloy. Heat from underside or perimeter; protect inner plastic tongue from direct hot air blast.',
  },
  {
    id: 'ht-5',
    task: 'Metal RF Shields / Can Removal (Desoldering)',
    hotAirTemp: '350°C – 380°C',
    airflow: '60% – 70%',
    ironTemp: '360°C – 380°C',
    notes: 'Apply generous flux along shield perimeter seam. Circular hot air pattern around shield edge; gently lift with pry blade once perimeter solder turns liquid.',
  },
  {
    id: 'ht-6',
    task: 'Standard BGA ICs (PMIC, Audio Codec, Wi-Fi IC)',
    hotAirTemp: '330°C – 350°C',
    airflow: '40% – 50%',
    ironTemp: '330°C – 350°C',
    notes: 'Apply NC flux around IC perimeter. Heat in smooth circular motion for 25-35s. Gently nudge corner with tweezers; lift vertically only when IC floats freely.',
  },
  {
    id: 'ht-7',
    task: 'CPU / UFS Underfill Black Glue Removal',
    hotAirTemp: '220°C – 240°C',
    airflow: '30% – 35%',
    ironTemp: 'N/A',
    notes: 'Soften epoxy glue without melting solder balls underneath. Gently scrape along chip border using 007 hook blade; do not dig into PCB copper mask.',
  },
  {
    id: 'ht-8',
    task: 'CPU / RAM / UFS Sandwiched BGA Chip Lifting',
    hotAirTemp: '340°C – 365°C',
    airflow: '50% – 60%',
    ironTemp: '340°C – 360°C',
    notes: 'Use preheating plate set to 150°C below board. Heat CPU evenly with circular motions for 45-60s. Slip ultra-thin curved blade underneath once solder liquefies.',
  },
  {
    id: 'ht-9',
    task: 'Micro-Soldering Iron Pad Cleaning & Wicking',
    hotAirTemp: 'N/A',
    airflow: 'N/A',
    ironTemp: '320°C – 350°C',
    notes: 'Apply ample tacky flux. Lay fresh desoldering braid flat on pads. Gently glide knife/chisel tip iron across braid; never drag dry braid across board.',
  },
  {
    id: 'ht-10',
    task: 'BGA Stencil Reballing (Direct Heat / Hot Air)',
    hotAirTemp: '280°C – 300°C',
    airflow: '20% – 30%',
    ironTemp: 'N/A',
    notes: 'Use 183°C solder paste blotted dry of excess oil. Hold stencil flat with tweezers. Heat nozzle from 3-4 cm away with low airflow until all spheres turn glossy silver.',
  },
];

// =========================================================================
// 3. WORKSHOP BENCH ADVICE & SAFETY PROTOCOLS (10 Guidelines)
// =========================================================================
export const INITIAL_TOOL_ADVICE: ToolAdviceItem[] = [
  {
    id: 'adv-1',
    type: 'Do',
    title: 'Always Measure Diode Drop (GR) in Reverse Bias',
    detail: 'Place the RED multimeter probe on Motherboard Ground (GND) and probe the signal line with the BLACK probe. This forward-biases the internal IC protection diode and yields an accurate reading between 0.250V and 0.750V.',
  },
  {
    id: 'adv-2',
    type: 'Avoid',
    title: 'Never Exceed Nominal Voltage During Short Injection',
    detail: 'Injecting 4V into a 1.0V CPU or RAM power rail instantly destroys the processor die. Always confirm schematic line voltage limits before injecting current, and limit injection to max 1.0V–1.2V on secondary buck lines.',
  },
  {
    id: 'adv-3',
    type: 'Do',
    title: 'Clean Away Low-Melt Bismuth Alloy Thoroughly',
    detail: '138°C bismuth solder degrades joint structural strength and becomes brittle under thermal expansion over time. Always wick pads clean with copper braid and re-solder with standard 183°C or SAC305 solder.',
  },
  {
    id: 'adv-4',
    type: 'Avoid',
    title: 'Never Use Metal Tweezers on Live Battery FPC Connectors',
    detail: 'Prying battery connectors with metallic tools shorts VBAT directly to GND or nearby data lines, instantly blowing OVP chips or burning the main power management IC.',
  },
  {
    id: 'adv-5',
    type: 'Do',
    title: 'Utilize a 0.5X / 0.7X Barlow Lens on Stereo Microscopes',
    detail: 'A Barlow reduction lens doubles the physical vertical clearance between objective lens and motherboard, giving your hot air nozzle, tweezers, and soldering iron comfortable working room without bumping the optics.',
  },
  {
    id: 'adv-6',
    type: 'Avoid',
    title: 'Never Blow Hot Air Directly Into Acoustic Microphones',
    detail: 'Digital MEMS microphones have an acoustic inlet hole. Hot air or flux vapor entering the hole instantly ruptures the fragile internal silicon diaphragm. Always mask microphones with Kapton tape or a heat shield coin.',
  },
  {
    id: 'adv-7',
    type: 'Do',
    title: 'Use Rosin Vapor or Thermal Camera for Micro-Shorts',
    detail: 'Blindly replacing ICs wastes hours. Rosin fog or a thermal camera pinpoints the exact 0201 capacitor glowing hot in under 1 second without subjecting the board to destructive excessive current.',
  },
  {
    id: 'adv-8',
    type: 'Avoid',
    title: 'Never Lever or Dig Stiff Blades Under Glued BGA ICs',
    detail: 'Lifting a BGA chip before all solder balls have completely liquefied tears copper pads off the logic board, requiring tedious micro-jumper reconstruction. Wait until the IC floats freely on its solder balls.',
  },
  {
    id: 'adv-9',
    type: 'Do',
    title: 'Always Store Punctured or Swollen Batteries in Fireproof Bags',
    detail: 'Damaged lithium-ion pouch cells can undergo violent thermal runaway minutes or hours after puncture. Keep sand buckets and fireproof isolation pouches near the bench, and use ceramic non-conductive scissors.',
  },
  {
    id: 'adv-10',
    type: 'Avoid',
    title: 'Never Drag Dry Desoldering Braid Across Logic Board Pads',
    detail: 'Wicking without adequate tacky flux causes the copper braid to weld itself to delicate logic board pads. If pulled dry, the pad peels right off the board. Always keep braid flooded with flux.',
  },
];

// =========================================================================
// 4. INTERACTIVE BENCH METERS SIMULATOR DATA (Preserved for Live Sim Mode)
// =========================================================================
export interface InteractiveMeterItem {
  id: string;
  toolType: 'multimeter' | 'power_supply' | 'usb_meter' | 'smd_station' | 'oscilloscope' | 'thermal_rosin';
  titleEn: string;
  titleMl: string;
  tagEn: string;
  tagMl: string;
  summaryEn: string;
  summaryMl: string;
  keySpecs: { labelEn: string; labelMl: string; valueEn: string; valueMl: string }[];
  modesOrSteps: {
    nameEn: string;
    nameMl: string;
    rangeOrValue: string;
    readingStatus?: 'normal' | 'short' | 'leakage' | 'alert' | 'info';
    techniqueEn: string;
    techniqueMl: string;
    benchTipEn: string;
    benchTipMl: string;
  }[];
  warningEn?: string;
  warningMl?: string;
}

export const TOOLS_METERS_DATA: InteractiveMeterItem[] = [
  {
    id: 'tool_multimeter',
    toolType: 'multimeter',
    titleEn: 'Digital Multimeter (DMM)',
    titleMl: 'ഡിജിറ്റൽ മൾട്ടിമീറ്റർ (DMM)',
    tagEn: 'Primary Probing Tool',
    tagMl: 'പ്രധാന ടെസ്റ്റിംഗ് ഉപകരണം',
    summaryEn: 'Essential diagnostic instrument for Diode Drop (GR), DC voltages, continuity, resistance, and capacitance on high-density smartphone logic boards.',
    summaryMl: 'സ്മാർട്ട്‌ഫോൺ മദർബോർഡിലെ ഡയോഡ് വാല്യൂ (GR), ഡിസി വോൾട്ടേജ്, ലൈൻ കണ്ടിന്യൂയിറ്റി, റെസിസ്റ്റൻസ്, കപ്പാസിറ്റൻസ് എന്നിവ കൃത്യമായി അളക്കാനുള്ള ഉപകരണം.',
    keySpecs: [
      { labelEn: 'Resolution', labelMl: 'റെസല്യൂഷൻ', valueEn: '4.5 or 5-digit true RMS recommended', valueMl: '4.5 അല്ലെങ്കിൽ 5-ഡിജിറ്റ് ട്രൂ RMS' },
      { labelEn: 'Diode Test Voltage', labelMl: 'ഡയോഡ് ഓപ്പൺ സർക്യൂട്ട് വോൾട്ട്', valueEn: 'Approx 2.5V - 3.2V across open leads', valueMl: 'ഏകദേശം 2.5V - 3.2V' },
      { labelEn: 'Probe Tips', labelMl: 'പ്രോബ് സൂചികൾ', valueEn: 'Ultra-fine gold-plated 0.5mm / 0.7mm needle points', valueMl: '0.5mm / 0.7mm സൂചി പോലുള്ള ഗോൾഡ് ടിപ്പുകൾ' },
      { labelEn: 'Key Rule', labelMl: 'പ്രധാന നിയമം', valueEn: 'Red probe on GND for Diode Mode (Reverse Bias)', valueMl: 'ഡയോഡ് മോഡിൽ റെഡ് പ്രോബ് എപ്പോഴും ഗ്രൗണ്ടിൽ' },
    ],
    modesOrSteps: [
      {
        nameEn: 'Diode / GR Mode (Ground Resistance)',
        nameMl: 'ഡയോഡ് / ജി.ആർ മോഡ് (ഗ്രൗണ്ട് റെസിസ്റ്റൻസ്)',
        rangeOrValue: '0.000V - 2.999V (or OL)',
        readingStatus: 'normal',
        techniqueEn: 'Connect RED probe to Motherboard Shield/GND. Touch BLACK probe to the test point/pin. Measures PN-junction diode drop in forward bias inside connected IC silicon.',
        techniqueMl: 'റെഡ് പ്രോബ് ബോർഡിലെ ഗ്രൗണ്ടിലോ ഷീൽഡിലോ വെക്കുക. ബ്ലാക്ക് പ്രോബ് ടെസ്റ്റ് പോയിന്റിലോ പിന്നിലോ വെക്കുക. ഐ.സിക്ക് ഉള്ളിലെ പി.എൻ ജംഗ്ഷൻ വോൾട്ടേജ് ഡ്രോപ്പ് അളക്കുന്നു.',
        benchTipEn: '0.000V - 0.050V = Short to GND; 0.250V - 0.750V = Normal healthy rail; OL = Open line or missing pull-up.',
        benchTipMl: '0.000 - 0.050V = ഷോർട്ട്; 0.250 - 0.750V = നോർമൽ; OL = ലൈൻ കട്ട് അല്ലെങ്കിൽ ഐ.സി കണക്ഷൻ നഷ്ടപ്പെട്ടു.',
      },
      {
        nameEn: 'DC Voltage Mode (Live Power Probing)',
        nameMl: 'ഡിസി വോൾട്ടേജ് മോഡ് (ലൈവ് വോൾട്ടേജ്)',
        rangeOrValue: '0.0V - 20.0V DC',
        readingStatus: 'normal',
        techniqueEn: 'Black probe firmly to Ground (GND). Red probe to active power rail while battery or DC power supply is connected and power key triggered.',
        techniqueMl: 'ബ്ലാക്ക് പ്രോബ് ഗ്രൗണ്ടിൽ ഉറപ്പിക്കുക. ഫോൺ ഓൺ ചെയ്യുമ്പോൾ റെഡ് പ്രോബ് വോൾട്ടേജ് ലൈനിൽ വെച്ച് വോൾട്ട് എത്രയെന്ന് നോക്കുക.',
        benchTipEn: 'Check VBUS (5V/9V), VBAT (3.8V-4.3V), VPH_PWR (3.8V-4.2V), PMIC LDOs (1.8V, 2.8V, 3.0V), and CPU Core Bucks (0.75V-1.1V).',
        benchTipMl: 'VBUS 5V, ബാറ്ററി 3.8V-4.2V, LDO ലൈനുകൾ (1.8V, 2.8V), പ്രോസസ്സർ ബക്ക് വോൾട്ടുകൾ (0.75V-1.1V) എന്നിവ അളക്കുക.',
      },
      {
        nameEn: 'Continuity & Buzzer Mode (Track Check)',
        nameMl: 'കണ്ടിന്യൂയിറ്റി & ബസ്സർ മോഡ് (ട്രാക്ക് പരിശോധന)',
        rangeOrValue: '< 50Ω beeps',
        readingStatus: 'info',
        techniqueEn: 'Touch probes across 0-ohm resistors, ferrite beads, inductors, fuses, speaker coils, or trace ends.',
        techniqueMl: 'കോയിലുകൾ, 0-ഓം റെസിസ്റ്ററുകൾ, ഫ്യൂസുകൾ, സ്പീക്കർ കോയിലുകൾ, ലൈൻ ട്രാക്ക് കട്ട് പരിശോധിക്കാൻ ഉപയോഗിക്കുക.',
        benchTipEn: 'Never use buzzer mode to declare a short on CPU/GPU core lines! Core lines normally measure 5Ω-20Ω to ground, which will sound a false buzzer.',
        benchTipMl: 'സി.പിയു / ജി.പിയു ലൈനുകളിൽ ബസ്സർ മോഡ് വെച്ച് ഷോർട്ട് പറയരുത്! അവിടെ സ്വാഭാവികമായി 5Ω-20Ω കുറഞ്ഞ റീഡിംഗ് ഉണ്ടാവും.',
      },
      {
        nameEn: 'Resistance / Ohms Mode (Ω)',
        nameMl: 'റെസിസ്റ്റൻസ് / ഓംസ് മോഡ് (Ω)',
        rangeOrValue: '0.1Ω - 20MΩ',
        readingStatus: 'info',
        techniqueEn: 'Power off device completely. Measure pull-up resistors on I2C clock/data lines (2.2kΩ), battery NTC thermistors (10kΩ/47kΩ), and current sense resistors (0.01Ω).',
        techniqueMl: 'പവർ പൂർണ്ണമായും ഓഫ് ചെയ്ത് I2C ലൈനുകളിലെ പുൾ-അപ്പ് റെസിസ്റ്ററുകളും (2.2kΩ), ബാറ്ററി NTC തെർമിസ്റ്ററുകളും (10kΩ/47kΩ) അളക്കുക.',
        benchTipEn: 'If a thermistor reads under 2kΩ at room temp (25°C), device will trigger false "Battery Overheat / Charging Paused" warning.',
        benchTipMl: 'സാധാരണ താപനിലയിൽ NTC തെർമിസ്റ്റർ 2kΩ-ൽ കുറവാണെങ്കിൽ ഫോണിൽ "Battery Temperature Too High" എറർ വരും.',
      },
      {
        nameEn: 'Capacitance Mode (Farads)',
        nameMl: 'കപ്പാസിറ്റൻസ് മോഡ് (ഫാരഡ്)',
        rangeOrValue: '10pF - 100µF',
        readingStatus: 'info',
        techniqueEn: 'Test removed or isolated filter/coupling capacitors. Decoupling capacitors along VDD_MAIN or buck lines typically rate 10µF to 22µF.',
        techniqueMl: 'ബോർഡിൽ നിന്ന് മാറ്റിയ കപ്പാസിറ്ററുകളുടെ കപ്പാസിറ്റി (µF/nF) കൃത്യമായി ടെസ്റ്റ് ചെയ്യാൻ ഉപയോഗിക്കുക.',
        benchTipEn: 'Must remove one leg or take capacitor off board for accurate µF reading, as parallel caps on the rail will sum up.',
        benchTipMl: 'പാരലൽ കപ്പാസിറ്ററുകളുടെ യഥാർത്ഥ വാല്യൂ കിട്ടാൻ ഒരറ്റം മാറ്റുകയോ ബോർഡിൽ നിന്ന് ഇളക്കുകയോ ചെയ്യണം.',
      },
    ],
    warningEn: 'Always discharge capacitors before measuring resistance or capacitance to prevent blowing the multimeter input fuse.',
    warningMl: 'റെസിസ്റ്റൻസും കപ്പാസിറ്റൻസും അളക്കുന്നതിന് മുൻപ് വോൾട്ടേജ് പൂർണ്ണമായും ഡിസ്ചാർജ് ചെയ്യുക.',
  },
  {
    id: 'tool_power_supply',
    toolType: 'power_supply',
    titleEn: 'DC Regulated Power Supply',
    titleMl: 'ഡിസി പവർ സപ്ലൈ (4-ഡിജിറ്റ് / 5-ഡിജിറ്റ്)',
    tagEn: 'Boot Sequence & Current Diagnostics',
    tagMl: 'ബൂട്ടിംഗ് & ഷോർട്ട് ഫൈൻഡിംഗ്',
    summaryEn: 'The benchmark tool for diagnosing phone boot failure, secondary rail dead shorts, PMIC lockup, and sleep cycle current draw without needing a battery.',
    summaryMl: 'ബാറ്ററി ഇല്ലാതെ ഫോൺ ഓൺ ചെയ്യാനും, എത്ര ആംപിയർ കറന്റ് എടുക്കുന്നുവെന്ന് കണ്ട് തകരാർ നിമിഷങ്ങൾക്കകം കണ്ടെത്താനുമുള്ള ഉപകരണം.',
    keySpecs: [
      { labelEn: 'Voltage Setting', labelMl: 'വോൾട്ടേജ് ക്രമീകരണം', valueEn: '4.00V - 4.20V DC (Standard VBAT)', valueMl: '4.00V - 4.20V DC (ബാറ്ററി ലൈൻ)' },
      { labelEn: 'Current Limit', labelMl: 'ആംപിയർ പരിധി', valueEn: 'Set to 2.0A or 3.0A max for bench boot', valueMl: 'ഫോൺ ബൂട്ട് ചെയ്യാൻ പരമാവധി 2.0A - 3.0A' },
      { labelEn: 'Boot Cable', labelMl: 'ബൂട്ട് കേബിൾ', valueEn: 'Dedicated iBoot / Android One-Click Power Cable with BATT_ID resistors', valueMl: 'ബാറ്ററി ഐഡി റെസിസ്റ്ററുള്ള സ്പെഷ്യൽ ബൂട്ട് കേബിൾ' },
    ],
    modesOrSteps: [
      {
        nameEn: '0.000A No Reaction Upon Power Key Press',
        nameMl: '0.000A - പവർ കീ അമർത്തുമ്പോൾ യാതൊരു അനക്കവുമില്ല',
        rangeOrValue: '0.000 A',
        readingStatus: 'alert',
        techniqueEn: 'Power key line disconnected, 1.8V PWR_KEY voltage missing from PMIC, or battery connector VBAT trace open.',
        techniqueMl: 'പവർ കീ സ്വിച്ച് കേടാണ്, പവർ കീയിലെ 1.8V കാണാനില്ല, അല്ലെങ്കിൽ ബാറ്ററി കണക്ടർ ലൈൻ കട്ടാണ്.',
        benchTipEn: 'Measure voltage at power key pad: must show ~1.8V or ~4.0V. When pressed, it must drop to 0.0V (GND). If 0V always, PMIC not outputting standby bias.',
        benchTipMl: 'പവർ കീ പാഡിൽ 1.8V വോൾട്ട് ഉണ്ടോയെന്ന് നോക്കുക. കീ അമർത്തുമ്പോൾ അത് 0.0V ആകണം.',
      },
      {
        nameEn: 'Direct Short Before Pressing Power Key',
        nameMl: 'പവർ കീ അമർത്തുന്നതിന് മുമ്പേ ഫുൾ ഷോർട്ട് (കറന്റ് ലിമിറ്റ് അടിക്കുന്നു)',
        rangeOrValue: 'Max Amps (e.g. 2.0A - 5.0A)',
        readingStatus: 'short',
        techniqueEn: 'Primary rail short: VBAT, VDD_MAIN, or VPH_PWR filter capacitor or Charging IC blown short to ground.',
        techniqueMl: 'പ്രൈമറി ലൈൻ ഷോർട്ട്: VBAT അല്ലെങ്കിൽ VPH_PWR ലൈനിലെ കപ്പാസിറ്ററോ ചാർജ്ജിംഗ് ഐ.സിയോ ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ആയിരിക്കുന്നു.',
        benchTipEn: 'Do not force high voltage! Lower supply to 1.2V - 1.5V, apply rosin smoke or thermal camera, and find the component melting first.',
        benchTipMl: 'കൂടുതൽ വോൾട്ട് നൽകരുത്! വോൾട്ടേജ് 1.2V-ലേക്ക് കുറച്ച് റോസിൻ പുകയോ തെർമൽ ക്യാമറയോ ഉപയോഗിച്ച് ചൂടാവുന്ന കപ്പാസിറ്റർ കണ്ടെത്തുക.',
      },
      {
        nameEn: 'Low Current Hang: 0.010A - 0.050A Stuck',
        nameMl: 'കുറഞ്ഞ ആംപിയറിൽ കുടുങ്ങുന്നു: 0.010A - 0.050A',
        rangeOrValue: '0.010A - 0.050A',
        readingStatus: 'leakage',
        techniqueEn: 'Main PMIC initialization failure, 32.768kHz sleep crystal oscillator dead, or secondary buck/LDO line short.',
        techniqueMl: 'മെയിൻ PMIC തകരാർ, 32.768kHz ക്രിസ്റ്റൽ ഓസിലേറ്റർ കേടായി, അല്ലെങ്കിൽ ഏതെങ്കിലും സെക്കൻഡറി LDO ലൈൻ ഷോർട്ട്.',
        benchTipEn: 'Check secondary PMIC inductors (Buck rails 0.8V, 1.2V, 1.8V) in diode mode. One inductor rail likely has short or leakage.',
        benchTipMl: 'PMIC-ക്ക് ചുറ്റുമുള്ള കോയിലുകൾ ഡയോഡ് മോഡിൽ പരിശോധിച്ച് ഷോർട്ട് ആയ ലൈൻ കണ്ടെത്തുക.',
      },
      {
        nameEn: 'CPU / Memory Hang: 0.080A - 0.180A Stuck',
        nameMl: 'സി.പിയു / മെമ്മറി തകരാർ: 0.080A - 0.180A-ൽ നിൽക്കുന്നു',
        rangeOrValue: '0.080A - 0.180A',
        readingStatus: 'alert',
        techniqueEn: 'PMIC secondary supplies are good, but CPU cannot communicate with eMMC / UFS flash memory, or RAM cold solder.',
        techniqueMl: 'പവർ ഐ.സി ശരിയായി വോൾട്ട് തരുന്നുണ്ട്, എന്നാൽ സി.പിയുവും ഇ.എം.എം.സി (മെമ്മറി) ചിപ്പും തമ്മിലുള്ള കമ്മ്യൂണിക്കേഷൻ നഷ്ടപ്പെട്ടു.',
        benchTipEn: 'Plug USB cable to PC. If device enters Qualcomm 9008 EDL or MTK BROM port automatically without pressing volume keys, eMMC/UFS is dead or unpowered.',
        benchTipMl: 'കമ്പ്യൂട്ടറിൽ കുത്തുമ്പോൾ ഓട്ടോമാറ്റിക് ആയി 9008 EDL പോർട്ട് കാണിക്കുകയാണെങ്കിൽ eMMC/UFS മെമ്മറി ചിപ്പ് തകരാറിലാണ്.',
      },
      {
        nameEn: 'Normal Boot Current Waveform',
        nameMl: 'സാധാരണ ബൂട്ടിംഗ് ആംപിയർ തരംഗം',
        rangeOrValue: '0.150A → 0.600A → 1.200A+',
        readingStatus: 'normal',
        techniqueEn: 'Current jumps rhythmically: 150mA (kernel init) → 400mA (display on) → 800mA (OS boot) → settles to 0.020A in sleep mode.',
        techniqueMl: 'കറന്റ് വേവ് പോലെ കയറിയിറങ്ങുന്നു: 150mA → 400mA (ലോഗോ വരുന്നു) → 800mA-1.2A (സിസ്റ്റം ലോഡ്) → ഡിസ്‌പ്ലേ ഓഫ് ആകുമ്പോൾ 0.020A-ലേക്ക് താഴുന്നു.',
        benchTipEn: 'If phone stays at 0.500A-0.700A indefinitely and screen is blank, check display backlight and MIPI rails.',
        benchTipMl: '0.500A-ൽ കറന്റ് കയറി ഇറങ്ങാതെ ഡിസ്‌പ്ലേ വരുന്നില്ലെങ്കിൽ ലൈറ്റ്/ഗ്രാഫിക്സ് സെക്ഷൻ പരിശോധിക്കുക.',
      },
    ],
    warningEn: 'Short-Killer Warning: NEVER inject 4V into secondary 1.8V or CPU 0.8V rails! Inject only the rated rail voltage or max 1.0V to protect the processor silicon.',
    warningMl: 'ഷോർട്ട് കില്ലർ മുന്നറിയിപ്പ്: സി.പിയു ലൈനുകളിലോ 1.8V ലൈനുകളിലോ 4V കുത്തിവെയ്ക്കരുത്! പ്രോസസ്സർ അടിച്ചുപോകാതിരിക്കാൻ പരമാവധി 1.0V മാത്രം നൽകുക.',
  },
  {
    id: 'tool_usb_meter',
    toolType: 'usb_meter',
    titleEn: 'USB Power Meter & Charger Doctor',
    titleMl: 'യു.എസ്.ബി പവർ മീറ്റർ & ചാർജർ ഡോക്ടർ',
    tagEn: 'Fast Charge & Protocol Analyzer',
    tagMl: 'ചാർജ്ജിംഗ് ആംപിയർ പരിശോധന',
    summaryEn: 'Inline USB tester measuring VBUS voltage, current draw, CC pin handshakes, and fast charging protocols (QC, PD, VOOC, AFC) without opening the phone.',
    summaryMl: 'ഫോൺ അഴിക്കാതെ തന്നെ ടൈപ്പ്-സി / യു.എസ്.ബി വഴി ഫോൺ എത്ര വോൾട്ടും ആംപിയറും എടുക്കുന്നുവെന്ന് നിമിഷങ്ങൾക്കകം അറിയാനുള്ള ഉപകരണം.',
    keySpecs: [
      { labelEn: 'Voltage Range', labelMl: 'വോൾട്ടേജ് പരിധി', valueEn: '4V to 24V (Supports 5V, 9V, 12V, 20V)', valueMl: '4V മുതൽ 24V വരെ' },
      { labelEn: 'Current Range', labelMl: 'ആംപിയർ പരിധി', valueEn: '0.001A to 5.000A', valueMl: '0.001A മുതൽ 5.000A വരെ' },
      { labelEn: 'Protocols', labelMl: 'പ്രോട്ടോക്കോളുകൾ', valueEn: 'PD 3.0, QC 3.0/4.0+, SuperVOOC, Warp, AFC', valueMl: 'PD, QC, സൂപ്പർ വൂക്, AFC' },
    ],
    modesOrSteps: [
      {
        nameEn: '0.000A (Completely Dead USB Draw)',
        nameMl: '0.000A - യാതൊരു കറന്റും വലിക്കുന്നില്ല',
        rangeOrValue: '5.0V @ 0.000A',
        readingStatus: 'alert',
        techniqueEn: 'Blown OVP IC, broken Type-C center tongue, burned VBUS pin, or bad charging cable.',
        techniqueMl: 'ടൈപ്പ്-സി പോർട്ട് പൊട്ടി, VBUS ട്രാക്ക് കട്ടായി, അല്ലെങ്കിൽ സബ്-ബോർഡിലെ OVP ഐ.സി കത്തിപ്പോയി.',
        benchTipEn: 'Inspect charging port pins under microscope for bent VBUS/GND contacts or charred debris before replacing sub-board.',
        benchTipMl: 'സബ്-ബോർഡ് മാറ്റുന്നതിന് മുമ്പ് മൈക്രോസ്കോപ്പിൽ ടൈപ്പ്-സി പോർട്ടിലെ പിന്നുകൾ വളഞ്ഞിട്ടുണ്ടോയെന്ന് നോക്കുക.',
      },
      {
        nameEn: 'Fake / False Charging (UI shows icon, 0.050A draw)',
        nameMl: 'ഫേക്ക് ചാർജ്ജിംഗ് (സ്ക്രീനിൽ ചാർജ്ജിംഗ് ചിഹ്നം കാണാം, പക്ഷേ ആംപിയർ ഇല്ല)',
        rangeOrValue: '5.0V @ 0.020A - 0.080A',
        readingStatus: 'leakage',
        techniqueEn: 'Phone shows charging animation, but battery percentage drains or does not rise.',
        techniqueMl: 'ഫോണിൽ ചാർജ്ജ് ആകുന്നത് കാണാം, എന്നാൽ ചാർജ്ജ് കൂടില്ല അല്ലെങ്കിൽ ബാറ്ററി പെട്ടെന്ന് ഇറങ്ങും.',
        benchTipEn: 'Defective Charging IC (PMI632, BQ25890, SM5713), damaged switching choke coil, or broken battery ID/thermal pin.',
        benchTipMl: 'ചാർജ്ജിംഗ് ഐ.സി തകരാർ, ചാർജ്ജിംഗ് കോയിൽ ഇളകി, അല്ലെങ്കിൽ ബാറ്ററി ഐഡി ലൈൻ കണക്ഷൻ വിട്ടു.',
      },
      {
        nameEn: 'Standard 5V USB Charging (Slow)',
        nameMl: 'സാധാരണ 5V ചാർജ്ജിംഗ് (സ്ലോ ചാർജ്ജ്)',
        rangeOrValue: '5.0V @ 0.450A - 1.200A',
        readingStatus: 'normal',
        techniqueEn: 'Normal low-speed charging. If stuck at 0.450A, D+ and D- lines are disconnected from processor/PMIC.',
        techniqueMl: 'സാധാരണ ചാർജ്ജിംഗ്. 0.45A-ൽ മാത്രം നിൽക്കുകയാണെങ്കിൽ യു.എസ്.ബി ഡാറ്റ ലൈനുകൾ (D+/D-) ഡിസ്കണക്റ്റാണ്.',
        benchTipEn: 'Clean charging port; verify D+ and D- have 0.600V-0.700V GR reading in diode mode.',
        benchTipMl: 'ഡയോഡ് മോഡിൽ D+, D- പിന്നുകളിൽ 0.600V-0.700V GR റീഡിംഗ് ഉണ്ടോയെന്ന് നോക്കുക.',
      },
      {
        nameEn: 'Fast Charging Handshake (9V / 12V Turbo / PD)',
        nameMl: 'ഫാസ്റ്റ് ചാർജ്ജിംഗ് ഹാൻഡ്‌ഷേക്ക് (9V / 12V ടർബോ)',
        rangeOrValue: '9.0V - 12.0V @ 1.5A - 3.0A+',
        readingStatus: 'normal',
        techniqueEn: 'Meter jumps from 5V to 9V or 12V after 2-3 seconds as fast charge negotiation succeeds over CC1/CC2 lines.',
        techniqueMl: 'പ്ലഗ് ചെയ്ത് 2 സെക്കൻഡിനകം മീറ്റർ 5V-ൽ നിന്ന് 9V അല്ലെങ്കിൽ 12V-ലേക്ക് മാറുന്നു. ചാർജ്ജിംഗ് സിസ്റ്റം പൂർണ്ണ ആരോഗ്യവത്താണ്.',
        benchTipEn: 'Confirms Sub-board, Main FPC flex, Charging IC, and CPU fast charge control logic are 100% operational.',
        benchTipMl: 'ഇത് കാണിക്കുന്നത് സബ്-ബോർഡും മെയിൻ ഫ്ലെക്സും ചാർജ്ജിംഗ് ഐ.സിയും 100% പെർഫെക്റ്റാണെന്നാണ്.',
      },
    ],
    warningEn: 'Always use quality 100W PD certified cables; low-quality thin gauge cables drop voltage across wire resistance, causing false 5V fallback.',
    warningMl: 'നല്ല ക്വാളിറ്റിയുള്ള 100W PD കേബിളുകൾ മാത്രം ഉപയോഗിക്കുക; ലോക്കൽ കേബിളുകൾ വോൾട്ടേജ് കുറയ്ക്കും.',
  },
  {
    id: 'tool_smd_station',
    toolType: 'smd_station',
    titleEn: 'SMD Hot Air Station & Micro-Soldering Iron',
    titleMl: 'SMD ഹോട്ട് എയർ സ്റ്റേഷൻ & സോൾഡറിംഗ് അയൺ',
    tagEn: 'BGA & Thermal Management',
    tagMl: 'താപനില ക്രമീകരണ മാനദണ്ഡങ്ങൾ',
    summaryEn: 'Precision thermal workstation settings for safe shield removal, plastic FPC connector soldering, BGA reballing, and underfill CPU separation without blistered PCB layers.',
    summaryMl: 'മദർബോർഡ് വീർത്തുപോകാതെയും പ്ലാസ്റ്റിക് കരിഞ്ഞുപോകാതെയും ഷീൽഡുകൾ, BGA ഐ.സികൾ, സി.പിയു എന്നിവ സേഫായി എടുക്കാനുള്ള താപനില ഗൈഡ്.',
    keySpecs: [
      { labelEn: 'Airflow Range', labelMl: 'എയർഫ്ലോ', valueEn: 'Levels 1 to 8 (low airflow for loose SMDs, high for metal cans)', valueMl: 'ലെവൽ 1 മുതൽ 8 വരെ' },
      { labelEn: 'Nozzle Types', labelMl: 'നോസിലുകൾ', valueEn: 'Bent 45° 4mm for underfill; straight 6mm/8mm for ICs; 10mm for shields', valueMl: '45° 4mm ബെന്റ് നോസിൽ, 6mm, 8mm, 10mm' },
      { labelEn: 'Flux Type', labelMl: 'ഫ്ലക്സ്', valueEn: 'High-purity RMA-218 or NC-559-ASM Halogen-Free tacky flux', valueMl: 'ഉയർന്ന നിലവാരമുള്ള നോ-ക്ലീൻ ഫ്ലക്സ്' },
    ],
    modesOrSteps: [
      {
        nameEn: 'Screen Glue & Battery Adhesive Separation',
        nameMl: 'ഡിസ്‌പ്ലേ ഗ്ലൂ & ബാറ്ററി സെപ്പറേഷൻ',
        rangeOrValue: '80°C - 100°C (Hot Plate / Mat)',
        readingStatus: 'normal',
        techniqueEn: 'Use heating separator plate for 3-5 minutes. Softens OCA and waterproof perimeter foam without polarizing film burn.',
        techniqueMl: 'ഹീറ്റിംഗ് പ്ലേറ്റിൽ 3-5 മിനിറ്റ് വെയ്ക്കുക. ഡിസ്‌പ്ലേക്കും ഒസിഎ ഗ്ലൂവിനും കേടുപാടുകൾ വരാതെ ഇളക്കിയെടുക്കാം.',
        benchTipEn: 'Do not exceed 100°C on LCD screens to prevent backlight reflector sheet warping and white clouding.',
        benchTipMl: 'എൽ.സി.ഡി ഡിസ്പ്ലേകളിൽ 100°C-ൽ കൂടരുത്; ബാക്ക്‌ലൈറ്റ് ഷീറ്റിൽ വെളുത്ത പാടുകൾ വീഴും.',
      },
      {
        nameEn: 'Plastic FPC Connectors & Microphones',
        nameMl: 'പ്ലാസ്റ്റിക് കണക്ടറുകളും മൈക്കുകളും',
        rangeOrValue: '260°C - 290°C (Low Airflow 2-3)',
        readingStatus: 'alert',
        techniqueEn: 'Apply low-melt (138°C) bismuth-tin paste to pads first. Heat primarily from the backside of PCB or direct gentle hot air with heat shield tape.',
        techniqueMl: 'കണക്ടർ പാഡുകളിൽ 138°C ലോ-മെൽറ്റ് പേസ്റ്റ് പുരട്ടുക. ബോർഡിന്റെ അടിവശത്ത് നിന്ന് ചൂടാക്കി സേഫായി മാറ്റുക.',
        benchTipEn: 'Cover microphone sound inlet holes with Kapton tape or metal coin to prevent membrane destruction from hot air and liquid flux.',
        benchTipMl: 'മൈക്കിന്റെ ഹോളിലേക്ക് ചൂടോ ഫ്ലക്സോ കടക്കാതിരിക്കാൻ കാപ്റ്റൺ ടേപ്പ് ഒട്ടിച്ച് സംരക്ഷിക്കുക.',
      },
      {
        nameEn: 'Metal RF Shields & Can Removal',
        nameMl: 'മെറ്റൽ ഷീൽഡുകൾ നീക്കം ചെയ്യൽ',
        rangeOrValue: '350°C - 380°C (High Airflow 5-6)',
        readingStatus: 'normal',
        techniqueEn: 'Preheat board perimeter evenly with circular motions. Add generous flux along shield solder points. Gently lift with angled tweezers once alloy melts.',
        techniqueMl: 'മുഴുവൻ ഷീൽഡിലും ഒരേപോലെ ചൂടാക്കുക. ഫ്ലക്സ് നൽകി ഇളകാൻ തുടങ്ങുമ്പോൾ മാത്രം ട്വീസർ ഉപയോഗിച്ച് പൊക്കുക.',
        benchTipEn: 'Never force-pry a cold shield! You will rip internal PCB ground copper planes and create unrepairable multi-layer shorts.',
        benchTipMl: 'ഷീൽഡ് തനിയെ ഉരുകുന്നതിന് മുമ്പ് ബലം പ്രയോഗിച്ച് വലിക്കരുത്! ബോർഡിലെ ട്രാക്കുകൾ പൊട്ടിപ്പോകും.',
      },
      {
        nameEn: 'Standard BGA ICs (PMIC, Audio, Wi-Fi)',
        nameMl: 'സാധാരണ BGA ഐ.സികൾ (പവർ, ഓഡിയോ, വൈഫൈ)',
        rangeOrValue: '330°C - 350°C (Airflow 3-4)',
        readingStatus: 'normal',
        techniqueEn: 'Apply tacky flux. Move nozzle steadily around IC perimeter for 25-35 seconds. Give gentle side nudge; if IC springs back like jelly, lift straight up.',
        techniqueMl: 'ഫ്ലക്സ് പുരട്ടി ഐ.സിക്ക് ചുറ്റും കറക്കി ചൂടാക്കുക. ട്വീസർ കൊണ്ട് പതിയെ തട്ടി നോക്കുമ്പോൾ തിരികെ തുള്ളി മാറിയാൽ നേരെ മുകളിലേക്ക് ഉയർത്തുക.',
        benchTipEn: 'Always wait 30 seconds for board to cool below 150°C before applying IPA / alcohol cleaner to prevent PCB thermal shock shock-fracturing.',
        benchTipMl: 'ഐ.സി എടുത്തയുടൻ തിന്നറോ ആൽക്കഹോളോ ഒഴിക്കരുത്; ബോർഡ് തണുത്ത ശേഷം മാത്രം ക്ലീൻ ചെയ്യുക.',
      },
      {
        nameEn: 'Underfilled CPU & Flash (Black Glue)',
        nameMl: 'ബ്ലാക്ക് ഗ്ലൂ സി.പിയു & മെമ്മറി ചിപ്പ്',
        rangeOrValue: 'Glue Cut: 230°C | IC Lift: 350°C',
        readingStatus: 'alert',
        techniqueEn: '1. Scrape glue perimeter at 220°C-240°C using precision 007 glue hook knife. 2. Lift CPU at 345°C-360°C using ultra-thin 0.05mm pry blade.',
        techniqueMl: '1. 230°C താപനിലയിൽ ഗ്ലൂ നൈഫ് വെച്ച് ചുറ്റുമുള്ള കറുത്ത ഗ്ലൂ ചുരണ്ടി മാറ്റുക. 2. 350°C-ൽ തിൻ ബ്ലേഡ് കയറ്റി പതുക്കെ ചിപ്പ് ഉയർത്തുക.',
        benchTipEn: 'Clean board pad grid immediately with soldering iron knife tip + copper wick at 340°C while board is still warm.',
        benchTipMl: 'ഐ.സി മാറ്റിയ ഉടൻ ബോർഡ് ചെറുതായി ചൂടുള്ളപ്പോൾ തന്നെ നൈഫ് ടിപ്പും കോപ്പർ വിക്കും വെച്ച് പാഡുകൾ നിരപ്പാക്കുക.',
      },
    ],
    warningEn: 'Do not use cheap leaded solder wire (183°C) mixed unevenly with lead-free factory solder (217°C); wick away factory solder completely before applying fresh alloy.',
    warningMl: 'ഫാക്ടറി ലെഡ്-ഫ്രീ സോൾഡർ വിക്ക് ഉപയോഗിച്ച് പൂർണ്ണമായും മാറ്റിയ ശേഷം മാത്രം പുതിയ ലെഡ് അലോയ് ഉപയോഗിക്കുക.',
  },
  {
    id: 'tool_oscilloscope',
    toolType: 'oscilloscope',
    titleEn: 'Digital Oscilloscope & Logic Analyzer',
    titleMl: 'ഡിജിറ്റൽ ഓസിലോസ്കോപ്പ് & ലോജിക് അനലൈസർ',
    tagEn: 'High-Speed Signal & Bus Verification',
    tagMl: 'സിഗ്നൽ & ക്ലോക്ക് തരംഗങ്ങൾ',
    summaryEn: 'Reveals dynamic digital clock pulses, I2C / SPI transactions, and MIPI differential waveforms that multimeters cannot detect.',
    summaryMl: 'മൾട്ടിമീറ്ററിൽ കാണാൻ കഴിയാത്ത ക്ലോക്ക് പൾസുകൾ, I2C/SPI ഡാറ്റാ കൈമാറ്റ തരംഗങ്ങൾ എന്നിവ പരിശോധിക്കാനുള്ള അത്യാധുനിക ഉപകരണം.',
    keySpecs: [
      { labelEn: 'Bandwidth', labelMl: 'ബാൻഡ്‌വിഡ്ത്ത്', valueEn: '100MHz to 200MHz minimum for mobile repair', valueMl: 'കുറഞ്ഞത് 100MHz - 200MHz' },
      { labelEn: 'Probe Setting', labelMl: 'പ്രോബ് സെറ്റിംഗ്', valueEn: '10X attenuation to prevent circuit capacitive loading', valueMl: '10X അറ്റൻവേഷൻ' },
      { labelEn: 'Key Buses', labelMl: 'പ്രധാന ബസുകൾ', valueEn: '32.768kHz Sleep Clock, 19.2/38.4MHz SysClk, I2C (400kHz)', valueMl: 'സ്ലീപ്പ് ക്ലോക്ക്, സിസ്റ്റം ക്ലോക്ക്, I2C ബസ്' },
    ],
    modesOrSteps: [
      {
        nameEn: '32.768 kHz Real-Time Sleep Clock (RTC)',
        nameMl: '32.768 kHz സ്ലീപ്പ് ക്ലോക്ക് (RTC)',
        rangeOrValue: '32.768 kHz Sine / Square',
        readingStatus: 'normal',
        techniqueEn: 'Probe the two terminals of the small silver cylinder crystal next to the PMIC. Must show pure continuous 32.768 kHz waveform.',
        techniqueMl: 'പവർ ഐ.സിക്ക് അടുത്തുള്ള സിൽവർ ക്രിസ്റ്റലിൽ നോക്കുക. ക്ലോക്ക് പൾസ് ഇല്ലെങ്കിൽ ഫോൺ ഡെഡ് ആകുകയോ സ്ലീപ്പിൽ പോകുകയോ ചെയ്യും.',
        benchTipEn: 'If missing or amplitude is below 0.3V peak-to-peak, PMIC cannot start baseband timing or standby counter.',
        benchTipMl: 'ക്ലോക്ക് തരംഗം ഇല്ലെങ്കിൽ ക്രിസ്റ്റൽ മാറ്റി നൽകുക.',
      },
      {
        nameEn: 'I2C Bus Communication (SDA & SCL)',
        nameMl: 'I2C ബസ് കമ്മ്യൂണിക്കേഷൻ (SDA & SCL)',
        rangeOrValue: '100kHz - 400kHz Square Wave',
        readingStatus: 'normal',
        techniqueEn: 'Trigger on falling edge. Both SCL (Clock) and SDA (Data) must toggle between 0.0V and 1.8V with clean square edges.',
        techniqueMl: 'ടച്ച്, ക്യാമറ, ചാർജ്ജിംഗ് ഐ.സികളിലെ ഡാറ്റാ കൈമാറ്റം. 1.8V-ൽ സ്ക്വയർ പൾസുകൾ വരുന്നുണ്ടോ എന്ന് ഉറപ്പാക്കുക.',
        benchTipEn: 'If SDA is held permanently low (0.0V), one connected slave chip is broken and holding the entire bus hostage.',
        benchTipMl: 'SDA ലൈൻ എപ്പോഴും 0V ആയി ലോക്ക് ആയി കിടക്കുകയാണെങ്കിൽ ആ ലൈനിലുള്ള ഏതെങ്കിലും ഒരു ഐ.സി കേടാണ്.',
      },
      {
        nameEn: 'MIPI DSI / CSI High-Speed Lanes',
        nameMl: 'MIPI ഹൈ-സ്പീഡ് ലൈനുകൾ (ഡിസ്‌പ്ലേ & ക്യാമറ)',
        rangeOrValue: 'High-speed differential burst',
        readingStatus: 'info',
        techniqueEn: 'Differential pairs (CLK_P/CLK_N and D0_P/D0_N). Shows high-frequency burst packets when screen or camera powers up.',
        techniqueMl: 'ഡിസ്‌പ്ലേ ഓൺ ആകുമ്പോൾ സി.പിയുവിൽ നിന്ന് ഹൈ-സ്പീഡ് ഡാറ്റാ പാക്കറ്റുകൾ വരുന്നത് സ്ഥിരീകരിക്കുക.',
        benchTipEn: 'If diode mode matches on all lanes but screen is blank, oscilloscope proves whether CPU is transmitting video packets.',
        benchTipMl: 'ഡയോഡ് മോഡ് ശരിയായിട്ടും ഡിസ്‌പ്ലേ വരുന്നില്ലെങ്കിൽ സി.പിയു ഡാറ്റ അയക്കുന്നുണ്ടോ എന്ന് ഓസിലോസ്കോപ്പ് വഴി അറിയാം.',
      },
    ],
  },
  {
    id: 'tool_thermal_rosin',
    toolType: 'thermal_rosin',
    titleEn: 'Thermal Camera & Rosin Smoke Short-Finding',
    titleMl: 'തെർമൽ ക്യാമറ & റോസിൻ പുക ഷോർട്ട് ഫൈൻഡിംഗ്',
    tagEn: 'Micro-Short Localization',
    tagMl: 'ഷോർട്ട് ആയ കമ്പോണന്റ് കൃത്യമായി കണ്ടെത്തൽ',
    summaryEn: 'Proven techniques for pinpointing microscopic MLCC capacitors, TVS diodes, and IC silicon dies that short power lines without guessing.',
    summaryMl: 'ഏത് കപ്പാസിറ്ററോ ഐ.സിയോ ആണ് ഷോർട്ട് ആയതെന്ന് ഒരു അനുമാനവുമില്ലാതെ നിമിഷങ്ങൾക്കകം കൃത്യമായി കണ്ടെത്താനുള്ള രീതികൾ.',
    keySpecs: [
      { labelEn: 'Thermal Camera', labelMl: 'തെർമൽ ക്യാമറ', valueEn: 'InfiRay / FLIR / QianLi SuperCam (macro lens for 0201 caps)', valueMl: 'ഇൻഫിറേ / ക്വിയാൻലി സൂപ്പർകാം' },
      { labelEn: 'Rosin Atomizer', labelMl: 'റോസിൻ അറ്റോമൈസർ', valueEn: 'USB rechargeable ceramic rosin heating pen', valueMl: 'റീചാർജ് ചെയ്യാവുന്ന റോസിൻ പെൻ' },
      { labelEn: 'Voltage Rule', labelMl: 'വോൾട്ടേജ് നിയമം', valueEn: 'Inject ~1.2V on battery line; DO NOT exceed 1.0V on secondary logic rails', valueMl: 'ബാറ്ററി ലൈനിൽ 1.2V; സിപിയു ലൈനിൽ 1.0V-ൽ കൂടരുത്' },
    ],
    modesOrSteps: [
      {
        nameEn: 'Step 1: Coat Board Area with Rosin Fog',
        nameMl: 'ഘട്ടം 1: റോസിൻ പുക പടർത്തുക',
        rangeOrValue: 'White frost coating',
        readingStatus: 'info',
        techniqueEn: 'Heat natural rosin crystal inside the atomizer pen. Direct white dense smoke vapor evenly over suspected circuit area until a uniform white frosty layer forms.',
        techniqueMl: 'റോസിൻ പുക പെൻ ഉപയോഗിച്ച് സംശയമുള്ള സർക്യൂട്ടിൽ നേർത്ത വെളുത്ത പാട പോലെ പുക പടർത്തുക.',
        benchTipEn: 'Hold nozzle 1-2cm above PCB to ensure velvety smooth coverage without dripping hot rosin oil.',
        benchTipMl: 'റോസിൻ തുള്ളികൾ വീഴാതിരിക്കാൻ ബോർഡിൽ നിന്ന് 1-2 സെന്റിമീറ്റർ ഉയർത്തിപ്പിടിച്ച് പുകയിടുക.',
      },
      {
        nameEn: 'Step 2: Voltage Injection & First Heat Spot Detection',
        nameMl: 'ഘട്ടം 2: വോൾട്ടേജ് നൽകലും ആദ്യ സ്പോട്ട് കണ്ടെത്തലും',
        rangeOrValue: '1.2V - 1.8V @ 2.0A limit',
        readingStatus: 'short',
        techniqueEn: 'Connect DC Power Supply: Black clip to chassis Ground (GND). Red probe touch the shorted rail test point or positive capacitor pad.',
        techniqueMl: 'ഡിസി പവർ സപ്ലൈയിലെ ബ്ലാക്ക് വയർ ഗ്രൗണ്ടിലും, റെഡ് പ്രോബ് ഷോർട്ട് ആയ ലൈനിലും ടച്ച് ചെയ്യുക.',
        benchTipEn: 'Observe carefully! The exact shorted ceramic capacitor will instantly turn clear amber as the white frost melts in 0.2 seconds. Surrounding components stay frosted white.',
        benchTipMl: 'ശ്രദ്ധിച്ച് നോക്കുക! ഷോർട്ട് ആയ കപ്പാസിറ്റർ 0.2 സെക്കൻഡിനകം വെളുത്ത പുക ഉരുകി സുതാര്യമാകും. ബാക്കിയുള്ളവ വെളുത്തുതന്നെ നിൽക്കും.',
      },
      {
        nameEn: 'Thermal Camera Hotspot Comparison',
        nameMl: 'തെർമൽ ക്യാമറ പരിശോധന',
        rangeOrValue: 'Temperature differential (°C)',
        readingStatus: 'normal',
        techniqueEn: 'Thermal camera displays real-time color gradient (purple cold → bright white/yellow hotspot) pinpointing micro-leakage down to 10mA.',
        techniqueMl: 'ചെറിയ ലീക്കേജ് പോലും തെർമൽ ക്യാമറയിൽ മഞ്ഞ/വെളുപ്പ് നിറത്തിൽ തിളങ്ങി കാണിക്കും.',
        benchTipEn: 'If entire PMIC lights up, verify whether the PMIC itself is faulty or if a shorted capacitor on its output rail is conducting heat into the chip.',
        benchTipMl: 'പവർ ഐ.സി ചൂടാവുകയാണെങ്കിൽ ഐ.സി മാറ്റുന്നതിന് മുമ്പ് അതിലേക്ക് വരുന്ന കപ്പാസിറ്ററുകൾ ഷോർട്ടാണോ എന്ന് ഉറപ്പാക്കുക.',
      },
    ],
    warningEn: 'Never touch red probe to GND while power supply is active; confirm probe point in schematic before pulsing voltage.',
    warningMl: 'വോൾട്ടേജ് നൽകുന്നതിന് മുമ്പ് പ്രോബ് ഗ്രൗണ്ടിലല്ല, ഷോർട്ട് ആയ ലൈനിൽ തന്നെയാണെന്ന് ഉറപ്പാക്കുക.',
  },
];
