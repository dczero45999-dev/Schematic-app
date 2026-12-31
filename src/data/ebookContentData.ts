export interface EBookSection {
  headingEn: string;
  headingMl: string;
  contentEn: string;
  contentMl: string;
  benchTipEn?: string;
  benchTipMl?: string;
}

export interface EBookChapter {
  id: number;
  slug: string;
  titleEn: string;
  titleMl: string;
  readTimeMinutes: number;
  sections: EBookSection[];
}

export const EBOOK_CHAPTERS: EBookChapter[] = [
  // CHAPTER 1
  {
    id: 1,
    slug: 'tools-and-safety',
    titleEn: 'Chapter 1: Workbench Tools, ESD & Bench Safety',
    titleMl: 'അധ്യായം 1: ബെഞ്ച് ടൂളുകൾ, ഇ.എസ്.ഡി & വർക്ക്സ്റ്റേഷൻ സുരക്ഷ',
    readTimeMinutes: 8,
    sections: [
      {
        headingEn: '1. The Golden Rule: Disconnect Battery First',
        headingMl: '1. പ്രധാന നിയമം: ആദ്യം ബാറ്ററി വിച്ഛേദിക്കുക',
        contentEn: 'Before touching any connector, camera, or board track with metal tweezers, ALWAYS disconnect the battery terminal. Probing an active board can accidentally bridge 4.2V VBAT directly into an adjacent 1.8V sensitive CPU IO pin, instantly killing the application processor silicon in 1 millisecond.',
        contentMl: 'ട്വീസറോ മറ്റ് മെറ്റൽ ടൂളുകളോ വെച്ച് ബോർഡിൽ തൊടുന്നതിന് മുമ്പ് എപ്പോഴും ബാറ്ററി കണക്ടർ അഴിച്ചുമാറ്റുക. ബാറ്ററി കണക്റ്റ് ചെയ്തിരിക്കുമ്പോൾ പ്രോബ് ചെയ്താൽ 4.2V ബാറ്ററി ലൈൻ തൊട്ടടുത്തുള്ള 1.8V സി.പിയു ലൈനിലേക്ക് തട്ടി പ്രോസസ്സർ അടിച്ചുപോകാം.',
        benchTipEn: 'Use anti-static nylon or plastic spudgers—never metal tweezers—to pry up battery FPCs.',
        benchTipMl: 'ബാറ്ററി FPC ഇളക്കാൻ പ്ലാസ്റ്റിക് സ്പഡ്ജർ മാത്രം ഉപയോഗിക്കുക; മെറ്റൽ ട്വീസർ ഉപയോഗിക്കരുത്.',
      },
      {
        headingEn: '2. ESD Protection & Grounded Matting',
        headingMl: '2. ഇ.എസ്.ഡി (ESD) സംരക്ഷണവും ഗ്രൗണ്ടിംഗും',
        contentEn: 'Electrostatic Discharge (ESD) from human clothing or hair can carry up to 15,000 Volts. While imperceptible to human touch, this charge punches micro-holes through the gate oxide of modem and CPU chips. Always use a grounded conductive silicone bench mat and wear an ESD wrist strap.',
        contentMl: 'നമ്മുടെ ശരീരത്തിലെ ചെറിയൊരു സ്റ്റാറ്റിക് വൈദ്യുതിക്ക് പോലും ചിപ്പുകളിലെ സൂക്ഷ്മ ട്രാക്കുകൾ നശിപ്പിക്കാൻ കഴിയും. ബെഞ്ചിൽ എപ്പോഴും ഗ്രൗണ്ട് ചെയ്ത ആന്റി-സ്റ്റാറ്റിക് മാറ്റ് ഉപയോഗിക്കുക.',
        benchTipEn: 'Connect your silicone mat ground wire directly to an earthing terminal, never to neutral AC wiring.',
        benchTipMl: 'മാറ്റിലെ ഗ്രൗണ്ട് വയർ വീടിന്റെയോ ഷോപ്പിന്റെയോ ശരിയായ എർത്തിംഗിലേക്ക് ഉറപ്പായും കണക്റ്റ് ചെയ്യുക.',
      },
      {
        headingEn: '3. Swollen Battery Hazards & Fume Safety',
        headingMl: '3. വീർത്ത ബാറ്ററികളും പുക ശ്വസിക്കാതിരിക്കലും',
        contentEn: 'Puncturing a swollen lithium-ion pouch generates instant thermal runaway reaching 600°C with toxic hydrofluoric gas fumes. Never use sharp metal picks near battery pouches; soften adhesive with 99.9% isopropyl alcohol (IPA) or gentle 70°C heat mat warming.',
        contentMl: 'വീർത്ത ബാറ്ററികളിൽ സൂചിയോ ബ്ലേഡോ കൊണ്ട് കുത്തരുത്; ഇത് ബാറ്ററിക്ക് തീപിടിക്കാനും കത്താനും കാരണമാകും. ഐസോപ്രൊപ്പൈൽ ആൽക്കഹോൾ (IPA) ഒഴിച്ച് ഗ്ലൂ അയച്ച ശേഷം മാത്രം ബാറ്ററി ഇളക്കുക.',
      },
    ],
  },

  // CHAPTER 2
  {
    id: 2,
    slug: 'basic-electronics',
    titleEn: 'Chapter 2: Mobile Board Electronics & Components',
    titleMl: 'അധ്യായം 2: മദർബോർഡ് ഇലക്ട്രോണിക്സും കമ്പോണന്റുകളും',
    readTimeMinutes: 10,
    sections: [
      {
        headingEn: '1. Multilayer Ceramic Capacitors (MLCC) & Shorts',
        headingMl: '1. സെറാമിക് കപ്പാസിറ്ററുകളും (MLCC) ഡെഡ് ഷോർട്ടും',
        contentEn: 'Over 85% of "dead phone" repairs are caused by a single shorted decoupling capacitor on the VDD_MAIN or VPH_PWR power plane. Capacitors block direct current (DC) and filter out AC ripple to ground. When the microscopic dielectric ceramic cracks from drops or water, the capacitor shorts to ground.',
        contentMl: 'ഫോണുകൾ പെട്ടെന്ന് ഡെഡ് ആകാനുള്ള 85% കാരണവും പവർ ലൈനിലുള്ള ഏതെങ്കിലും ഒരു കപ്പാസിറ്റർ ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ആകുന്നതാണ്. റോസിൻ പുക വെച്ച് ഈ കപ്പാസിറ്റർ കണ്ടെത്തി മാറ്റിയാൽ ഫോൺ റെഡിയാകും.',
        benchTipEn: 'MLCC capacitors are non-polarized and beige/brown. Never replace an 0402/0603 filter cap with a wire jumper! Remove it or replace with an identical capacitance value.',
        benchTipMl: 'കപ്പാസിറ്റർ മാറ്റിയ ശേഷം ആ സ്ഥലത്ത് ജമ്പർ ഇടരുത്; പുതിയ കപ്പാസിറ്റർ വെക്കുകയോ ഒഴിവാക്കുകയോ ചെയ്യുക.',
      },
      {
        headingEn: '2. Ferrite Inductors (Coils) & Chokes',
        headingMl: '2. ഫെറൈറ്റ് കോയിലുകളും (Inductors) ചോക്കുകളും',
        contentEn: 'Inductors pass DC current and resist rapid changes in AC frequency. They are used in series to filter noise and partner with PMIC switching FETs to store magnetic energy in Buck/Boost power supplies. A damaged coil breaks circuit continuity, causing Open Line (OL).',
        contentMl: 'കോയിലുകൾ സീരീസിലാണ് ഘടിപ്പിക്കുന്നത്. അതിനാൽ ഒരു കോയിൽ പൊട്ടിയാൽ ആ ലൈൻ കട്ടാകും (OL വരും).',
        benchTipEn: 'Test coils with Buzzer / Continuity mode. A good coil must read near 0.0Ω and beep. If OL, the coil winding is open.',
        benchTipMl: 'കണ്ടിന്യൂയിറ്റി മോഡിൽ കോയിൽ അളക്കുമ്പോൾ ബസ്സർ അടിക്കണം. ബസ്സർ അടിച്ചില്ലെങ്കിൽ കോയിൽ മാറ്റുക.',
      },
    ],
  },

  // CHAPTER 3
  {
    id: 3,
    slug: 'reading-schematics-bitmaps',
    titleEn: 'Chapter 3: Mastering Schematics & Boardview Bitmaps',
    titleMl: 'അധ്യായം 3: സ്കീമാറ്റിക്സും ബിറ്റ്‌മാപ്പുകളും വായിക്കൽ',
    readTimeMinutes: 12,
    sections: [
      {
        headingEn: '1. How to Trace a Net Name Across Pages',
        headingMl: '1. സ്കീമാറ്റിക്സിൽ ലൈൻ ട്രാക്ക് ചെയ്യുന്നത് എങ്ങനെ',
        contentEn: 'In modern schematics (Borneo, Pragmafix, XinZhiZao), every copper trace has a unique "Net Name" (e.g. VPH_PWR or VBUS_5V). Clicking the net highlights every connected pad, test point, capacitor, resistor, and IC ball simultaneously across both sides of the PCB.',
        contentMl: 'സ്കീമാറ്റിക്സിലെ ഓരോ ലൈനിനും ഒരു പേരുണ്ടാകും (Net Name). ആ പേരിൽ ക്ലിക്ക് ചെയ്താൽ ആ ലൈൻ ഏതൊക്കെ ഐ.സികളിലേക്കും കപ്പാസിറ്ററുകളിലേക്കും പോകുന്നുവെന്ന് വ്യക്തമായി കാണാം.',
        benchTipEn: 'Search net names with exact prefixes. In Android schematics, "VREG" denotes LDO regulated rail, and "VPH_PWR/VSYS" denotes primary system power.',
        benchTipMl: 'ആൻഡ്രോയിഡ് സ്കീമാറ്റിക്സിൽ "VREG" എന്നാൽ LDO പവറും, "VPH_PWR / VSYS" എന്നാൽ മെയിൻ പവറുമാണ്.',
      },
      {
        headingEn: '2. Understanding Diode Drop (GR) Reference Values',
        headingMl: '2. ഡയോഡ് വാല്യൂ (GR) റഫറൻസ് മനസ്സിലാക്കൽ',
        contentEn: 'Diode mode measures the internal PN junction resistance of connected silicon chips relative to chassis ground (Red probe to GND, Black to line). Values between 0.250V and 0.750V are normal. An OL reading indicates a severed trace, pulled ball, or blown series filter.',
        contentMl: 'റെഡ് പ്രോബ് ഗ്രൗണ്ടിലും ബ്ലാക്ക് പ്രോബ് പിന്നിലും വെച്ച് അളക്കുന്നതാണ് ഡയോഡ് മോഡ് (GR). 0.250V മുതൽ 0.750V വരെ നോർമൽ വാല്യൂ ആണ്.',
      },
    ],
  },

  // CHAPTER 4
  {
    id: 4,
    slug: 'power-charging-circuits',
    titleEn: 'Chapter 4: Power Distribution & Charging Architecture',
    titleMl: 'അധ്യായം 4: പവർ ഡിസ്ട്രിബ്യൂഷനും ചാർജ്ജിംഗ് സർക്യൂട്ടും',
    readTimeMinutes: 14,
    sections: [
      {
        headingEn: '1. The VBUS to VPH_PWR Stage',
        headingMl: '1. VBUS-ൽ നിന്ന് VPH_PWR-ലേക്ക് എത്തുന്ന ഘട്ടം',
        contentEn: 'Charger voltage (VBUS 5V/9V) enters via Type-C, passes through Sub-flex and OVP protection IC, and feeds the primary Switching Charger IC (e.g. PMI632, BQ25890). The Charger IC converts VBUS to VPH_PWR (3.8V-4.2V) to feed the main PMIC while simultaneously trickle-charging the battery.',
        contentMl: 'ചാർജർ വോൾട്ട് (5V) ടൈപ്പ്-സി വഴി കയറി OVP ഐ.സി കടന്ന് ചാർജ്ജിംഗ് ഐ.സിയിലേക്ക് എത്തുന്നു. അവിടെ നിന്ന് ഫോണിന്റെ മെയിൻ ലൈനായ VPH_PWR (3.8V-4.2V) നിർമ്മിച്ച് മെയിൻ പവർ ഐ.സിയിലേക്ക് നൽകുന്നു.',
      },
      {
        headingEn: '2. CC1 / CC2 Fast Charging Handshake',
        headingMl: '2. ടൈപ്പ്-സി CC ലൈനുകളും ഫാസ്റ്റ് ചാർജ്ജിംഗും',
        contentEn: 'Type-C uses Configuration Channel (CC1 / CC2) pins to detect plug orientation and negotiate Power Delivery (PD) protocols. If CC pins are bent, full of pocket lint, or have severed 5.1kΩ pull-down resistors, the charger will only deliver 5V 0.5A or refuse to charge completely.',
        contentMl: 'ടൈപ്പ്-സിയിലെ CC1, CC2 ലൈനുകളാണ് ഫാസ്റ്റ് ചാർജ്ജർ തിരിച്ചറിയുന്നത്. ഇതിൽ പൊടിയോ അഴുക്കോ ഉണ്ടെങ്കിൽ ഫോൺ ഫാസ്റ്റ് ചാർജ്ജ് ആവില്ല.',
        benchTipEn: 'Clean Type-C port contacts with curved 007 tweezers and alcohol before replacing sub-boards.',
        benchTipMl: 'സബ്-ബോർഡ് മാറ്റുന്നതിന് മുമ്പ് ടൈപ്പ്-സി പോർട്ടിലെ പൊടി ആൽക്കഹോൾ വെച്ച് നന്നായി ക്ലീൻ ചെയ്യുക.',
      },
    ],
  },

  // CHAPTER 5
  {
    id: 5,
    slug: 'display-touch-backlight',
    titleEn: 'Chapter 5: Display, Touch & Backlight Systems',
    titleMl: 'അധ്യായം 5: ഡിസ്‌പ്ലേ, ടച്ച് & ബാക്ക്‌ലൈറ്റ് സിസ്റ്റങ്ങൾ',
    readTimeMinutes: 11,
    sections: [
      {
        headingEn: '1. LCD Backlight Boost Driver Circuit',
        headingMl: '1. എൽ.സി.ഡി ബാക്ക്‌ലൈറ്റ് ബൂസ്റ്റ് സർക്യൂട്ട്',
        contentEn: 'LCD screens require 16V to 25V DC to illuminate white LED strings. The Backlight Driver IC pulses battery voltage through an energy-storage inductor (boost coil). A Schottky diode catches the high-voltage flyback pulses and smooths them with high-voltage 25V-rated filter capacitors.',
        contentMl: 'എൽ.സി.ഡി ഡിസ്പ്ലേകൾക്ക് വെളിച്ചം വരാൻ 16V മുതൽ 25V വരെ ഉയർന്ന വോൾട്ടേജ് വേണം. ഡ്രൈവർ ഐ.സിയും ബൂസ്റ്റ് കോയിലും ചേർന്നാണ് ഈ ഉയർന്ന വോൾട്ടേജ് ഉണ്ടാക്കുന്നത്.',
        benchTipEn: 'If a replaced backlight diode blows again immediately upon power-on, the boost coil is internally shorted and saturating the circuit.',
        benchTipMl: 'ഡയോഡ് മാറ്റിയ ഉടൻ വീണ്ടും അടിച്ചുപോവുകയാണെങ്കിൽ ബൂസ്റ്റ് കോയിൽ കൂടി മാറ്റണം.',
      },
      {
        headingEn: '2. OLED Display Bias Voltages (+4.6V & -4.4V)',
        headingMl: '2. ഒ.എൽ.ഇ.ഡി (OLED) പോസിറ്റീവ് & നെഗറ്റീവ് ബയാസ് വോൾട്ടുകൾ',
        contentEn: 'OLED and AMOLED screens do not have a backlight. Instead, each individual organic pixel illuminates itself. The display requires dual-polarity bias supplies: AVDD / ELVDD (+4.6V) and ELVSS (-4.4V negative bias). If the negative rail is 0V, the OLED panel stays completely blank.',
        contentMl: 'OLED സ്ക്രീനുകളിൽ ബാക്ക്‌ലൈറ്റ് ഇല്ല; പകരം ഓരോ പിക്സലും തനിയെ കത്തുന്നു. ഇതിന് പോസിറ്റീവ് (+4.6V), നെഗറ്റീവ് (-4.4V) വോൾട്ടുകൾ ആവശ്യമാണ്. നെഗറ്റീവ് വോൾട്ട് ഇല്ലെങ്കിൽ സ്ക്രീൻ ബ്ലാങ്കാകും.',
      },
    ],
  },

  // CHAPTER 6
  {
    id: 6,
    slug: 'network-audio-camera',
    titleEn: 'Chapter 6: RF Network, Audio Codec & Camera Rails',
    titleMl: 'അധ്യായം 6: നെറ്റ്‌വർക്ക്, ഓഡിയോ ഐ.സി & ക്യാമറ സർക്യൂട്ടുകൾ',
    readTimeMinutes: 13,
    sections: [
      {
        headingEn: '1. RF Baseband & Transceiver (WTR / SDR)',
        headingMl: '1. ആർ.എഫ് ബേസ്ബാൻഡും ട്രാൻസീവറും (WTR)',
        contentEn: 'The RF transceiver converts high-frequency antenna signals down to baseband I/Q data for the CPU. If Baseband version is "Unknown" in phone settings, the transceiver lacks its 1.0V / 1.8V supplies or has cold solder balls underneath from drop impacts.',
        contentMl: 'ഫോണിൽ ബേസ്ബാൻഡ് വേർഷൻ കാണിക്കുന്നില്ലെങ്കിൽ WTR ഐ.സിയിലേക്ക് വരുന്ന 1.0V, 1.8V ലൈനുകൾ അളക്കുകയോ ഐ.സി റീബോൾ ചെയ്യുകയോ ചെയ്യുക.',
      },
      {
        headingEn: '2. Smart Audio Amplifiers (I2S & Boost PA)',
        headingMl: '2. സ്മാർട്ട് ഓഡിയോ ആംപ്ലിഫയർ (സ്പീക്കർ സൗണ്ട്)',
        contentEn: 'Bottom loudspeakers use Smart PA chips (e.g. NXP TFA98xx, AW88261) that receive digital I2S sound streams and boost battery voltage up to 8.5V to drive high-volume output. If loud crackling occurs, check the boost coil next to the audio IC.',
        contentMl: 'ലൗഡ് സ്പീക്കർ പ്രവർത്തിക്കുന്നത് സ്മാർട്ട് ഓഡിയോ ഐ.സി വഴിയാണ്. ശബ്ദം വിറയ്ക്കുകയോ പൊട്ടുകയോ ചെയ്താൽ ഓഡിയോ കോയിൽ പരിശോധിക്കുക.',
      },
    ],
  },

  // CHAPTER 7
  {
    id: 7,
    slug: 'micro-soldering-water-damage',
    titleEn: 'Chapter 7: Micro-Soldering, Pad Repair & Water Damage',
    titleMl: 'അധ്യായം 7: മൈക്രോ സോൾഡറിംഗ്, ട്രാക്ക് റിപ്പയർ & വാട്ടർ ഡാമേജ്',
    readTimeMinutes: 15,
    sections: [
      {
        headingEn: '1. Rebuilding Torn Motherboard Pads with 0.02mm Wire',
        headingMl: '1. ബോർഡിൽ പൊട്ടിപ്പോയ പാഡുകൾ 0.02mm ജമ്പർ വയർ കൊണ്ട് പുനർനിർമ്മിക്കൽ',
        contentEn: 'When ripped connectors or pried shields tear off copper pads, scrape the trace leading to the pad with a surgical curved #11 blade until shiny copper shows. Tin with 183°C solder, loop a 0.02mm enameled wire into a round donut pad, and cure with UV green mask under UV lamp for 30 seconds.',
        contentMl: 'കണക്ടർ ഇളക്കുമ്പോൾ പാഡ് പൊട്ടിപ്പോയാൽ സൂക്ഷ്മമായ ബ്ലേഡ് വെച്ച് ട്രാക്ക് ചുരണ്ടി ചെമ്പ് കാണിക്കുക. അവിടെ 0.02mm ജമ്പർ വയർ വെച്ച് റൗണ്ട് പാഡ് ഉണ്ടാക്കി UV മാസ്ക് പുരട്ടി ലൈറ്റ് അടിച്ചുറപ്പിക്കുക.',
        benchTipEn: 'Always use a fiberglass scratch brush to expose clean copper ground planes before running heavy ground jumpers.',
        benchTipMl: 'ഗ്രൗണ്ട് ജമ്പറുകൾ ഇടുന്നതിന് മുമ്പ് ഫൈബർ ബ്രഷ് വെച്ച് ചെമ്പ് പ്രതലം നന്നായി വൃത്തിയാക്കുക.',
      },
      {
        headingEn: '2. The Water Damage Ultrasonic Protocol',
        headingMl: '2. വെള്ളം കയറിയ ഫോണുകളുടെ അൾട്രാസോണിക് ക്ലീനിംഗ് രീതി',
        contentEn: 'Never try to power on a wet phone! Mineral salts in tap/sea water act as conductors that corrode active copper traces via electrolysis. Remove all shields, clean in an Ultrasonic cleaner with pure IPA or specialized PCB solvent for 8 minutes, and bake dry at 75°C for 30 minutes.',
        contentMl: 'വെള്ളം കയറിയ ഫോൺ ഒരിക്കലും ഓൺ ചെയ്യാൻ ശ്രമിക്കരുത്. ഷീൽഡുകൾ അഴിച്ച് അൾട്രാസോണിക് ക്ലീനറിൽ ആൽക്കഹോൾ ഒഴിച്ച് 8 മിനിറ്റ് ക്ലീൻ ചെയ്ത ശേഷം 75°C-ൽ ഉണക്കുക.',
      },
    ],
  },

  // CHAPTER 8
  {
    id: 8,
    slug: 'software-flashing-edl',
    titleEn: 'Chapter 8: Boot Modes, Qualcomm 9008 EDL & Flashing',
    titleMl: 'അധ്യായം 8: ബൂട്ട് മോഡുകൾ, ക്വാൽകോം 9008 EDL & ഫ്ലാഷിംഗ്',
    readTimeMinutes: 10,
    sections: [
      {
        headingEn: '1. Qualcomm Emergency Download (9008 EDL Mode)',
        headingMl: '1. ക്വാൽകോം 9008 എമർജൻസി ഡൗൺലോഡ് (EDL) മോഡ്',
        contentEn: 'When the primary bootloader in UFS/eMMC is corrupted or missing, the Qualcomm SoC falls back to Emergency Download Mode (Qualcomm HS-USB QDLoader 9008). Technicians force this by shorting two dedicated gold test points to Ground while plugging in the USB cable.',
        contentMl: 'മെമ്മറി ചിപ്പിലെ സോഫ്റ്റ്‌വെയർ കട്ടായാൽ ഫോൺ ക്വാൽകോം 9008 പോർട്ടിലേക്ക് പോകും. ബോർഡിലെ രണ്ട് ഗോൾഡ് ടെസ്റ്റ് പോയിന്റുകൾ ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ചെയ്ത് കേബിൾ കുത്തിയാൽ ഈ മോഡിൽ കയറാം.',
        benchTipEn: 'If a phone connects to 9008 port AUTOMATICALLY without shorting test points, the eMMC/UFS flash memory is either completely dead, unpowered, or has corrupted partition headers.',
        benchTipMl: 'ടെസ്റ്റ് പോയിന്റ് ഷോർട്ട് ചെയ്യാതെ തന്നെ ഫോൺ കമ്പ്യൂട്ടറിൽ 9008 കാണിച്ചാൽ മെമ്മറി ചിപ്പ് തകരാറിലാണ്.',
      },
      {
        headingEn: '2. MediaTek MTK BROM Mode & Fastboot',
        headingMl: '2. മീഡിയാടെക് BROM മോഡും ഫാസ്റ്റ്ബൂട്ട് മോഡും',
        contentEn: 'MediaTek chipsets enter BootROM (BROM) mode by holding Volume Up and Down while connecting USB. Modern tools like UnlockTool use the BROM exploit to bypass SLA/DA security, allowing instant factory resets, RPMB reads, and scatter firmware flashing.',
        contentMl: 'മീഡിയാടെക് ഫോണുകൾ വോളിയം അപ്പും ഡൗണും അമർത്തിപ്പിടിച്ച് കേബിൾ കുത്തിയാൽ BROM മോഡിൽ കണക്റ്റാകും. അൺലോക്ക് ടൂൾ വഴി എളുപ്പത്തിൽ ഫ്ലാഷ് ചെയ്യാം.',
      },
    ],
  },
];
