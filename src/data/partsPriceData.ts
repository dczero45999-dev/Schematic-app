export type PartCategory =
  | 'Display / Combo'
  | 'Battery'
  | 'CC Board / Charging'
  | 'Speaker / Mic / Ringer'
  | 'IC & Board Parts'
  | 'Body / Back Panel / Keys';

export interface PartPriceItem {
  id: string;
  category: PartCategory;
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

export const PART_CATEGORIES: PartCategory[] = [
  'Display / Combo',
  'Battery',
  'CC Board / Charging',
  'Speaker / Mic / Ringer',
  'IC & Board Parts',
  'Body / Back Panel / Keys',
];

export const INITIAL_PARTS_PRICES: PartPriceItem[] = [
  // ================= DISPLAY / COMBO (FOLDER) =================
  {
    id: 'pp-dsp-1',
    category: 'Display / Combo',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Oppo F9 / F9 Pro / A7X / Realme 2 Pro / U1 Combo',
    quality: 'Universal IPS Folder',
    priceInr: 600,
    supplierRef: 'UnityMobile (online India)',
    notes: 'Excluding ₹30 shipping & frame adhesive.',
  },
  {
    id: 'pp-dsp-2',
    category: 'Display / Combo',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Redmi 12 4G / Note 12R / POCO M6 Pro 5G Combo',
    quality: 'Normal IPS',
    priceInr: 767,
    supplierRef: 'HB Mobile (GST incl.)',
    notes: 'Shipping ~₹99 extra.',
  },
  {
    id: 'pp-dsp-3',
    category: 'Display / Combo',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Redmi 9 Prime LCD + Touch Combo',
    quality: 'Aftermarket IPS',
    priceInr: 879,
    supplierRef: 'Sahii.in',
  },
  {
    id: 'pp-dsp-4',
    category: 'Display / Combo',
    brand: 'Samsung',
    modelOrPart: 'Samsung Galaxy A13 4G / M13 Combo',
    quality: 'Replacement LCD',
    priceInr: 1290,
    supplierRef: 'LCD Kart',
  },
  {
    id: 'pp-dsp-5',
    category: 'Display / Combo',
    brand: 'Motorola',
    modelOrPart: 'Moto G04 LCD Display Combo',
    quality: 'Folder',
    priceInr: 1463,
    supplierRef: 'iService India',
  },
  {
    id: 'pp-dsp-6',
    category: 'Display / Combo',
    brand: 'Motorola',
    modelOrPart: 'Moto Edge 50 Fusion (XT2429) Combo',
    quality: 'OLED / Folder',
    priceInr: 1379,
    maxPriceInr: 2650,
    supplierRef: 'Maxbhi / iService India',
    notes: 'Varies by OLED vs compatible folder.',
  },
  {
    id: 'pp-dsp-7',
    category: 'Display / Combo',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Oppo Reno 10 Pro+ (CPH2521) OLED Combo',
    quality: 'OLED Folder',
    priceInr: 3146,
    supplierRef: 'iService India',
  },
  {
    id: 'pp-dsp-8',
    category: 'Display / Combo',
    brand: 'Google Pixel',
    modelOrPart: 'Google Pixel 6 Pro OLED Combo',
    quality: 'OLED',
    priceInr: 3900,
    supplierRef: 'iService India',
  },
  {
    id: 'pp-dsp-9',
    category: 'Display / Combo',
    brand: 'Motorola',
    modelOrPart: 'Moto G85 5G (XT2427) AMOLED Combo',
    quality: 'AMOLED Folder',
    priceInr: 4100,
    supplierRef: 'iService India',
  },
  {
    id: 'pp-dsp-10',
    category: 'Display / Combo',
    brand: 'Motorola',
    modelOrPart: 'Moto Edge 50 Neo (XT2409-3) AMOLED Combo',
    quality: 'AMOLED Folder',
    priceInr: 5291,
    supplierRef: 'iService India',
  },

  // ================= CC BOARD / CHARGING SUB-BOARD =================
  {
    id: 'pp-cc-1',
    category: 'CC Board / Charging',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Oppo A5 2020 / A9 2020 Charging Flex',
    quality: 'OG Sub-board',
    priceInr: 65,
    supplierRef: 'Wolsale',
  },
  {
    id: 'pp-cc-2',
    category: 'CC Board / Charging',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Realme 5 / 5i / C20 / C21 / C25Y Charging Flex',
    quality: 'OG Sub-board',
    priceInr: 79,
    maxPriceInr: 99,
    supplierRef: 'Wolsale',
  },
  {
    id: 'pp-cc-3',
    category: 'CC Board / Charging',
    brand: 'Vivo / iQOO',
    modelOrPart: 'Vivo Y12 / Y15 / Y91 / Y93 / Y20 CC Board',
    quality: 'OG Sub-board',
    priceInr: 85,
    maxPriceInr: 102,
    supplierRef: 'Wolsale',
  },
  {
    id: 'pp-cc-4',
    category: 'CC Board / Charging',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Redmi 8 / 8A / 9A / 9C / 9i / Note 9 Pro CC Board',
    quality: 'OG Sub-board',
    priceInr: 89,
    maxPriceInr: 108,
    supplierRef: 'Wolsale',
  },
  {
    id: 'pp-cc-5',
    category: 'CC Board / Charging',
    brand: 'Samsung',
    modelOrPart: 'Samsung M21 / M31 Charging Flex',
    quality: 'OG Sub-board',
    priceInr: 109,
    supplierRef: 'Wolsale',
  },
  {
    id: 'pp-cc-6',
    category: 'CC Board / Charging',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Realme C55 / C63 4G CC Board',
    quality: 'Standard',
    priceInr: 130,
    maxPriceInr: 150,
    supplierRef: 'MMR Tools',
  },
  {
    id: 'pp-cc-7',
    category: 'CC Board / Charging',
    brand: 'Tecno / Infinix / Itel',
    modelOrPart: 'Tecno Camon 17 / Spark 30C / Pova Slim OG CC Board',
    quality: 'Original',
    priceInr: 142,
    maxPriceInr: 295,
    supplierRef: 'HB Mobile (GST incl.)',
  },
  {
    id: 'pp-cc-8',
    category: 'CC Board / Charging',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Redmi 6A CC Board',
    quality: 'High Quality',
    priceInr: 149,
    supplierRef: 'Agrawal Mobiles',
  },
  {
    id: 'pp-cc-9',
    category: 'CC Board / Charging',
    brand: 'Vivo / iQOO',
    modelOrPart: 'Vivo Y19E / T3 Lite / T4 Lite / Y28S / iQOO Z9X CC Board',
    quality: 'Original',
    priceInr: 142,
    maxPriceInr: 165,
    supplierRef: 'HB Mobile (GST incl.)',
  },
  {
    id: 'pp-cc-10',
    category: 'CC Board / Charging',
    brand: 'Samsung',
    modelOrPart: 'Samsung A07 / A26 5G / POCO C75 / Oppo K12X CC Board',
    quality: 'Original',
    priceInr: 177,
    supplierRef: 'HB Mobile (GST incl.)',
  },
  {
    id: 'pp-cc-11',
    category: 'CC Board / Charging',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'OnePlus Nord CE3 / Realme 12 Pro / Vivo V30E 5G / Oppo K13 CC Board',
    quality: 'Original',
    priceInr: 295,
    supplierRef: 'HB Mobile (GST incl.)',
  },
  {
    id: 'pp-cc-12',
    category: 'CC Board / Charging',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Realme C33 / OnePlus Nord CE 4 Lite 5G CC Board',
    quality: 'Retail Spare',
    priceInr: 299,
    maxPriceInr: 329,
    supplierRef: 'Maxbhi',
  },

  // ================= BATTERY =================
  {
    id: 'pp-bat-1',
    category: 'Battery',
    brand: 'Keypad Phones',
    modelOrPart: 'JioPhone Prima 2 / F320B Battery (LP015A)',
    quality: 'Original / Compatible',
    priceInr: 120,
    maxPriceInr: 150,
    supplierRef: 'MMR Tools',
  },
  {
    id: 'pp-bat-2',
    category: 'Battery',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Realme C11 / C20 / C21Y / C3 / 5 / 5i (BLP729 5000mAh)',
    quality: 'Original / Service Pack',
    priceInr: 699,
    supplierRef: 'ZeenKart',
  },
  {
    id: 'pp-bat-3',
    category: 'Battery',
    brand: 'Google Pixel',
    modelOrPart: 'Google Pixel 4 Battery (G020I-B 2800mAh)',
    quality: 'Original Replacement',
    priceInr: 1029,
    supplierRef: 'Bajaj Markets / ONDC',
  },
  {
    id: 'pp-bat-4',
    category: 'Battery',
    brand: 'Motorola',
    modelOrPart: 'Motorola Edge 40 Neo Battery (NP44)',
    quality: 'Original',
    priceInr: 1250,
    supplierRef: 'LCD Kart',
  },

  // ================= SPEAKER / MIC / RINGER =================
  {
    id: 'pp-aud-1',
    category: 'Speaker / Mic / Ringer',
    brand: 'Universal',
    modelOrPart: 'Universal Mic Spare (2-Pin / Wholesale)',
    quality: 'Wholesale',
    priceInr: 2,
    maxPriceInr: 10,
    supplierRef: 'Great Choice India',
    notes: 'Samsung E1200 ~₹3, Vivo/Oppo 4-leg ~₹7, Jio 5-leg ~₹8.',
  },
  {
    id: 'pp-aud-2',
    category: 'Speaker / Mic / Ringer',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'Realme C61 Ringer Box',
    quality: 'Compatible',
    priceInr: 75,
    maxPriceInr: 90,
    supplierRef: 'MMR Tools',
  },
  {
    id: 'pp-aud-3',
    category: 'Speaker / Mic / Ringer',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Redmi 9A Loud Speaker / Redmi 12 5G Ringer',
    quality: 'Retail Spare',
    priceInr: 186,
    maxPriceInr: 319,
    supplierRef: 'Flipkart / Sahii.in',
  },

  // ================= IC & BOARD PARTS =================
  {
    id: 'pp-ic-1',
    category: 'IC & Board Parts',
    brand: 'Universal',
    modelOrPart: 'Battery Connector (A110 / Samsung J2 / Motorola G64)',
    quality: 'SMD Connector',
    priceInr: 2,
    maxPriceInr: 369,
    supplierRef: 'Great Choice / Sahii.in',
    notes: 'Wholesale bulk pins ₹2–₹10; single retail pack higher.',
  },
  {
    id: 'pp-ic-2',
    category: 'IC & Board Parts',
    brand: 'Universal',
    modelOrPart: 'MT6197W Power IC / RF IC',
    quality: 'New IC',
    priceInr: 150,
    supplierRef: 'MMR Tools',
  },
  {
    id: 'pp-ic-3',
    category: 'IC & Board Parts',
    brand: 'Oppo / Realme / OnePlus',
    modelOrPart: 'SUPERVOOC S Fast Charging IC',
    quality: 'New IC',
    priceInr: 250,
    supplierRef: 'MMR Tools',
  },
  {
    id: 'pp-ic-4',
    category: 'IC & Board Parts',
    brand: 'Universal',
    modelOrPart: 'MT6368DW Power IC (PMIC)',
    quality: 'New IC',
    priceInr: 300,
    supplierRef: 'MMR Tools',
  },

  // ================= BODY / BACK PANEL / KEYS =================
  {
    id: 'pp-bdy-1',
    category: 'Body / Back Panel / Keys',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Outer Power Button (POCO C3 / Infinix GT 20 Pro)',
    quality: 'External Side Key',
    priceInr: 191,
    maxPriceInr: 259,
    supplierRef: 'Flipkart / Sahii.in',
  },
  {
    id: 'pp-bdy-2',
    category: 'Body / Back Panel / Keys',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'SIM Card Holder Tray (Redmi Note 9 Pro)',
    quality: 'Replacement Tray',
    priceInr: 289,
    supplierRef: 'Sahii.in',
  },
  {
    id: 'pp-bdy-3',
    category: 'Body / Back Panel / Keys',
    brand: 'Xiaomi / Redmi / POCO',
    modelOrPart: 'Back Panel Cover (Redmi 9 Prime / OnePlus Nord N200)',
    quality: 'Housing / Cover',
    priceInr: 339,
    maxPriceInr: 439,
    supplierRef: 'Sahii.in',
  },
];

const PARTS_PRICE_STORAGE_KEY = 'mst_parts_price_v1';

export const getStoredPartsPrices = (): PartPriceItem[] => {
  try {
    const saved = localStorage.getItem(PARTS_PRICE_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load parts & price data:', e);
  }
  return INITIAL_PARTS_PRICES;
};

export const saveStoredPartsPrices = (items: PartPriceItem[]): void => {
  try {
    localStorage.setItem(PARTS_PRICE_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save parts & price data:', e);
  }
};
