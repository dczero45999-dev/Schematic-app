import { Language, JobStatus, PartQuality, DiodeStatus } from '../types';

export const translations = {
  en: {
    appTitle: 'FixBench',
    appSubtitle: 'Microscope & IC Reference Bench',
    offlineReady: 'Offline Bench Mode Active',
    toggleLang: 'മലയാളം',

    // Nav
    navDiode: 'GR / Diode Ref',
    navUniversalList: 'Universal List',
    navSolutions: 'Hardware Solutions',
    navFaultGuide: 'Fault Guide',
    navEasySolutions: 'Easy Fixes',
    navKeypad: 'Keypad Mobiles',
    navTools: 'Tools & Heat',
    navHealth: 'Health Checkup',
    navLearning: 'Learning Hub',
    navGuide: 'Repair Guide',
    navParts: 'Parts & Prices',
    navDiagnostics: 'Fault Tree',
    navJobs: 'Job Sheets',
    navSettings: 'Settings & Backup',

    // Board Views & Bitmap
    boardViewTab: 'Board View',
    motherboardTab: 'Motherboard (Main PCB)',
    subBoardTab: 'Sub-Board (Charging/Mic)',
    bitmapTab: 'Interactive Bitmap',
    schematicTab: 'Block Schematics',
    pinoutsTab: 'Diode Pinouts',
    uploadCustomBitmap: 'Upload Bitmap / Boardview',
    overlayOpacity: 'Overlay Opacity',

    // Hardware Solutions Hub
    solutionsTitle: 'Hardware Solutions & Jumper Hub',
    solutionsSubtitle: 'Track paths, bypass jumpers, coil/diode test points, and standard bench reference templates.',
    solutionsDisclaimer: 'Standard Bench Reference Template - Always verify exact PCB revision, rail voltages, and diode drop readings before soldering.',
    solutionsSearch: 'Search solutions by fault or model (charging, backlight, touch, audio, network, dead)...',
    allFaults: 'All Fault Types',
    addCustomPhoto: 'Attach Real Photo',
    technicianNotes: 'Technician Notes & Bench Results',
    saveNotes: 'Save Notes',

    // Repair Guide Handbook
    guideTitle: 'Mobile Hardware & Bench Repair Handbook',
    guideSubtitle: 'Practical testing standards, DC current analysis, SMD temperature charts, and micro-soldering protocols.',
    searchGuide: 'Search handbook (multimeter, DC supply, temperatures, components, EDL, jumpers)...',
    allSections: 'All Sections',
    meterSection: 'Multimeter Testing',
    powerSection: 'DC Power Supply',
    tempSection: 'SMD Temperatures',
    compSection: 'Components & Symbols',
    waterSection: 'Water Damage Protocol',
    solderSection: 'Micro-Soldering Tips',
    softwareSection: 'Flashing & Boot Modes',
    safetySection: 'ESD & Bench Safety',

    // Diode Reference
    diodeTitle: 'GR / Diode-Mode Value Logger',
    diodeSubtitle: 'Red probe on Ground (GND), Black probe on Pin. Measure diode drop (V).',
    searchModelOrRail: 'Search device, rail name (e.g. VDD_MAIN, VBUS, I2C)...',
    selectDevice: 'Select Device / Motherboard',
    addDevice: '+ Add Device',
    addConnector: '+ Add Connector / IC',
    addPin: '+ Add Pin',
    pinNumber: 'Pin #',
    railName: 'Line / Rail Name',
    expectedGR: 'Expected GR',
    measuredGR: 'Live Measured',
    status: 'Status',
    notes: 'Notes / Tips',
    actions: 'Actions',
    microscopePhotos: 'Microscope & Pinout Photos',
    addPhoto: 'Attach Photo',
    takePhoto: 'Camera Capture',
    noPhotos: 'No photos attached yet.',
    noDevicesFound: 'No matching devices or rails found.',
    allBrands: 'All Brands',
    brand: 'Brand',
    modelName: 'Model Name',
    boardCode: 'Board / PCB Code',
    saveDevice: 'Save Device',
    cancel: 'Cancel',
    deleteDevice: 'Delete Device',
    confirmDeleteDevice: 'Are you sure you want to delete this device reference?',

    // Diode Statuses
    statusNormal: 'NORMAL (OK)',
    statusShort: 'SHORT TO GND!',
    statusOpen: 'OPEN LINE (OL)',
    statusLeakage: 'LOW / LEAKAGE',
    statusGnd: 'GROUND (0.000)',
    statusNc: 'NOT CONNECTED (NC)',
    statusUntested: 'Pending Probe',

    // Spare Parts & Prices
    partsTitle: 'Spare Parts & Supplier Price Notes',
    partsSubtitle: 'Track real shop rates, display folders, batteries, ICs & customer profit margins (₹).',
    searchParts: 'Search part name, model (e.g. OLED, PM6150, Battery)...',
    addPart: '+ Add Spare Part',
    partName: 'Part Name / Item',
    category: 'Category',
    qualityGrade: 'Quality / Grade',
    supplierShop: 'Supplier / Shop',
    buyPrice: 'Buy Price (₹)',
    custPrice: 'Customer Quote (₹)',
    profitMargin: 'Profit Margin (₹)',
    warranty: 'Warranty / Notes',
    stock: 'Stock Status',
    updatedDate: 'Last Updated',
    editPart: 'Edit Part',
    deletePart: 'Delete',
    confirmDeletePart: 'Delete this spare part record?',
    allCategories: 'All Categories',
    catDisplay: 'Displays & Folders',
    catBattery: 'Batteries',
    catCharging: 'Charging Flex / CCB',
    catIC: 'ICs & Chipsets',
    catCamera: 'Camera Modules',
    catHousing: 'Housing & Glass',
    catSpeaker: 'Speakers & Mic',

    // Qualities
    qualityOG: 'OG Original',
    qualityCopy: 'Copy / AAA',
    qualityIncell: 'Incell LCD',
    qualityPulled: 'Pulled / Dismantled',
    qualityOLED: 'OLED / Hard OLED',
    qualityRefurbished: 'Refurbished Glass',

    // Stock statuses
    stockInStock: 'In Stock',
    stockLowStock: 'Low Stock',
    stockOutOfStock: 'Out of Stock',
    stockOnDemand: 'Order on Demand',

    // Diagnostics
    diagTitle: 'Fault Diagnostic Tree & Bench Checklist',
    diagSubtitle: 'Systematic bench steps for microscope probing, short injection, and rail testing.',
    addCustomStep: '+ Add Custom Step',
    stepName: 'Step Description',
    microscopeAdvice: 'Microscope / Multi-meter Tip',
    resetChecklist: 'Reset Ticked Items',
    completedSteps: 'Steps Completed',
    allCleared: 'Ready for bench diagnostic!',
    tipHeader: 'Bench Tip:',

    // Job Sheets
    jobsTitle: 'Repair Job-Sheet Tracker',
    jobsSubtitle: 'Manage bench intake, track repair costs, calculate net profit, and send WhatsApp receipts.',
    searchJobs: 'Search Job ID, customer name, phone, model...',
    newJob: '+ New Repair Job',
    jobId: 'Job ID',
    customer: 'Customer',
    phone: 'Phone',
    device: 'Device Model',
    color: 'Color',
    pattern: 'Passcode / Pattern',
    issue: 'Fault / Issue Reported',
    quote: 'Labor / Total Quote',
    partsCostLabel: 'Parts Cost',
    profit: 'Net Profit',
    advance: 'Advance Received',
    balance: 'Balance Due',
    receivedOn: 'Received Date',
    readyOn: 'Completed Date',
    viewDetails: 'View / Edit Job',
    copyWhatsApp: 'Copy WhatsApp Receipt',
    openWhatsApp: 'Open WhatsApp',
    whatsAppCopied: 'WhatsApp message copied to clipboard!',
    editJob: 'Edit Job Sheet',
    saveJob: 'Save Job',
    deleteJob: 'Delete Job',
    confirmDeleteJob: 'Delete this customer job sheet?',

    // Job Statuses
    status_received: 'Received',
    status_diagnosing: 'Diagnosing',
    status_waiting_parts: 'Waiting for Parts',
    status_ready: 'Ready for Pickup',
    status_delivered: 'Delivered / Paid',
    status_returned: 'Returned Unrepaired',

    // Settings & Backup
    settingsTitle: 'Settings & Local Storage Backup',
    settingsSubtitle: 'Export your private board diode values, supplier prices, and job sheets safely.',
    storageUsed: 'Local Storage Quota Used',
    storageInfo: 'All data is stored directly in your browser. No server, 100% private and offline.',
    exportBackup: 'Download JSON Backup',
    importBackup: 'Restore from JSON Backup',
    importSuccess: 'Backup restored successfully!',
    importError: 'Invalid backup file format.',
    resetSampleData: 'Reload Factory Sample Data',
    resetConfirm: 'Reset all data to default reference values? Make sure to export your backup first.',
    clearAll: 'Clear All Bench Data',
    clearConfirm: 'Are you sure you want to completely erase all data in FixBench?',
    installApp: 'Install FixBench PWA',
    installDescription: 'Add to home screen or desktop for 1-tap instant offline access beside your microscope.',

    // Platform & Models
    tabKeypad: 'Keypad Phones',
    tabAndroid: 'Android Devices',
    allPlatforms: 'All Platforms',
    addCustomModel: '+ Add Custom Model',
    viewBlockDiagram: 'Schematic Block Flow',
    viewPinouts: 'Connector Pinouts',
    brandGroup: 'Brand Group',
    totalModelsLogged: 'Models in Directory',

    // Fault Encyclopedia
    faultEncyclopedia: 'Fault & Solution Encyclopedia',
    probableFaultyIC: 'Probable Faulty IC / Component',
    voltageChecks: 'Operating Voltage Checks',
    grChecks: 'Diode Mode (GR) Reference',
    repairSolution: 'Practical Bench Repair Solution',
    symptoms: 'Reported Symptoms',
    catPower: 'Power / Dead',
    catChargingFault: 'Charging / Battery',
    catDisplayFault: 'Display / Backlight',
    catTouchFault: 'Touch',
    catCameraFault: 'Camera / Sensors',
    catAudioFault: 'Audio / Mic / Speaker',
    catNetworkFault: 'Network / SIM / Wi-Fi',
    catBootloopFault: 'Software / Bootloop',

    // Common
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
    search: 'Search...',
    filter: 'Filter',
    total: 'Total',
    zoomHint: 'Double-tap or pinch to zoom photo under microscope',
  },

  ml: {
    appTitle: 'ഫിക്സ് ബെഞ്ച് (FixBench)',
    appSubtitle: 'മൊബൈൽ റിപ്പയർ & ഐ.സി റഫറൻസ് ബെഞ്ച്',
    offlineReady: 'ഓഫ്‌ലൈൻ മോഡ് സജീവം',
    toggleLang: 'English',

    // Nav
    navDiode: 'ഡയോഡ് റീഡിംഗ്',
    navUniversalList: 'യൂണിവേഴ്സൽ ലിസ്റ്റ്',
    navSolutions: 'ഹാർഡ്‌വെയർ സൊല്യൂഷൻസ്',
    navFaultGuide: 'ബ്രാൻഡ് ഫോൾട്ട് ഗൈഡ്',
    navEasySolutions: 'ഈസി ഫിക്സുകൾ',
    navKeypad: 'കീപാഡ് ഫോണുകൾ',
    navTools: 'ടൂൾസ് & താപനില',
    navHealth: 'ഹെൽത്ത് ചെക്കപ്പ്',
    navLearning: 'പഠനം & അക്കാദമി',
    navGuide: 'റിപ്പയർ ഗൈഡ്',
    navParts: 'പാർട്സുകൾ & വില',
    navDiagnostics: 'ഫോൾട്ട് ചെക്ക്‌ലിസ്റ്റ്',
    navJobs: 'ജോബ് ഷീറ്റ്',
    navSettings: 'ബാക്കപ്പ് & സെറ്റിംഗ്സ്',

    // Board Views & Bitmap
    boardViewTab: 'ബോർഡ് വ്യൂ',
    motherboardTab: 'മദർബോർഡ് (മെയിൻ PCB)',
    subBoardTab: 'സബ്-ബോർഡ് (ചാർജ്ജിംഗ്/മൈക്ക്)',
    bitmapTab: 'ഇന്ററാക്ടീവ് ബിറ്റ്‌മാപ്പ്',
    schematicTab: 'ബ്ലോക്ക് സ്കീമാറ്റിക്സ്',
    pinoutsTab: 'ഡയോഡ് പിൻഔട്ടുകൾ',
    uploadCustomBitmap: 'ബിറ്റ്‌മാപ്പ് / ബോർഡ്‌വ്യൂ ഫോട്ടോ അപ്‌ലോഡ്',
    overlayOpacity: 'ഓവർലേ സുതാര്യത',

    // Hardware Solutions Hub
    solutionsTitle: 'ഹാർഡ്‌വെയർ സൊല്യൂഷൻസ് & ജമ്പർ ഹബ്ബ്',
    solutionsSubtitle: 'ട്രാക്ക് ലൈനുകൾ, ബൈപ്പാസ് ജമ്പറുകൾ, ടെസ്റ്റ് പോയിന്റുകൾ, സ്റ്റാൻഡേർഡ് ബെഞ്ച് ടെംപ്ലേറ്റുകൾ.',
    solutionsDisclaimer: 'സ്റ്റാൻഡേർഡ് ബെഞ്ച് റഫറൻസ് ടെംപ്ലേറ്റ് - സോൾഡർ ചെയ്യുന്നതിനോ ജമ്പർ ഇടുന്നതിനോ മുൻപ് ബോർഡ് റിവിഷനും ഡയോഡ് വാല്യൂവും പരിശോധിച്ച് ഉറപ്പാക്കുക.',
    solutionsSearch: 'സൊല്യൂഷനുകൾ തിരയുക (ചാർജ്ജിംഗ്, ലൈറ്റ്, ഓഡിയോ, നെറ്റ്‌വർക്ക്, ടച്ച്, ഡെഡ്)...',
    allFaults: 'എല്ലാ ഫോൾട്ട് തരങ്ങളും',
    addCustomPhoto: 'യഥാർത്ഥ ഫോട്ടോ ചേർക്കുക',
    technicianNotes: 'ടെക്നീഷ്യൻ കുറിപ്പുകൾ & ബെഞ്ച് വിവരങ്ങൾ',
    saveNotes: 'സേവ് ചെയ്യുക',

    // Repair Guide Handbook
    guideTitle: 'മൊബൈൽ ഹാർഡ്‌വെയർ & ബെഞ്ച് റിപ്പയർ ഗൈഡ്',
    guideSubtitle: 'ടെസ്റ്റിംഗ് രീതികൾ, ബൂട്ട് ആംപിയർ ചാർട്ട്, SMD താപനിലകൾ, മൈക്രോ സോൾഡറിംഗ് വിവരങ്ങൾ.',
    searchGuide: 'ഗൈഡ് തിരയുക (മൾട്ടിമീറ്റർ, ഡിസി സപ്ലൈ, താപനില, EDL, ജമ്പർ)...',
    allSections: 'എല്ലാ വിഭാഗങ്ങളും',
    meterSection: 'മൾട്ടിമീറ്റർ ടെസ്റ്റിംഗ്',
    powerSection: 'ഡി.സി പവർ സപ്ലൈ',
    tempSection: 'SMD താപനിലകൾ',
    compSection: 'കമ്പോണന്റുകൾ & ചിഹ്നങ്ങൾ',
    waterSection: 'വെള്ളം കയറിയ ഫോണുകൾ',
    solderSection: 'മൈക്രോ സോൾഡറിംഗ്',
    softwareSection: 'ഫ്ലാഷിംഗ് & ബൂട്ട് മോഡുകൾ',
    safetySection: 'സുരക്ഷ & ഇ.എസ്.ഡി',

    // Diode Reference
    diodeTitle: 'ജി.ആർ / ഡയോഡ് മോഡ് വാല്യൂ ലോഗർ',
    diodeSubtitle: 'റെഡ് പ്രോബ് ഗ്രൗണ്ടിലും (GND), ബ്ലാക്ക് പ്രോബ് പിന്നിലും വെയ്ക്കുക. ഡയോഡ് വാല്യൂ പരിശോധിക്കുക.',
    searchModelOrRail: 'ഫോൺ മോഡൽ, റെയിൽ പേര് തിരയുക (VDD_MAIN, VBUS, I2C)...',
    selectDevice: 'ഫോൺ മോഡൽ / മദർബോർഡ് തിരഞ്ഞെടുക്കുക',
    addDevice: '+ പുതിയ ഫോൺ ചേർക്കുക',
    addConnector: '+ കണക്ടർ / ഐ.സി ചേർക്കുക',
    addPin: '+ പിൻ ചേർക്കുക',
    pinNumber: 'പിൻ #',
    railName: 'ലൈൻ / റെയിൽ പേര്',
    expectedGR: 'യഥാർത്ഥ GR വാല്യൂ',
    measuredGR: 'മീറ്ററിലെ റീഡിംഗ്',
    status: 'നില / സ്റ്റാറ്റസ്',
    notes: 'കുറിപ്പുകൾ & ടിപ്പുകൾ',
    actions: 'നടപടികൾ',
    microscopePhotos: 'മൈക്രോസ്കോപ്പ് & പിൻഔട്ട് ഫോട്ടോകൾ',
    addPhoto: 'ഫോട്ടോ ചേർക്കുക',
    takePhoto: 'ക്യാമറ വഴി എടുക്കുക',
    noPhotos: 'ഫോട്ടോകൾ ഒന്നും ചേർത്തിട്ടില്ല.',
    noDevicesFound: 'തിരഞ്ഞ ഫോൺ വിവരങ്ങൾ കണ്ടെത്താനായില്ല.',
    allBrands: 'എല്ലാ ബ്രാൻഡുകളും',
    brand: 'ബ്രാൻഡ്',
    modelName: 'മോഡൽ പേര്',
    boardCode: 'ബോർഡ് / PCB കോഡ്',
    saveDevice: 'സേവ് ചെയ്യുക',
    cancel: 'റദ്ദാക്കുക',
    deleteDevice: 'ഫോൺ ഡിലീറ്റ് ചെയ്യുക',
    confirmDeleteDevice: 'ഈ ഫോണിന്റെ റഫറൻസ് ഡാറ്റ ഡിലീറ്റ് ചെയ്യണോ?',

    // Diode Statuses
    statusNormal: 'ശരി (NORMAL)',
    statusShort: 'ഷോർട്ട് (SHORT TO GND)!',
    statusOpen: 'ലൈൻ കട്ട് (OPEN / OL)',
    statusLeakage: 'ലീക്കേജ് / കുറഞ്ഞ റീഡിംഗ്',
    statusGnd: 'ഗ്രൗണ്ട് (0.000)',
    statusNc: 'കണക്ഷൻ ഇല്ല (NC)',
    statusUntested: 'പരിശോധിച്ചിട്ടില്ല',

    // Spare Parts & Prices
    partsTitle: 'സ്പെയർ പാർട്സ് & സപ്ലയർ വിലകൾ',
    partsSubtitle: 'ഡിസ്‌പ്ലേ ഫോൾഡറുകൾ, ബാറ്ററികൾ, ഐ.സികൾ എന്നിവയുടെ ഹോൾസെയിൽ വിലയും ലാഭവും (₹).',
    searchParts: 'പാർട്ടിന്റെ പേര്, മോഡൽ തിരയുക (OLED, ബാറ്ററി, PM6150)...',
    addPart: '+ സ്പെയർ പാർട്ട് ചേർക്കുക',
    partName: 'പാർട്ടിന്റെ പേര് / ഇനം',
    category: 'വിഭാഗം',
    qualityGrade: 'ക്വാളിറ്റി / ഗ്രേഡ്',
    supplierShop: 'സപ്ലയർ / കട',
    buyPrice: 'വാങ്ങിയ വില (₹)',
    custPrice: 'കസ്റ്റമർ റേറ്റ് (₹)',
    profitMargin: 'ലാഭം (₹)',
    warranty: 'വാറന്റി / വ്യവസ്ഥകൾ',
    stock: 'സ്റ്റോക്ക് നില',
    updatedDate: 'അവസാനം മാറ്റിയത്',
    editPart: 'മാറ്റം വരുത്തുക',
    deletePart: 'ഡിലീറ്റ്',
    confirmDeletePart: 'ഈ സ്പെയർ പാർട്ട് വിവരങ്ങൾ ഒഴിവാക്കണോ?',
    allCategories: 'എല്ലാ വിഭാഗങ്ങളും',
    catDisplay: 'ഡിസ്‌പ്ലേ ഫോൾഡർ',
    catBattery: 'ബാറ്ററികൾ',
    catCharging: 'ചാർജ്ജിംഗ് സ്ട്രിപ്പ് / CCB',
    catIC: 'ഐ.സികൾ & ചിപ്‌സെറ്റ്',
    catCamera: 'ക്യാമറ മൊഡ്യൂൾ',
    catHousing: 'ബോഡി & ബാക്ക് ഗ്ലാസ്',
    catSpeaker: 'സ്പീക്കർ & മൈക്ക്',

    // Qualities
    qualityOG: 'യഥാർത്ഥ ഒറിജിനൽ (OG)',
    qualityCopy: 'കോപ്പി / AAA ഗ്രേഡ്',
    qualityIncell: 'ഇൻസെൽ (Incell LCD)',
    qualityPulled: 'പഴയ ഫോണിൽ നിന്നെടുത്തത് (Pulled)',
    qualityOLED: 'ഒലെഡ് ഡിസ്‌പ്ലേ (OLED)',
    qualityRefurbished: 'ഗ്ലാസ് ചേഞ്ച് ചെയ്തത് (Refurbished)',

    // Stock statuses
    stockInStock: 'സ്റ്റോക്ക് ഉണ്ട്',
    stockLowStock: 'കുറഞ്ഞ സ്റ്റോക്ക്',
    stockOutOfStock: 'സ്റ്റോക്ക് തീർന്നു',
    stockOnDemand: 'ഓർഡർ അനുസരിച്ച് വരുത്തുന്നത്',

    // Diagnostics
    diagTitle: 'ഫോൾട്ട് ഡയഗ്നോസ്റ്റിക് ചെക്ക്‌ലിസ്റ്റ്',
    diagSubtitle: 'മൈക്രോസ്കോപ്പ് പരിശോധന, ഷോർട്ട് ഫൈൻഡിംഗ്, വോൾട്ടേജ് ഇഞ്ചക്ഷൻ ഘട്ടങ്ങൾ.',
    addCustomStep: '+ പുതിയ സ്റ്റെപ്പ് ചേർക്കുക',
    stepName: 'പരിശോധിക്കേണ്ട കാര്യം',
    microscopeAdvice: 'മൈക്രോസ്കോപ്പ് / മീറ്റർ ടിപ്പ്',
    resetChecklist: 'മാർക്ക് ചെയ്തവ റീസെറ്റ് ചെയ്യുക',
    completedSteps: 'പൂർത്തിയായ സ്റ്റെപ്പുകൾ',
    allCleared: 'ബെഞ്ചിൽ പരിശോധിക്കാൻ തയ്യാറാണ്!',
    tipHeader: 'ടെക്നീഷ്യൻ ടിപ്പ്:',

    // Job Sheets
    jobsTitle: 'കസ്റ്റമർ ജോബ് ഷീറ്റ് ട്രാക്കർ',
    jobsSubtitle: 'ഫോൺ വിവരങ്ങൾ, ചിലവുകൾ, ലാഭം എന്നിവ രേഖപ്പെടുത്തുക. വാട്സ്ആപ്പ് ബിൽ അയക്കുക.',
    searchJobs: 'ജോബ് നമ്പർ, കസ്റ്റമർ പേര്, ഫോൺ നമ്പർ തിരയുക...',
    newJob: '+ പുതിയ ജോബ് ഷീറ്റ്',
    jobId: 'ജോബ് നമ്പർ',
    customer: 'കസ്റ്റമറുടെ പേര്',
    phone: 'ഫോൺ നമ്പർ',
    device: 'ഫോൺ മോഡൽ',
    color: 'നിറം',
    pattern: 'പാസ്‌വേഡ് / പാറ്റേൺ',
    issue: 'പരാതി / തകരാറ്',
    quote: 'ആകെ ക്വോട്ടേഷൻ',
    partsCostLabel: 'പാർട്സ് ചിലവ്',
    profit: 'ലാഭം (Profit)',
    advance: 'മുൻകൂർ വാങ്ങിയത്',
    balance: 'ബാക്കി തുക',
    receivedOn: 'സ്വീകരിച്ച തിയതി',
    readyOn: 'ശരിയാക്കിയ തിയതി',
    viewDetails: 'വിശദാംശങ്ങൾ കാണുക',
    copyWhatsApp: 'വാട്സ്ആപ്പ് സന്ദേശം കോപ്പി ചെയ്യുക',
    openWhatsApp: 'വാട്സ്ആപ്പിൽ അയക്കുക',
    whatsAppCopied: 'വാട്സ്ആപ്പ് മെസ്സേജ് ക്ലിപ്പ്ബോർഡിൽ കോപ്പി ചെയ്തു!',
    editJob: 'ജോബ് എഡിറ്റ് ചെയ്യുക',
    saveJob: 'സേവ് ചെയ്യുക',
    deleteJob: 'ഡിലീറ്റ് ചെയ്യുക',
    confirmDeleteJob: 'ഈ ജോബ് ഷീറ്റ് നീക്കം ചെയ്യണോ?',

    // Job Statuses
    status_received: 'സ്വീകരിച്ചു (Received)',
    status_diagnosing: 'പരിശോധനയിൽ (Diagnosing)',
    status_waiting_parts: 'പാർട്സിനായി കാത്തിരിക്കുന്നു',
    status_ready: 'ശരിയായി, നൽകാൻ തയ്യാറാണ്',
    status_delivered: 'കസ്റ്റമർക്ക് നൽകി (Delivered)',
    status_returned: 'നന്നാക്കാനാവാതെ നൽകി',

    // Settings & Backup
    settingsTitle: 'സെറ്റിംഗ്സ് & ബാക്കപ്പ് മാനേജർ',
    settingsSubtitle: 'ഡയോഡ് വാല്യൂസ്, പാർട്സ് വിലകൾ, ജോബ് ഷീറ്റുകൾ ബാക്കപ്പ് ചെയ്യുക.',
    storageUsed: 'ലോക്കൽ സ്റ്റോറേജ് ഉപയോഗം',
    storageInfo: 'എല്ലാ വിവരങ്ങളും നിങ്ങളുടെ ഫോണിലോ കമ്പ്യൂട്ടറിലോ മാത്രമാണ് സൂക്ഷിക്കുന്നത്.',
    exportBackup: 'JSON ബാക്കപ്പ് ഡൗൺലോഡ് ചെയ്യുക',
    importBackup: 'JSON ബാക്കപ്പ് തിരിച്ചെടുക്കുക (Restore)',
    importSuccess: 'ബാക്കപ്പ് വിജയകരമായി തിരിച്ചെടുത്തു!',
    importError: 'ബാക്കപ്പ് ഫയൽ ശരിയല്ല.',
    resetSampleData: 'മാതൃകാ വിവരങ്ങൾ തിരികെ നൽകുക',
    resetConfirm: 'എല്ലാ ഡാറ്റയും ആദ്യ രൂപത്തിലേക്ക് മാറ്റണോ? ആദ്യം ബാക്കപ്പ് ഫയൽ എടുത്തു വെയ്ക്കുക.',
    clearAll: 'എല്ലാ ഡാറ്റയും പൂർണ്ണമായി മായ്ക്കുക',
    clearConfirm: 'ഫിക്സ് ബെഞ്ചിലെ എല്ലാ ഡാറ്റയും ഡിലീറ്റ് ചെയ്യുമെന്ന് ഉറപ്പാണോ?',
    installApp: 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക (PWA)',
    installDescription: 'മൈക്രോസ്കോപ്പിന് അരികിൽ വെബ് ഇല്ലാതെ നേരിട്ട് ഉപയോഗിക്കാൻ ഫോൺ സ്ക്രീനിലേക്ക് ചേർക്കുക.',

    // Platform & Models
    tabKeypad: 'കീപാഡ് ഫോണുകൾ',
    tabAndroid: 'ആൻഡ്രോയിഡ് ഫോണുകൾ',
    allPlatforms: 'എല്ലാ പ്ലാറ്റ്‌ഫോമുകളും',
    addCustomModel: '+ പുതിയ മോഡൽ ചേർക്കുക',
    viewBlockDiagram: 'സ്കീമാറ്റിക് ബ്ലോക്ക് ഡയഗ്രം',
    viewPinouts: 'കണക്ടർ പിൻഔട്ട് ടേബിൾ',
    brandGroup: 'ബ്രാൻഡ് ഗ്രൂപ്പ്',
    totalModelsLogged: 'ലഭ്യമായ മോഡലുകൾ',

    // Fault Encyclopedia
    faultEncyclopedia: 'ഫോൾട്ട് & റിപ്പയർ എൻസൈക്ലോപീഡിയ',
    probableFaultyIC: 'സാധ്യതയുള്ള തകരാറുള്ള ഐ.സി / കമ്പോണന്റ്',
    voltageChecks: 'പ്രധാന വോൾട്ടേജ് പരിശോധനകൾ',
    grChecks: 'ഡയോഡ് മോഡ് (GR) റീഡിംഗ്',
    repairSolution: 'പ്രായോഗിക നന്നാക്കൽ രീതി (Solution)',
    symptoms: 'പ്രകടമാവുന്ന ലക്ഷണങ്ങൾ',
    catPower: 'പവർ / ഡെഡ്',
    catChargingFault: 'ചാർജ്ജിംഗ് & ബാറ്ററി',
    catDisplayFault: 'ഡിസ്‌പ്ലേ & ബാക്ക്‌ലൈറ്റ്',
    catTouchFault: 'ടച്ച് സ്ക്രീൻ',
    catCameraFault: 'ക്യാമറ & സെൻസറുകൾ',
    catAudioFault: 'ഓഡിയോ & മൈക്ക്',
    catNetworkFault: 'നെറ്റ്‌വർക്ക് & സിം',
    catBootloopFault: 'സോഫ്റ്റ്‌വെയർ & ലൂപ്പ്',

    // Common
    save: 'സേവ് ചെയ്യുക',
    edit: 'മാറ്റം വരുത്തുക',
    delete: 'ഡിലീറ്റ്',
    close: 'അടയ്ക്കുക',
    search: 'തിരയുക...',
    filter: 'ഫിൽട്ടർ',
    total: 'ആകെ',
    zoomHint: 'മൈക്രോസ്കോപ്പ് ഫോട്ടോ സൂം ചെയ്യാൻ ഇരട്ടത്തവണ ടാപ്പ് ചെയ്യുക',
  }
};

