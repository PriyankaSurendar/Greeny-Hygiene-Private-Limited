export type ProductCategory =
  | 'All Products'
  | 'Feminine Care'
  | 'Baby & Adult Care'
  | 'Wet Wipes'
  | 'Tissue & Pulp'
  | 'Medical Disposables';

export type SupplyGrade = 'All Grades' | 'Retail Branded' | 'OEM Private Label' | 'Institutional Bulk';

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'All Products'>;
  hsCode: string;
  summary: string;
  image: string | null;
  imageAlt: string;
  moq: string;
  containerLoad: string;
  leadTime: string;
  grades: Exclude<SupplyGrade, 'All Grades'>[];
  certifications: string[];
  specs: TechnicalSpec[];
  oemOptions: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All Products',
  'Feminine Care',
  'Baby & Adult Care',
  'Wet Wipes',
  'Tissue & Pulp',
  'Medical Disposables',
];

export const SUPPLY_GRADES: SupplyGrade[] = [
  'All Grades',
  'Retail Branded',
  'OEM Private Label',
  'Institutional Bulk',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'bamboo-sanitary-pads',
    sku: 'GH-FC-101',
    name: 'Organic Bamboo Fiber Sanitary Pads',
    category: 'Feminine Care',
    hsCode: 'HS 9619.00',
    summary:
      'Ultra-thin biodegradable day, overnight, and panty-liner pads with unbleached bamboo topsheet and breathable bio-film backsheet.',
    image: '/src/assets/images/product_bamboo_pads_1796098188822.jpg',
    imageAlt: 'Organic bamboo fiber sanitary pads with recyclable kraft retail packaging',
    moq: '50,000 pcs',
    containerLoad: '1,180,000 pcs / 40ft HQ',
    leadTime: '18–22 days',
    grades: ['Retail Branded', 'OEM Private Label'],
    certifications: ['ISO 9001:2015', 'OEKO-TEX 100', 'US FDA Registered'],
    specs: [
      { label: 'Topsheet Material', value: '100% Organic Bamboo & Corn PLA Non-Woven' },
      { label: 'Absorbent Core', value: 'FSC Fluff Pulp + Japanese Sumitomo SAP' },
      { label: 'Available Lengths', value: '180mm (Liner) · 245mm (Day) · 290mm / 330mm (Night)' },
      { label: 'Absorption Capacity', value: '120ml – 180ml (Zero Re-wet)' },
      { label: 'Retail Pack Formats', value: '8s / 10s / 20s Recyclable Kraft Box or Poly Pouch' },
      { label: 'Shelf Life', value: '36 Months (Sealed Export Carton)' },
    ],
    oemOptions: [
      'Custom embossed topsheet & anion/bamboo charcoal strip',
      'Multilingual retail carton printing (EN, FR, AR, ES, DE)',
      'Biodegradable individual wrapper films',
    ],
  },
  {
    id: 'plant-based-diapers',
    sku: 'GH-BA-204',
    name: 'Plant-Based Breathable Pull-Up Diapers',
    category: 'Baby & Adult Care',
    hsCode: 'HS 9619.00',
    summary:
      'Hypoallergenic 360-degree stretch waistband pants engineered for infant care and adult incontinence with chlorine-free core technology.',
    image: '/src/assets/images/product_eco_diapers_1796098190161.jpg',
    imageAlt: 'Plant-based breathable pull-up diapers stacked next to botanical export carton',
    moq: '30,000 pcs',
    containerLoad: '360,000 pcs / 40ft HQ',
    leadTime: '20–25 days',
    grades: ['Retail Branded', 'OEM Private Label', 'Institutional Bulk'],
    certifications: ['ISO 9001:2015', 'ISO 13485', 'Dermatest Certified'],
    specs: [
      { label: 'Inner Lining', value: 'Hot-Air Non-Woven (TCF Chlorine-Free)' },
      { label: 'Waistband Architecture', value: 'Ultrasonic 360° Elastic Breathable Belt' },
      { label: 'Size Range (Baby / Adult)', value: 'Baby S–XXL · Adult M / L / XL' },
      { label: 'Absorption Capacity', value: '650ml (Baby) · 1,600ml (Adult Overnight)' },
      { label: 'Wetness Indicator', value: 'pH-Reactive Dual Line Strip' },
      { label: 'Export Packing', value: 'Compressed PE Master Bag or Master Kraft Carton' },
    ],
    oemOptions: [
      'Custom backsheet botanical illustrations & sizing print',
      'Adjustable SAP ratio for economy or premium retail tiers',
      'Private barcode & GS1 pallet labeling',
    ],
  },
  {
    id: 'compostable-wet-wipes',
    sku: 'GH-WW-308',
    name: 'Compostable Spunlace Wet Wipes',
    category: 'Wet Wipes',
    hsCode: 'HS 3401.19',
    summary:
      '100% plant-derived viscose spunlace wipes formulated with purified RO water, aloe extract, and hospital-grade surface sanitizing variants.',
    image: '/src/assets/images/product_wet_wipes_1796098190225.jpg',
    imageAlt: 'Biodegradable plant-fiber wet wipes in resealable matte white flip-top packs',
    moq: '20,000 packs',
    containerLoad: '145,000 packs / 40ft HQ',
    leadTime: '15–18 days',
    grades: ['Retail Branded', 'OEM Private Label', 'Institutional Bulk'],
    certifications: ['ISO 22716 GMP', 'EN 13432 Compostable', 'CE Marked'],
    specs: [
      { label: 'Substrate Weight', value: '45–60 GSM 100% Viscose / Bamboo Spunlace' },
      { label: 'Sheet Dimensions', value: '150×200mm (Travel) · 180×200mm (Standard)' },
      { label: 'Formulation Options', value: '99.2% RO Water Baby · Botanical Scent · Quat Disinfectant' },
      { label: 'Closure System', value: 'Hard Flip-Top Lid with Foil Tamper Seal' },
      { label: 'Counts Per Pack', value: '10 / 24 / 72 / 80 / 100 Sheets' },
      { label: 'Microbiological Compliance', value: 'USP <61> & EU Cosmetics Regulation 1223/2009' },
    ],
    oemOptions: [
      'Custom fragrance, pH 5.5 balanced or fragrance-free liquid',
      'Canister tubs (160–300 count) for hospitality & healthcare',
      'Embossed pearl, plain, or honeycomb mesh texture',
    ],
  },
  {
    id: 'bamboo-tissue-rolls',
    sku: 'GH-TP-412',
    name: '3-Ply Virgin Bamboo Tissue & Facial Boxes',
    category: 'Tissue & Pulp',
    hsCode: 'HS 4818.10',
    summary:
      'Tree-free virgin bamboo pulp bath tissue, jumbo commercial dispenser rolls, and soft facial boxes wrapped in plastic-free kraft sleeves.',
    image: '/src/assets/images/product_bamboo_tissue_1796098189548.jpg',
    imageAlt: '3-ply virgin bamboo toilet tissue rolls and sustainable kraft facial tissue boxes',
    moq: '1 x 20ft FCL',
    containerLoad: '68,000 rolls / 40ft HQ',
    leadTime: '14–20 days',
    grades: ['Retail Branded', 'OEM Private Label', 'Institutional Bulk'],
    certifications: ['FSC 100% Bamboo', 'ISO 9001:2015', 'Plastic-Free Packaging'],
    specs: [
      { label: 'Fiber Composition', value: '100% Virgin FSC Bamboo Pulp (Zero Optical Brighteners)' },
      { label: 'Ply & Basis Weight', value: '2-Ply / 3-Ply · 14.5 – 16.5 GSM per Ply' },
      { label: 'Roll Configurations', value: '240–400 Sheets (Retail) · 300m–500m (JRT Commercial)' },
      { label: 'Tone Options', value: 'Unbleached Natural Kraft or ECF Oxygen-Whitened' },
      { label: 'Core Diameter', value: '42mm Standard · 76mm Institutional Dispenser' },
      { label: 'Wrapping Material', value: 'Soy-Ink Printed Kraft Paper or Compostable Bio-Film' },
    ],
    oemOptions: [
      'Private label embossed sheet pattern & custom core branding',
      'Hotel amenity 2-roll & 4-roll multipack sleeves',
      'Bulk palletized cartons for retail distribution centers',
    ],
  },
  {
    id: 'medical-underpads',
    sku: 'GH-MD-519',
    name: 'Clinical Disposable Underpads & Bed Sheets',
    category: 'Medical Disposables',
    hsCode: 'HS 9619.00',
    summary:
      'High-absorbency diamond-quilted hospital underpads and fluid-impervious examination bed rolls engineered for acute care and eldercare.',
    image: '/src/assets/images/product_medical_underpads_1796098191218.jpg',
    imageAlt: 'Clinical-grade disposable medical underpads and healthcare hygiene packs in export cartons',
    moq: '40,000 pcs',
    containerLoad: '420,000 pcs / 40ft HQ',
    leadTime: '18–24 days',
    grades: ['Institutional Bulk', 'OEM Private Label'],
    certifications: ['ISO 13485:2016', 'CE Class I Medical', 'US FDA 510(k) Exempt'],
    specs: [
      { label: 'Surface Sheet', value: 'Hydrophilic Spunbond Non-Woven (Latex-Free)' },
      { label: 'Standard Dimensions', value: '60×60cm · 60×90cm · 75×90cm · 90×180cm' },
      { label: 'Absorption Rating', value: '900ml – 2,200ml Heavy Clinical Retention' },
      { label: 'Backsheet Barrier', value: 'Anti-Slip Waterproof PE or Bio-Compostable Film' },
      { label: 'Edge Sealing', value: '4-Side Heat-Sealed Leak Guard Channels' },
      { label: 'Carton Configuration', value: '4 Bags × 25 pcs (100 pcs / Double-Wall Export Carton)' },
    ],
    oemOptions: [
      'Custom GSM weight (45g to 120g) for tender specifications',
      'Hospital-specific UDI barcode & lot traceability printing',
      'Sterile or non-sterile cleanroom packing options',
    ],
  },
  {
    id: 'oem-private-label-program',
    sku: 'GH-OEM-900',
    name: 'Turnkey OEM & Private Label Export Kits',
    category: 'Feminine Care',
    hsCode: 'HS 9619.00 / 4818',
    summary:
      'End-to-end contract manufacturing for international retail chains and regional hygiene brands—from custom SAP formulation to port-ready master cartons.',
    image: null,
    imageAlt: 'Greeny Hygiene OEM engineering specification diagram',
    moq: '1 x 40ft HQ Mixed',
    containerLoad: 'Multi-SKU Consolidated Load',
    leadTime: '25–30 days (New Artwork)',
    grades: ['OEM Private Label'],
    certifications: ['ISO 9001:2015', 'ISO 13485:2016', 'SGS Pre-Shipment Inspected'],
    specs: [
      { label: 'Container Consolidation', value: 'Up to 4 Mixed SKUs per 40ft High Cube Container' },
      { label: 'Artwork & Die-Line Support', value: 'In-House Packaging Pre-Press & Compliance Review' },
      { label: 'Sample Dispatch', value: 'DHL / FedEx Air Express within 5 Business Days' },
      { label: 'Export Documentation', value: 'Commercial Invoice, Packing List, COO, FSC & COA' },
      { label: 'Supported Incoterms', value: 'FOB · CIF · CFR · EXW · DDP (Select Ports)' },
      { label: 'Inspection Protocol', value: 'AQL 2.5 Inline QC + Third-Party SGS / Intertek Ready' },
    ],
    oemOptions: [
      'Bespoke brand formulation & proprietary absorbency testing',
      'Multi-language regulatory compliance labeling (EU, GCC, FDA)',
      'Dedicated export account manager & vessel tracking updates',
    ],
  },
];

