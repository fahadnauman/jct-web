import type { BrandThemeId } from "@/components/providers/BrandThemeProvider";
import type { Bilingual } from "@/lib/i18n";

export type BrandFilter =
  | "All"
  | "Jotun"
  | "Hempel"
  | "Sigma"
  | "Chemicals"
  | "Hardware";

export type CategoryFilter =
  | "All"
  | "Protective"
  | "Architectural"
  | "Waterproofing"
  | "Supplies";

export type HeroSlide = {
  id: string;
  themeId: BrandThemeId;
  brandFilter: Exclude<BrandFilter, "All">;
  brandTag: Bilingual;
  brandTagCompact: Bilingual;
  title: Bilingual;
  titleCompact: Bilingual;
  sub: Bilingual;
  img: string;
  peekName: Bilingual;
  peekImg: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "jotun",
    themeId: "jotun",
    brandFilter: "Jotun",
    brandTag: {
      en: "JOTUN PROTECTIVE • ISO 12944 C5-M",
      ar: "جوتن للحماية • ISO 12944 C5-M",
    },
    brandTagCompact: {
      en: "JOTUN PROTECTIVE • ISO 12944",
      ar: "جوتن للحماية • ISO 12944",
    },
    title: {
      en: "One Stop For All Your Construction Needs",
      ar: "وجهتك الشاملة لجميع احتياجات البناء والطلاء",
    },
    titleCompact: {
      en: "One Stop For All Your Construction Needs",
      ar: "وجهتك الشاملة لجميع احتياجات البناء",
    },
    sub: {
      en: "Authorized B2B distributor of Jotun, Hempel, Sigma, and specialized construction chemicals across Saudi Arabia's Eastern Province.",
      ar: "موزع معتمد لدهانات جوتن وهمبل وسيجما والكيماويات الإنشائية في المنطقة الشرقية.",
    },
    img: "/images/jotun-pail.png",
    peekName: { en: "Hempel Marine", ar: "همبل البحرية" },
    peekImg: "/images/hempel-drum.png",
  },
  {
    id: "hempel",
    themeId: "hempel",
    brandFilter: "Hempel",
    brandTag: {
      en: "HEMPEL MARINE • HEMPADUR 200L",
      ar: "همبل البحرية • هيمبادور ٢٠٠ لتر",
    },
    brandTagCompact: {
      en: "HEMPEL MARINE • 200L DRUM",
      ar: "همبل البحرية • ٢٠٠ لتر",
    },
    title: {
      en: "Offshore & Marine Epoxy Engineered to Last",
      ar: "حماية بحرية ومنصات نفطية بأعلى المعايير",
    },
    titleCompact: {
      en: "Offshore & Marine Epoxy Systems",
      ar: "أنظمة إيبوكسي بحرية ومنصات",
    },
    sub: {
      en: "Heavy-duty splash-zone epoxies and hull coatings stocked at our Jabal Hub Trading Co. branch in Jubail.",
      ar: "إيبوكسي عالي التحمل ودهانات بحرية متوفرة في فرع شركة جبل هب بالجبيل.",
    },
    img: "/images/hempel-drum.png",
    peekName: { en: "Sigma Industrial", ar: "سيجما الصناعية" },
    peekImg: "/images/sigma-strip.png",
  },
  {
    id: "sigma",
    themeId: "sigma",
    brandFilter: "Sigma",
    brandTag: {
      en: "SIGMA INDUSTRIAL • SIGMACOVER 456",
      ar: "سيجما الصناعية • سيجما كوفر ٤٥٦",
    },
    brandTagCompact: {
      en: "SIGMA INDUSTRIAL • 456 EPOXY",
      ar: "سيجما الصناعية • ٤٥٦ إيبوكسي",
    },
    title: {
      en: "Precision Tank Linings & Petrochemical Epoxy",
      ar: "بطانات خزانات دقيقة وإيبوكسي البتروكيماويات",
    },
    titleCompact: {
      en: "Petrochemical Tank Linings",
      ar: "بطانات خزانات البتروكيماويات",
    },
    sub: {
      en: "High-build chemical-resistant systems and heat-resistant finishes tailored for Eastern Province plants.",
      ar: "أنظمة طلاء مقاومة للكيماويات والحرارة العالية لمصانع المنطقة الشرقية.",
    },
    img: "/images/sigma-strip.png",
    peekName: {
      en: "Waterproofing & Chemicals",
      ar: "العزل المائي والكيماويات",
    },
    peekImg: "/images/waterproofing-chem.png",
  },
  {
    id: "chemicals",
    themeId: "chemicals",
    brandFilter: "Chemicals",
    brandTag: {
      en: "WATERPROOFING & CHEMICALS • BITUMAT",
      ar: "العزل والكيماويات • بيتومات وإيزوماكس",
    },
    brandTagCompact: {
      en: "WATERPROOFING • BITUMAT",
      ar: "العزل المائي • بيتومات",
    },
    title: {
      en: "Complete Waterproofing & Site Chemicals",
      ar: "حلول متكاملة للعزل المائي والكيماويات الإنشائية",
    },
    titleCompact: {
      en: "Waterproofing & Site Chemicals",
      ar: "حلول العزل والكيماويات الإنشائية",
    },
    sub: {
      en: "Bitumat membranes, Izomaks coatings, Delmon, Sandfix D41, Fevicol, Pattex, and WD-40 ready for dispatch.",
      ar: "لفائف بيتومات، إيزوماكس، دلمون، ساندفيكس D41، فيفيكول، باتكس و WD-40.",
    },
    img: "/images/waterproofing-chem.png",
    peekName: { en: "Jotun Protective", ar: "جوتن للحماية" },
    peekImg: "/images/jotun-pail.png",
  },
];