export function getStatusText(status: JobStatus, lang: Language): string {
  const t = translations[lang];
  switch (status) {
    case 'received': return t.status_received;
    case 'diagnosing': return t.status_diagnosing;
    case 'waiting_parts': return t.status_waiting_parts;
    case 'ready': return t.status_ready;
    case 'delivered': return t.status_delivered;
    case 'returned': return t.status_returned;
  }
}

export function getQualityText(quality: PartQuality, lang: Language): string {
  const t = translations[lang];
  switch (quality) {
    case 'OG': return t.qualityOG;
    case 'Copy': return t.qualityCopy;
    case 'Incell': return t.qualityIncell;
    case 'Pulled': return t.qualityPulled;
    case 'OLED': return t.qualityOLED;
    case 'Refurbished': return t.qualityRefurbished;
  }
}

export function formatWhatsAppMessage(job: {
  jobNumber: string;
  customerName: string;
  deviceModel: string;
  issueDescription: string;
  status: JobStatus;
  totalQuote: number;
  advancePaid?: number;
}, lang: Language): string {
  const isMl = lang === 'ml';
  const balance = Math.max(0, job.totalQuote - (job.advancePaid || 0));

  if (isMl) {
    let statusMsg = '';
    if (job.status === 'ready') {
      statusMsg = '✅ നിങ്ങളുടെ ഫോൺ വിജയകരമായി സർവീസ് ചെയ്തു റെഡിയായിട്ടുണ്ട്. സർവീസ് സെന്ററിൽ നിന്നും കൈപ്പറ്റാവുന്നതാണ്.';
    } else if (job.status === 'diagnosing') {
      statusMsg = '🔍 ഫോൺ ഇപ്പോൾ മൈക്രോസ്കോപ്പ് & ഐ.സി ലെവൽ പരിശോധനയിലാണ്.';
    } else if (job.status === 'waiting_parts') {
      statusMsg = '📦 ആവശ്യമായ സ്പെയർ പാർട്സ് എത്തുന്നതിനായി കാത്തിരിക്കുന്നു.';
    } else if (job.status === 'delivered') {
      statusMsg = '🤝 ഫോൺ കൈമാറിയിരിക്കുന്നു. നന്ദി!';
    } else {
      statusMsg = '📋 ഫോൺ സർവീസിനായി സ്വീകരിച്ചിരിക്കുന്നു.';
    }

    return `🔧 *മൊബൈൽ സർവീസ് രസീത് / അപ്ഡേറ്റ്*
----------------------------------------
*ജോബ് നമ്പർ:* ${job.jobNumber}
*കസ്റ്റമർ:* ${job.customerName}
*ഫോൺ മോഡൽ:* ${job.deviceModel}
*തകരാറ്:* ${job.issueDescription}
*ആകെ തുക:* ₹${job.totalQuote.toLocaleString('en-IN')}
${job.advancePaid ? `*മുൻകൂർ നൽകിയത്:* ₹${job.advancePaid.toLocaleString('en-IN')}\n` : ''}*ബാക്കി നൽകേണ്ടത്:* ₹${balance.toLocaleString('en-IN')}
----------------------------------------
*നിലവിലെ സ്ഥിതി:* ${statusMsg}

_ഫിക്സ് ബെഞ്ച് വഴി തയ്യാറാക്കിയത്_`;
  }

  // English
  let statusMsg = '';
  if (job.status === 'ready') {
    statusMsg = '✅ Your device has been successfully repaired and is ready for pickup!';
  } else if (job.status === 'diagnosing') {
    statusMsg = '🔍 Device is currently under bench microscope & IC diagnostics.';
  } else if (job.status === 'waiting_parts') {
    statusMsg = '📦 Waiting for spare parts to arrive.';
  } else if (job.status === 'delivered') {
    statusMsg = '🤝 Device delivered. Thank you for your business!';
  } else {
    statusMsg = '📋 Device received for service inspection.';
  }

  return `🔧 *FixBench Repair Estimate & Receipt*
----------------------------------------
*Job ID:* ${job.jobNumber}
*Customer:* ${job.customerName}
*Device:* ${job.deviceModel}
*Reported Issue:* ${job.issueDescription}
*Total Quote:* ₹${job.totalQuote.toLocaleString('en-IN')}
${job.advancePaid ? `*Advance Paid:* ₹${job.advancePaid.toLocaleString('en-IN')}\n` : ''}*Balance Due:* ₹${balance.toLocaleString('en-IN')}
----------------------------------------
*Status:* ${statusMsg}

_Generated via FixBench Mobile Repair System_`;
}