export interface CapabilityBento {
  index: string;
  title: string;
  metric: string;
  description: string;
  span: 'wide' | 'standard';
  details: string[];
}

export const MANUFACTURING_CAPABILITIES: CapabilityBento[] = [
  {
    index: '01.',
    title: 'Automated Cleanroom Production Lines',
    metric: '1.8B+ Units / Year',
    description:
      'High-speed servo-driven converting lines operating in ISO Class 8 cleanroom environments with automated vision inspection and zero-touch hygienic packing.',
    span: 'wide',
    details: [
      '14 dedicated lines across pads, pull-up diapers, spunlace wipes, and pulp rolls',
      'Inline metal detection, weight verification, and ultrasonic seam testing',
      'Batch-level raw material traceability from bale to sealed export carton',
    ],
  },
  {
    index: '02.',
    title: 'Private Label & OEM Engineering',
    metric: '21-Day Artwork Turnaround',
    description:
      'Tailored topsheet textures, absorbency GSM calibration, and multilingual retail packaging built to your market positioning.',
    span: 'standard',
    details: [
      'Custom die-lines and pre-press validation',
      'Flexible mixed-SKU 40ft HQ container loading',
    ],
  },
  {
    index: '03.',
    title: 'Sustainable Fiber & SAP Sourcing',
    metric: '100% TCF & FSC Pulp',
    description:
      'We eliminate harsh optical brighteners and elemental chlorine, pairing FSC-certified virgin bamboo and fluff pulp with biodegradable PLA bio-films.',
    span: 'standard',
    details: [
      'Elemental chlorine-free (ECF) and totally chlorine-free (TCF) grades',
      'Low-carbon kraft outer cartons with soy-based inks',
    ],
  },
  {
    index: '04.',
    title: 'Global Export & Port Logistics',
    metric: '28+ Destination Countries',
    description:
      'Complete export compliance covering Certificate of Origin, SGS pre-shipment inspection, phytosanitary certificates, and direct container dispatch.',
    span: 'wide',
    details: [
      'High-density bale and carton compression maximizing 40ft High Cube payload',
      'Seamless documentation for EU, UK, North America, GCC, and APAC customs',
      'Dedicated export desk supporting FOB, CIF, EXW, and DDP trade terms',
    ],
  },
];

