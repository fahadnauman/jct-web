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
  brandFilter: Exclude<BrandFilter, "All">;
  brandTag: Bilingual;
  brandTagCompact: Bilingual;
  title: Bilingual;
  titleCompact: Bilingual;
  sub: Bilingual;
  img: string;
  canvasBg: string;
  canvasInk: string;
  peekBg: string;
  peekInk: string;
  isDark: boolean;
  peekName: Bilingual;
  peekImg: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "jotun",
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
    canvasBg: "#F2FBF9",
    canvasInk: "#0A0A0A",
    peekBg: "#009E8E",
    peekInk: "#0A0A0A",
    isDark: false,
    peekName: { en: "Hempel Marine", ar: "همبل البحرية" },
    peekImg: "/images/hempel-drum.png",
  },
  {
    id: "hempel",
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
    canvasBg: "#FEFCE8",
    canvasInk: "#0A0A0A",
    peekBg: "#0A0A0A",
    peekInk: "#FFFFFF",
    isDark: false,
    peekName: { en: "Sigma Industrial", ar: "سيجما الصناعية" },
    peekImg: "/images/sigma-strip.png",
  },
  {
    id: "sigma",
    brandFilter: "Sigma",
    brandTag: {
      en: "SIGMA COATINGS • SIGMACOVER 456",
      ar: "دهانات سيجما • سيجما كوفر ٤٥٦",
    },
    brandTagCompact: {
      en: "SIGMA COATINGS • 456 EPOXY",
      ar: "دهانات سيجما • ٤٥٦ إيبوكسي",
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
    canvasBg: "#F4F6F6",
    canvasInk: "#0A0A0A",
    peekBg: "#FACC15",
    peekInk: "#0A0A0A",
    isDark: false,
    peekName: { en: "Waterproofing", ar: "العزل المائي" },
    peekImg: "/images/waterproofing-chem.png",
  },
  {
    id: "chemicals",
    brandFilter: "Chemicals",
    brandTag: {
      en: "WATERPROOFING • BITUMAT & IZOMAKS",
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
    canvasBg: "#0A0A0A",
    canvasInk: "#FFFFFF",
    peekBg: "#009E8E",
    peekInk: "#0A0A0A",
    isDark: true,
    peekName: { en: "Jotun Protective", ar: "جوتن للحماية" },
    peekImg: "/images/jotun-pail.png",
  },
];

export type RollerDivision = {
  id: string;
  code: string;
  compactCode: string;
  brandFilter: Exclude<BrandFilter, "All">;
  title: Bilingual;
  compactTitle: Bilingual;
  desc: Bilingual;
  cta: Bilingual;
  img: string;
  isPngAlpha?: boolean;
  stripBg: string;
  stripInk: string;
  eyebrowColor?: string;
  hasBorder?: boolean;
  buttonVariant: "dark" | "turquoise";
  rollerColor: string;
  rollerHighlight: string;
  rollerShadow: string;
  handleColor: string;
  wireColor: string;
};

export const rollerDivisions: RollerDivision[] = [
  {
    id: "jotun",
    code: "01 • MULTICOLOR CENTRE",
    compactCode: "01 • JOTUN",
    brandFilter: "Jotun",
    title: { en: "Jotun Paints", ar: "دهانات جوتن" },
    compactTitle: { en: "Jotun Paints", ar: "دهانات جوتن" },
    desc: {
      en: "Protective epoxy primers, intumescent fireproofing, and Fenomastic architectural tinting.",
      ar: "أساسات إيبوكسي وقائية، دهانات مقاومة للحريق، ومركز تلوين فينوماستيك.",
    },
    cta: { en: "Filter Jotun Catalog", ar: "تصفية جوتن" },
    img: "/images/jotun-pail.png",
    stripBg: "#009E8E",
    stripInk: "#0A0A0A",
    buttonVariant: "dark",
    rollerColor: "#009E8E",
    rollerHighlight: "#33B5A7",
    rollerShadow: "#006B60",
    handleColor: "#0A0A0A",
    wireColor: "#52525B",
  },
  {
    id: "hempel",
    code: "02 • JABAL HUB TRADING",
    compactCode: "02 • HEMPEL",
    brandFilter: "Hempel",
    title: { en: "Hempel Coatings", ar: "دهانات همبل" },
    compactTitle: { en: "Hempel Marine", ar: "همبل البحرية" },
    desc: {
      en: "Marine hull antifouling, offshore splash-zone systems, and Hempadur epoxies.",
      ar: "طلاءات بحرية ومنصات نفطية وإيبوكسي هيمبادور عالي السماكة.",
    },
    cta: { en: "Filter Hempel Catalog", ar: "تصفية همبل" },
    img: "/images/hempel-drum.png",
    stripBg: "#FACC15",
    stripInk: "#0A0A0A",
    buttonVariant: "dark",
    rollerColor: "#FACC15",
    rollerHighlight: "#FDE047",
    rollerShadow: "#CA8A04",
    handleColor: "#0A0A0A",
    wireColor: "#52525B",
  },
  {
    id: "sigma",
    code: "03 • PPG / SIGMA",
    compactCode: "03 • SIGMA",
    brandFilter: "Sigma",
    title: { en: "Sigma Paints", ar: "دهانات سيجما" },
    compactTitle: { en: "Sigma Paints", ar: "دهانات سيجما" },
    desc: {
      en: "Petrochemical tank linings, Sigmacover epoxies, and heat-resistant finishes.",
      ar: "بطانات خزانات البتروكيماويات وإيبوكسي مقاوم للحرارة.",
    },
    cta: { en: "Filter Sigma Catalog", ar: "تصفية سيجما" },
    img: "/images/sigma-strip.png",
    isPngAlpha: true,
    stripBg: "#0A0A0A",
    stripInk: "#FFFFFF",
    eyebrowColor: "#FACC15",
    buttonVariant: "turquoise",
    rollerColor: "#171717",
    rollerHighlight: "#404040",
    rollerShadow: "#000000",
    handleColor: "#009E8E",
    wireColor: "#71717A",
  },
  {
    id: "chemicals",
    code: "04 • CHEM & HARDWARE",
    compactCode: "04 • CHEM",
    brandFilter: "Chemicals",
    title: { en: "Waterproofing & Hardware", ar: "الكيماويات والعدد" },
    compactTitle: { en: "Chem & Tools", ar: "كيماويات وعدد" },
    desc: {
      en: "Bitumat, Izomaks, Delmon, Sandfix D41, Fevicol, Pattex, WD-40 & pro hardware.",
      ar: "بيتومات، إيزوماكس، دلمون، ساندفيكس D41، فيفيكول، باتكس و WD-40.",
    },
    cta: { en: "Filter Chem & Tools", ar: "تصفية الكيماويات" },
    img: "/images/waterproofing-chem.png",
    stripBg: "#FFFFFF",
    stripInk: "#0A0A0A",
    eyebrowColor: "#007A6E",
    hasBorder: true,
    buttonVariant: "dark",
    rollerColor: "#FFFFFF",
    rollerHighlight: "#FFFFFF",
    rollerShadow: "#E5E5E5",
    handleColor: "#0A0A0A",
    wireColor: "#52525B",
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

export type BranchAura = {
  primary: string;
  secondary: string;
  glowRgba: string;
  badgeBg: string;
  badgeInk: string;
  barColor: string;
};

export type BranchSpec = {
  label: Bilingual;
  value: number;
  note: Bilingual;
};

export type Branch = {
  id: string;
  slotCode: string;
  rosterTitle: Bilingual;
  rosterSubtitle: Bilingual;
  specialty: Bilingual;
  name: Bilingual;
  compactName: Bilingual;
  street: Bilingual;
  phone: string;
  wa: string;
  mapUrl: string;
  img: string;
  aura: BranchAura;
  specs: BranchSpec[];
};

export const branches: Branch[] = [
  {
    id: "jubail-main",
    slotCode: "01",
    rosterTitle: { en: "JUBAIL MAIN", ar: "الجبيل الرئيسي" },
    rosterSubtitle: {
      en: "Hardware & Jotun MultiColor Centre",
      ar: "العدد ومركز جوتن متعدد الألوان",
    },
    specialty: {
      en: "JOTUN MULTICOLOR • HARDWARE HUB",
      ar: "مركز جوتن متعدد الألوان • العدد الصناعية",
    },
    name: {
      en: "Jubail Main — Hardware & Jotun MultiColor Centre",
      ar: "الجبيل الرئيسي — العدد ومركز جوتن متعدد الألوان",
    },
    compactName: {
      en: "Jubail Main — Hardware & Jotun",
      ar: "الجبيل الرئيسي — العدد وجوتن",
    },
    street: { en: "Al-Jabal Street, Jubail", ar: "شارع الجبل، الجبيل" },
    phone: "+966133620001",
    wa: "966500000001",
    mapUrl: "https://maps.google.com/?q=Al+Jabal+Street+Jubail+Saudi+Arabia",
    img: "/images/jotun-pail.png",
    aura: {
      primary: "#009E8E",
      secondary: "#33B5A7",
      glowRgba: "rgba(0, 158, 142, 0.32)",
      badgeBg: "#009E8E",
      badgeInk: "#0A0A0A",
      barColor: "#009E8E",
    },
    specs: [
      {
        label: { en: "Tinting Capacity", ar: "قدرة التلوين الفوري" },
        value: 98,
        note: { en: "MultiColor Pro", ar: "تلوين فوري" },
      },
      {
        label: { en: "Stock Readiness", ar: "جاهزية المخزون" },
        value: 96,
        note: { en: "Same-Day Dispatch", ar: "توريد فوري" },
      },
      {
        label: { en: "Hardware & PPE", ar: "العدد ومعدات السلامة" },
        value: 95,
        note: { en: "Full Contractor Kit", ar: "مستلزمات متكاملة" },
      },
    ],
  },
  {
    id: "dammam-jotun",
    slotCode: "02",
    rosterTitle: { en: "DAMMAM BRANCH", ar: "فرع الدمام" },
    rosterSubtitle: {
      en: "Jotun Paints 1st Industrial City",
      ar: "دهانات جوتن — المدينة الصناعية الأولى",
    },
    specialty: {
      en: "JOTUN INDUSTRIAL • 1ST INDUSTRIAL CITY",
      ar: "دهانات جوتن • المدينة الصناعية الأولى",
    },
    name: {
      en: "Dammam Branch — Jotun Paints",
      ar: "فرع الدمام — دهانات جوتن",
    },
    compactName: {
      en: "Dammam Branch — Jotun Paints",
      ar: "فرع الدمام — دهانات جوتن",
    },
    street: {
      en: "1st Industrial City, Dammam",
      ar: "المدينة الصناعية الأولى، الدمام",
    },
    phone: "+966138470002",
    wa: "966500000002",
    mapUrl: "https://maps.google.com/?q=1st+Industrial+City+Dammam+Saudi+Arabia",
    img: "/images/jotun-fenomastic.png",
    aura: {
      primary: "#FACC15",
      secondary: "#FDE047",
      glowRgba: "rgba(250, 204, 21, 0.28)",
      badgeBg: "#FACC15",
      badgeInk: "#0A0A0A",
      barColor: "#FACC15",
    },
    specs: [
      {
        label: { en: "Industrial Epoxy", ar: "إيبوكسي صناعي" },
        value: 95,
        note: { en: "ISO 12944 C5-M", ar: "مواصفة C5-M" },
      },
      {
        label: { en: "Bulk Turnaround", ar: "توريد المشاريع الكبرى" },
        value: 94,
        note: { en: "1st Industrial Hub", ar: "دعم المصانع" },
      },
      {
        label: { en: "Color Matching", ar: "مطابقة الألوان" },
        value: 97,
        note: { en: "RAL & Fenomastic", ar: "ألوان RAL وفينوماستيك" },
      },
    ],
  },
  {
    id: "hempel-jubail",
    slotCode: "03",
    rosterTitle: { en: "HEMPEL BRANCH", ar: "فرع همبل" },
    rosterSubtitle: {
      en: "Jabal Hub Trading Co.",
      ar: "شركة جبل هب للتجارة",
    },
    specialty: {
      en: "HEMPEL MARINE • JABAL HUB TRADING CO.",
      ar: "همبل البحرية • شركة جبل هب للتجارة",
    },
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
    wa: "966500000003",
    mapUrl: "https://maps.google.com/?q=Al+Jabal+Street+Jubail+Saudi+Arabia",
    img: "/images/hempel-drum.png",
    aura: {
      primary: "#009E8E",
      secondary: "#1C1C1C",
      glowRgba: "rgba(0, 158, 142, 0.26)",
      badgeBg: "#1C1C1C",
      badgeInk: "#009E8E",
      barColor: "#009E8E",
    },
    specs: [
      {
        label: { en: "Marine & Splash-Zone", ar: "حماية بحرية ومنصات" },
        value: 99,
        note: { en: "NORSOK M-501", ar: "معيار NORSOK" },
      },
      {
        label: { en: "200L Drum Inventory", ar: "مخزون براميل ٢٠٠ لتر" },
        value: 93,
        note: { en: "Hempadur Stock", ar: "هيمبادور جاهز" },
      },
      {
        label: { en: "Technical Counter", ar: "الدعم الفني المباشر" },
        value: 95,
        note: { en: "Offshore Spec", ar: "مواصفات بحرية" },
      },
    ],
  },
  {
    id: "sigma-ep",
    slotCode: "04",
    rosterTitle: { en: "SIGMA BRANCH", ar: "فرع سيجما" },
    rosterSubtitle: {
      en: "Eastern Province Industrial",
      ar: "المنطقة الشرقية الصناعية",
    },
    specialty: {
      en: "PPG / SIGMA • PETROCHEMICAL LININGS",
      ar: "سيجما • بطانات البتروكيماويات",
    },
    name: { en: "Sigma Paints Branch", ar: "فرع دهانات سيجما" },
    compactName: { en: "Sigma Paints Branch", ar: "فرع دهانات سيجما" },
    street: {
      en: "Eastern Province, KSA",
      ar: "المنطقة الشرقية، المملكة العربية السعودية",
    },
    phone: "+966133620004",
    wa: "966500000004",
    mapUrl: "https://maps.google.com/?q=Jubail+Eastern+Province+Saudi+Arabia",
    img: "/images/sigma-strip.png",
    aura: {
      primary: "#FFFFFF",
      secondary: "#FACC15",
      glowRgba: "rgba(255, 255, 255, 0.22)",
      badgeBg: "#FFFFFF",
      badgeInk: "#0A0A0A",
      barColor: "#FACC15",
    },
    specs: [
      {
        label: { en: "Tank Lining Grade", ar: "بطانات الخزانات" },
        value: 97,
        note: { en: "Chemical Resistant", ar: "مقاومة كيماوية" },
      },
      {
        label: { en: "Heat Resistance", ar: "مقاومة الحرارة" },
        value: 96,
        note: { en: "Up to 600°C", ar: "حتى ٦٠٠°م" },
      },
      {
        label: { en: "Plant Dispatch", ar: "توريد المصانع" },
        value: 92,
        note: { en: "Eastern Province", ar: "المنطقة الشرقية" },
      },
    ],
  },
];