export type FanDeckDivision = {
  id: string;
  themeId: BrandThemeId;
  slot: string;
  code: string;
  brandFilter: Exclude<BrandFilter, "All">;
  title: Bilingual;
  compactTitle: Bilingual;
  desc: Bilingual;
  swatchHex: string;
  inkHex: string;
  accentHex: string;
  hasBorder?: boolean;
  chipTones: [string, string, string];
  keySpecs: string[];
  authorizedBrands: string[];
  img: string;
};

export const fanDeckDivisions: FanDeckDivision[] = [
  {
    id: "jotun",
    themeId: "jotun",
    slot: "01",
    code: "JCT-01-TRQ",
    brandFilter: "Jotun",
    title: { en: "Jotun Paints", ar: "دهانات جوتن" },
    compactTitle: { en: "Jotun", ar: "جوتن" },
    desc: {
      en: "Protective epoxy primers, intumescent fireproofing, and architectural Fenomastic & Jotashield tinting across Jubail & Dammam.",
      ar: "أساسات إيبوكسي وقائية، دهانات مقاومة للحريق، ومركز تلوين فينوماستيك وجوتاشيلد في الجبيل والدمام.",
    },
    swatchHex: "#009E8E",
    inkHex: "#0A0A0A",
    accentHex: "#0A0A0A",
    chipTones: ["#006B60", "#009E8E", "#E6F7F5"],
    keySpecs: ["ISO 12944 C5-M", "MultiColor Centre", "Fireproofing & Epoxy"],
    authorizedBrands: [
      "Jotamastic 90",
      "Fenomastic Lux",
      "Jotashield",
      "Hardtop XP",
    ],
    img: "/images/jotun-pail.png",
  },
  {
    id: "hempel",
    themeId: "hempel",
    slot: "02",
    code: "JCT-02-YLW",
    brandFilter: "Hempel",
    title: { en: "Hempel Coatings", ar: "دهانات همبل" },
    compactTitle: { en: "Hempel", ar: "همبل" },
    desc: {
      en: "Marine hull antifouling, offshore splash-zone systems, and high-build Hempadur epoxies stocked at Jabal Hub Trading Co.",
      ar: "طلاءات بحرية مضادة للحشف، أنظمة المنصات النفطية، وإيبوكسي هيمبادور عالي السماكة في شركة جبل هب.",
    },
    swatchHex: "#FACC15",
    inkHex: "#0A0A0A",
    accentHex: "#0A0A0A",
    chipTones: ["#CA8A04", "#FACC15", "#FEF9C3"],
    keySpecs: ["NORSOK M-501", "Offshore Splash-Zone", "20L & 200L Drums"],
    authorizedBrands: [
      "Hempadur 45880",
      "Hempaguard",
      "Hempathane",
      "Jabal Hub Stock",
    ],
    img: "/images/hempel-drum.png",
  },
  {
    id: "sigma",
    themeId: "sigma",
    slot: "03",
    code: "JCT-03-CRB",
    brandFilter: "Sigma",
    title: { en: "Sigma Paints", ar: "دهانات سيجما" },
    compactTitle: { en: "Sigma", ar: "سيجما" },
    desc: {
      en: "Petrochemical tank linings, Sigmacover epoxies, and heat-resistant industrial coatings engineered for process plants.",
      ar: "بطانات خزانات البتروكيماويات، إيبوكسي سيجما كوفر، وطلاءات مقاومة للحرارة العالية للمصانع.",
    },
    swatchHex: "#0A0A0A",
    inkHex: "#FFFFFF",
    accentHex: "#009E8E",
    chipTones: ["#0A0A0A", "#262626", "#009E8E"],
    keySpecs: ["ASTM D4541", "Tank Linings", "Up to 600°C Heat-Resist"],
    authorizedBrands: [
      "SigmaCover 456",
      "SigmaGuard CSF",
      "SigmaTherm",
      "PPG Industrial",
    ],
    img: "/images/sigma-strip.png",
  },
  {
    id: "chemicals",
    themeId: "chemicals",
    slot: "04",
    code: "JCT-04-WHT",
    brandFilter: "Chemicals",
    title: {
      en: "Waterproofing & Chemicals",
      ar: "العزل المائي والكيماويات",
    },
    compactTitle: { en: "Chemicals", ar: "الكيماويات" },
    desc: {
      en: "Complete waterproofing membranes, elastomeric roof coatings, concrete primers, industrial adhesives, and maintenance sprays.",
      ar: "لفائف عزل مائي، طلاءات أسطح مطاطية، مواد تأسيس خرسانية، لواصق صناعية وبخاخات صيانة.",
    },
    swatchHex: "#0F5257",
    inkHex: "#FFFFFF",
    accentHex: "#FACC15",
    chipTones: ["#0A3B3F", "#0F5257", "#FACC15"],
    keySpecs: ["4mm APP Membranes", "UV Roof Coatings", "Industrial Adhesives"],
    authorizedBrands: [
      "Bitumat",
      "Izomaks",
      "Delmon",
      "Sandfix D41",
      "Fevicol",
      "Pattex",
      "WD-40",
    ],
    img: "/images/waterproofing-chem.png",
  },
  {
    id: "hardware",
    themeId: "hardware",
    slot: "05",
    code: "JCT-05-IND",
    brandFilter: "Hardware",
    title: {
      en: "Hardware & Supplies",
      ar: "العدد والمستلزمات الصناعية",
    },
    compactTitle: { en: "Hardware", ar: "العدد الصناعية" },
    desc: {
      en: "Heavy-duty rollers, airless spray tips, abrasives, masking tapes, and contractor PPE ready for same-day site dispatch.",
      ar: "رولات دهان احترافية، فوهات رش، مواد صنفرة، أشرطة تغطية ومعدات السلامة للمقاولين جاهزة للتوريد.",
    },
    swatchHex: "#F4F6F6",
    inkHex: "#0A0A0A",
    accentHex: "#0A0A0A",
    hasBorder: true,
    chipTones: ["#0A0A0A", "#FACC15", "#D1D5DB"],
    keySpecs: ["Airless Spray Gear", "Heavy-Duty Rollers", "Contractor PPE"],
    authorizedBrands: [
      "Pro Rollers",
      "Airless Spray Tips",
      "Abrasives & Tape",
      "Safety PPE",
    ],
    img: "/images/hardware-supplies.png",
  },
];