export interface CertificationItem {
  code: string;
  scope: string;
  authority: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'ISO 9001:2015',
    scope: 'Quality Management Systems for Hygiene Manufacturing',
    authority: 'TUV / Accredited QMS',
  },
  {
    code: 'ISO 13485:2016',
    scope: 'Medical Devices & Clinical Disposable Absorbent Pads',
    authority: 'Medical Quality Assurance',
  },
  {
    code: 'FSC Chain of Custody',
    scope: 'Responsibly Sourced Bamboo & Virgin Fluff Pulp',
    authority: 'Forest Stewardship Council',
  },
  {
    code: 'OEKO-TEX Standard 100',
    scope: 'Harmful-Substance-Free Skin-Contact Non-Wovens',
    authority: 'Class I Baby & Sensitive Skin',
  },
  {
    code: 'CE & US FDA Registered',
    scope: 'Class I Medical Disposables & Feminine Care Export',
    authority: 'EU MDR & FDA Establishment',
  },
];

export interface ExportCorridor {
  region: string;
  keyPorts: string;
  incoterms: string;
  transitWindow: string;
  primaryLines: string;
}

export const EXPORT_CORRIDORS: ExportCorridor[] = [
  {
    region: 'Europe & United Kingdom',
    keyPorts: 'Rotterdam · Hamburg · Felixstowe',
    incoterms: 'FOB / CIF / DDP',
    transitWindow: '22–28 days sea',
    primaryLines: 'Bamboo Pads, FSC Tissue, Compostable Wipes',
  },
  {
    region: 'North America',
    keyPorts: 'Los Angeles · Savannah · Vancouver',
    incoterms: 'FOB / CIF',
    transitWindow: '26–32 days sea',
    primaryLines: 'OEM Private Label Diapers & Bamboo Pads',
  },
  {
    region: 'Middle East & GCC',
    keyPorts: 'Jebel Ali · Jeddah · Dammam',
    incoterms: 'CIF / CFR / FOB',
    transitWindow: '10–14 days sea',
    primaryLines: 'Hospital Underpads, Pull-Up Pants, Wet Wipes',
  },
  {
    region: 'APAC & Oceania',
    keyPorts: 'Singapore · Sydney · Auckland',
    incoterms: 'FOB / CIF',
    transitWindow: '12–18 days sea',
    primaryLines: 'Tree-Free Bamboo Tissue & Retail Feminine Care',
  },
];