export type CatalogProduct = {
  id: string;
  brand: Exclude<BrandFilter, "All">;
  category: Exclude<CategoryFilter, "All">;
  name: Bilingual;
  compactName: Bilingual;
  pack: string;
  spec: string;
  desc: Bilingual;
  img: string;
};

export const products: CatalogProduct[] = [
  {
    id: "jotun-mastic-90",
    brand: "Jotun",
    category: "Protective",
    name: { en: "Jotamastic 90 Epoxy Primer", ar: "جوتاماستيك ٩٠ أساس إيبوكسي" },
    compactName: { en: "Jotamastic 90", ar: "جوتاماستيك ٩٠" },
    pack: "20L Set",
    spec: "80% Solids • ISO 12944 C5",
    desc: {
      en: "Surface-tolerant, high-solids epoxy mastic for structural steel and maintenance.",
      ar: "إيبوكسي عالي المواد الصلبة لحماية الهياكل الفولاذية.",
    },
    img: "/images/jotun-pail.png",
  },
  {
    id: "jotun-fenomastic",
    brand: "Jotun",
    category: "Architectural",
    name: { en: "Fenomastic Wonderwall Lux", ar: "فينوماستيك وندروول لوكس" },
    compactName: { en: "Fenomastic Lux", ar: "فينوماستيك لوكس" },
    pack: "18L Pail",
    spec: "Low VOC • Matte Finish",
    desc: {
      en: "Washable interior architectural emulsion tinted via Jubail MultiColor Centre.",
      ar: "دهان معماري داخلي قابل للغسل بالتلوين الفوري.",
    },
    img: "/images/jotun-fenomastic.png",
  },
  {
    id: "hempel-45880",
    brand: "Hempel",
    category: "Protective",
    name: { en: "Hempadur Mastic 45880", ar: "هيمبادور ماستيك ٤٥٨٨٠" },
    compactName: { en: "Hempadur 45880", ar: "هيمبادور ٤٥٨٨٠" },
    pack: "20L / 200L Drum",
    spec: "Marine & Offshore Grade",
    desc: {
      en: "Self-priming polyamide adduct-cured epoxy for harsh coastal and marine assets.",
      ar: "إيبوكسي ذاتي الأساس مقاوم للبيئات البحرية.",
    },
    img: "/images/hempel-drum.png",
  },
  {
    id: "sigma-cover-456",
    brand: "Sigma",
    category: "Protective",
    name: { en: "SigmaCover 456 Epoxy", ar: "سيجما كوفر ٤٥٦ إيبوكسي" },
    compactName: { en: "SigmaCover 456", ar: "سيجما كوفر ٤٥٦" },
    pack: "20L Set",
    spec: "ASTM D4541 • Heavy Duty",
    desc: {
      en: "General-purpose epoxy build coat for petrochemical piping and steelwork.",
      ar: "طلاء إيبوكسي عالي التحمل لأنابيب البتروكيماويات.",
    },
    img: "/images/sigma-strip.png",
  },
  {
    id: "bitumat-izomaks",
    brand: "Chemicals",
    category: "Waterproofing",
    name: { en: "Bitumat & Izomaks Shield", ar: "عازل بيتومات وإيزوماكس المائي" },
    compactName: { en: "Bitumat & Izomaks", ar: "بيتومات وإيزوماكس" },
    pack: "10m Roll / 20kg",
    spec: "4mm APP • UV Resistant",
    desc: {
      en: "Torch-applied waterproofing membrane and elastomeric roof coating systems.",
      ar: "لفائف عزل مائي بيتومينية وطلاءات مطاطية.",
    },
    img: "/images/waterproofing-chem.png",
  },
  {
    id: "sandfix-fevicol-wd40",
    brand: "Hardware",
    category: "Supplies",
    name: {
      en: "Sandfix D41, Pattex & WD-40 Kit",
      ar: "ساندفيكس D41 وباتكس و WD-40",
    },
    compactName: { en: "Sandfix D41 & WD-40", ar: "ساندفيكس و WD-40" },
    pack: "Bulk / Case",
    spec: "Industrial Consumables",
    desc: {
      en: "Delmon, Fevicol, Pattex adhesives, WD-40 maintenance sprays, and pro rollers.",
      ar: "لواصق دلمون وفيفيكول وباتكس وبخاخات WD-40.",
    },
    img: "/images/hardware-supplies.png",
  },
];

export type BranchCity = "all" | "jubail" | "dammam";

export type Branch = {
  id: string;
  city: "jubail" | "dammam" | "eastern";
  cityLabel: Bilingual;
  name: Bilingual;
  compactName: Bilingual;
  street: Bilingual;
  phone: string;
  phoneDisplay: string;
  wa: string;
  mapUrl: string;
};

export const branches: Branch[] = [
  {
    id: "jubail-main",
    city: "jubail",
    cityLabel: { en: "AL-JUBAIL", ar: "الجبيل" },
    name: {
      en: "Jubail Main — Hardware & Jotun MultiColor Centre",
      ar: "الجبيل الرئيسي — العدد ومركز جوتن متعدد الألوان",
    },
    compactName: {
      en: "Jubail Main — Hardware & Jotun",
      ar: "الجبيل الرئيسي — العدد وجوتن",
    },
    street: {
      en: "PO Box 1461, Al-Jabal Street, Al-Jubail 35514",
      ar: "ص.ب ١٤٦١، شارع الجبل، الجبيل ٣٥٥١٤",
    },
    phone: "+966133614748",
    phoneDisplay: "+966-13-3614748 / 3623251",
    wa: "966500000001",
    mapUrl:
      "https://maps.google.com/?q=Al+Jabal+Street+Al+Jubail+35514+Saudi+Arabia",
  },
  {
    id: "dammam-jotun",
    city: "dammam",
    cityLabel: { en: "DAMMAM", ar: "الدمام" },
    name: {
      en: "Dammam Branch — Jotun Paints",
      ar: "فرع الدمام — دهانات جوتن",
    },
    compactName: {
      en: "Dammam Branch — Jotun Paints",
      ar: "فرع الدمام — دهانات جوتن",
    },
    street: {
      en: "Near Novotel Business Park, Opposite Starbucks, 1st Industrial City, Dammam",
      ar: "بالقرب من نوفوتيل بزنس بارك، مقابل ستاربكس، المدينة الصناعية الأولى، الدمام",
    },
    phone: "+966138470002",
    phoneDisplay: "+966-13-8470002",
    wa: "966500000002",
    mapUrl:
      "https://maps.google.com/?q=Novotel+Business+Park+1st+Industrial+City+Dammam+Saudi+Arabia",
  },
  {
    id: "hempel-jubail",
    city: "jubail",
    cityLabel: { en: "AL-JUBAIL", ar: "الجبيل" },
    name: {
      en: "Hempel Paints Branch — Jabal Hub Trading Co.",
      ar: "فرع دهانات همبل — شركة جبل هب للتجارة",
    },
    compactName: {
      en: "Hempel — Jabal Hub Trading Co.",
      ar: "همبل — شركة جبل هب",
    },
    street: { en: "Al-Jabal Street, Jubail", ar: "شارع الجبل، الجبيل" },
    phone: "+966133620003",
    phoneDisplay: "+966-13-3620003",
    wa: "966500000003",
    mapUrl: "https://maps.google.com/?q=Al+Jabal+Street+Jubail+Saudi+Arabia",
  },
  {
    id: "sigma-ep",
    city: "eastern",
    cityLabel: { en: "EASTERN PROVINCE", ar: "المنطقة الشرقية" },
    name: { en: "Sigma Paints Branch", ar: "فرع دهانات سيجما" },
    compactName: { en: "Sigma Paints Branch", ar: "فرع دهانات سيجما" },
    street: {
      en: "Eastern Province, Saudi Arabia",
      ar: "المنطقة الشرقية، المملكة العربية السعودية",
    },
    phone: "+966133620004",
    phoneDisplay: "+966-13-3620004",
    wa: "966500000004",
    mapUrl:
      "https://maps.google.com/?q=Jubail+Eastern+Province+Saudi+Arabia",
  },
];
