export type Lang = "en" | "ar";

export type Bilingual = { en: string; ar: string };

export const BRANCH_CONTACTS = {
  "jubail-main": {
    phone: "+966133614748",
    whatsapp: "966133614748",
    address: {
      en: "PO Box 1461, Al-Jabal Street, Al-Jubail 35514",
      ar: "ص.ب ١٤٦١، شارع الجبل، الجبيل ٣٥٥١٤",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Al-Jabal+Street+Al-Jubail+35514+Saudi+Arabia",
  },
  "hempel-jubail": {
    phone: "+966133623251",
    whatsapp: "966133623251",
    address: {
      en: "Al-Jabal Street, Al-Jubail Industrial Corridor",
      ar: "شارع الجبل، الممر الصناعي بالجبيل",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jubail+Industrial+City+Saudi+Arabia",
  },
  "jotun-dammam": {
    phone: "+966133614748",
    whatsapp: "966133614748",
    address: {
      en: "Near Novotel Business Park, 1st Industrial City, Dammam",
      ar: "بالقرب من نوفوتيل، المدينة الصناعية الأولى، الدمام",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=1st+Industrial+City+Dammam+Saudi+Arabia",
  },
  "sigma-jubail": {
    phone: "+966133623251",
    whatsapp: "966133623251",
    address: {
      en: "Al-Jubail Commercial & Industrial Zone, Eastern Province",
      ar: "المنطقة التجارية والصناعية، الجبيل، المنطقة الشرقية",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Al-Jubail+Eastern+Province+Saudi+Arabia",
  },
} as const;

export const dictionary = {
  en: {
    brandShort: "Jubail Corp",
    brandFull: "Jubail Corporation Trading Co.",
    navCatalog: "Catalog",
    navBrands: "Brands",
    navLocations: "Locations",
    navQuote: "Quote",
    langToggle: "EN | العربية",
    langToggleAria: "Switch language between English and Arabic",
    menuLabel: "Menu",
    closeLabel: "Close",

    heroEyebrow: "CONSTRUCTION HARDWARE • PAINT FRANCHISES • KSA",
    heroHeadlineLead: "One Stop For All Your",
    heroHeadlineAccent: "Construction Needs",
    heroHeadlineLine1: "One Stop For All",
    heroHeadlineLine2: "Your Construction Needs",
    heroMotto: "“Either we have it or we can get it for you.”",
    heroStatementMuted:
      "Wholesale hardware, piping, and authorized Jotun, Hempel & Sigma coatings — ",
    heroStatementHighlight: "either we have it or we can get it for you.",
    heroCanvasAria:
      "Interactive 3D composition of organic JCT liquid paint wave and brushed-steel wholesale hardware",
    calloutPiping: "01 PIPING",
    calloutHandTools: "02 HAND TOOLS",
    calloutPower: "03 POWER",
    calloutFasteners: "04 FASTENERS",
    heroSub:
      "Premier construction hardware flagship and authorized industrial coatings franchise for Jotun, Hempel, and Sigma across Jubail and Dammam.",
    heroStageTag: "24/7 INTERACTIVE 3D STUDIO STAGE",
    heroStageHint: "Three.js / React Three Fiber canvas mounted next",
    heroPrimaryCta: "Explore Catalog",
    heroSecondaryCta: "4 Branches",

    // Section 2: About Us & Heritage
    aboutEyebrow: "ABOUT US • EST. 1422 HIJRI",
    aboutHeadingLead: "Built on hardware,",
    aboutHeadingAccent: "trusted across every surface.",
    aboutBody:
      "Founded in 1422 H in Al-Jubail, Jubail Corporation Trading Co. (JCT) pairs deep construction hardware inventories with authorized Jotun, Hempel, and Sigma coating centers across the Eastern Province.",
    aboutMilestone1Value: "1422 H",
    aboutMilestone1Label: "Established in Jubail",
    aboutMilestone2Value: "4",
    aboutMilestone2Label: "Dedicated Branches",
    aboutMilestone3Value: "12+ Yrs",
    aboutMilestone3Label: "Heat-Reflective Protection",
    aboutSpecsToggle: "Specifications",

    aboutCard1Num: "01",
    aboutCard1Badge: "CUSTOM SOURCING",
    aboutCard1Title: "We Truly Care",
    aboutCard1Quote: "“Either we have it or we can get it for you.”",
    aboutCard1Body:
      "Tailored B2B procurement that tracks down exact hardware, MEP, and coating specs fast.",
    aboutCard1Spec:
      "Direct mill & distributor network • Same-day BOQ matching • Urgent site dispatch across KSA",
    aboutCard1Cta: "Request Custom Sourcing",
    aboutCard1ImgAlt:
      "JCT technical specialist presenting architectural paint swatch decks and precision brass and steel fittings on a travertine counter",

    aboutCard2Num: "02",
    aboutCard2Badge: "EST. 1422 H",
    aboutCard2Title: "Experienced & Reliable",
    aboutCard2Body:
      "Over two decades serving Saudi contractors—evolving from a core Jubail hardware trading house into full-scale building materials, waterproofing, and MultiColor tinting.",
    aboutCard2Spec:
      "Bitumat & Izomaks waterproofing • Structural fasteners • Industrial MEP, adhesives & site tools",
    aboutCard2Cta: "Browse Supply Scope",
    aboutCard2ImgAlt:
      "Precision steel calipers, structural steel fasteners, and honed architectural travertine stone",

    aboutCard3Num: "03",
    aboutCard3Badge: "JOTUN",
    aboutCard3SubBadge: "MULTICOLOR",
    aboutCard3Title: "Authorized Jotun Partner",
    aboutCard3Body:
      "Official dealers of Jotun—delivering 12+ years of color performance with specialized heat-reflective coatings and on-site MultiColor tinting engineered for extreme Gulf heat.",
    aboutCard3Spec:
      "Jotashield Thermo-Reflective • Fenomastic interior finishes • Computerized RAL & NCS tinting",
    aboutCard3Cta: "Explore Jotun Studio",
    aboutCard3ImgAlt:
      "Sunlit modern Saudi luxury villa exterior finished in heat-reflective matte sand and architectural white",

    aboutCard4Num: "04",
    aboutCard4Badge1: "HEMPEL",
    aboutCard4Badge2: "SIGMA",
    aboutCard4Title: "Dedicated Franchise Branches",
    aboutCard4Body:
      "Home to Jabal Hub Trading Co. (authorized Hempel protective, marine & industrial coatings), alongside Sigma Jubail and Jotun Dammam.",
    aboutCard4Spec:
      "ISO 12944 protective epoxies • Marine & petrochemical tank linings • Jubail–Dammam corridor",
    aboutCard4Cta: "View 4 Branches",
    aboutCard4ImgAlt:
      "Modern coated coastal structural steel bridge spanning turquoise Arabian Gulf waters",

    // Interactive B2B Sourcing & Quote Drawer
    quoteDrawerEyebrow: "B2B PROCUREMENT & RFQ DESK",
    quoteDrawerTitle: "Request Sourcing or Quote",
    quoteDrawerSub:
      "Send your BOQ line items or hard-to-find specs. Our Jubail and Dammam technical counters respond promptly during KSA operating hours (06:30 – 20:30).",
    quoteCompanyLabel: "Company / Contractor Name",
    quoteCompanyPlaceholder: "e.g. Al-Sharqia Industrial Contracting Est.",
    quotePhoneLabel: "Phone / WhatsApp (+966)",
    quotePhonePlaceholder: "+966 5X XXX XXXX",
    quoteBranchLabel: "Preferred Branch",
    quoteBranchJubailMain: "Jubail Main",
    quoteBranchJotunDammam: "Jotun Dammam",
    quoteBranchHempelJubail: "Hempel Jubail (Jabal Hub)",
    quoteBranchSigmaJubail: "Sigma Jubail",
    quoteCategoryLabel: "Category",
    quoteCatHardware: "Hardware & Tools",
    quoteCatPaints: "Jotun / Hempel / Sigma Paints",
    quoteCatPiping: "Piping & Waterproofing",
    quoteCatCustom: "Custom “Get It For You” Sourcing",
    quoteNotesLabel: "Material List / Notes",
    quoteNotesPlaceholder:
      "List part numbers, coating system (DFT / RAL), pack sizes, or quantities needed...",
    quoteSubmitBtn: "Submit B2B Request",
    quoteWhatsAppBtn: "Send via Branch WhatsApp",
    quotePromiseNote: "“Either we have it or we can get it for you.”",
    quoteSuccessBadge: "RFQ LOGGED • TECHNICAL DESK READY",
    quoteSuccessTitle: "Request Received by JCT",
    quoteSuccessBody:
      "Your sourcing brief is queued for our counter specialists. Keep your reference ID handy or fast-track directly via branch WhatsApp.",
    quoteRefLabel: "REFERENCE ID",
    quoteSummaryBranch: "ASSIGNED HUB",
    quoteSummaryCategory: "PROCUREMENT TRACK",
    quoteNewRequestBtn: "Submit Another Request",
    quoteDoneBtn: "Return to Page",

    // Section 3: Core Pillars (Stitch Product Pillars)
    pillarsEyebrow: "CORE DIVISIONS • PRODUCT PILLARS",
    pillarsHeadingLead: "Four core pillars for every",
    pillarsHeadingAccent: "phase of construction.",
    pillarsStatement:
      "From structural steel hardware and MEP piping to specialized Jotun, Hempel, and Sigma coating systems—stocked in depth across the Eastern Province.",

    // Section 4: The Construction Journey
    journeyEyebrow: "THE CONSTRUCTION JOURNEY",
    journeyHeading: "Learn how we help you at each step of your construction.",
    journeyHeadingLead: "Learn how we help you at each step",
    journeyHeadingAccent: "of your construction.",
    journeySub:
      "Select any construction phase to inspect our stocked materials, standards, and authorized coating systems.",
    journeyPhaseLabel: "PHASE",
    journeyItemsLabel: "KEY SUPPLY ITEMS",
    journeyStandardsLabel: "AUTHORIZED BRANDS & STANDARDS",
    journeyPhaseCta: "Request Phase Quote",
    journeyMissingLead: "Can't find a specific spec?",
    journeyMissingMotto: "Either we have it or we can get it for you.",
    journeyMissingCta: "Open Custom Sourcing",
    journeyExplore3dCta: "Click Here to Explore 3D",
    journeyRequestStageCta: "Request Stage Supply Quote",
    journeyHardwareCol: "HARDWARE & TOOLS",
    journeyCoatingsCol: "COATINGS & CHEMICALS",
    journeyGuideMeBtn: "Guide Me (2-Min Tour)",
    journeyPauseGuideBtn: "Pause Guide",
    journeyNextStageBtn: "Next Stage",
    journeyStageBadgePrefix: "STAGE",
    journeyStageBadgeOf: "OF 03",
    journeyZoomInAria: "Zoom in 3D cutaway",
    journeyZoomOutAria: "Zoom out 3D cutaway",
    journeyToolsSelectLabel: "7-TOOL STAGE CATALOG • SELECT PIN OR ITEM",
    journeyAddToQuoteBtn: "Add to Quote",
    journeyScaleLabel: "PROJECT SCALE",
    journeyEstQtyLabel: "Est. Qty",
    journeyUseEstQtyBtn: "Use Est. Qty",
    journeyBrandLabel: "BRAND / SPEC GRADE",
    journeyQtyLabel: "QUANTITY",
    journeyBranchLabel: "STOCKING HUB",
    journeyAddToBoqBtn: "+ Add to Project BOQ",
    journeyAddedToBoqBtn: "✓ Added to BOQ",
    journeyProjectBoqBtn: "Project BOQ",
    journeyResetZoomBtn: "Reset Zoom ↺",
    journeyBoqEyebrow: "MULTI-STAGE BILL OF QUANTITIES",
    journeyBoqTitle: "Project Material BOQ",
    journeyBoqSubtitle:
      "Combined hardware, MEP & coatings schedule across all construction stages.",
    journeyBoqEmpty:
      "No materials added yet. Select any pin on the 3D model to add items to your BOQ.",
    journeyBoqCopyBtn: "Copy Formatted BOQ",
    journeyBoqCopiedBtn: "✓ Copied BOQ",
    journeyBoqSubmitBtn: "Submit Full BOQ to JCT",
    journeyBoqClearBtn: "Clear BOQ",
    journeyBoqRemoveAria: "Remove item from BOQ",
    journeyScrubberLabel: "CONSTRUCTION MATERIALS",
    journeySpecGradeLabel: "B2B SPEC GRADE",
    journeyStageCutawayAlt:
      "Isometric 3D foundation cutaway showing excavation spade, timber formwork, rebar, rotary laser level, heavy anchor bolts, and layout chalk lines",
    journeyStep1: "01. Surface & Waterproofing",
    journeyStep1Desc: "Bitumat APP membranes, Izomaks shields, and Sandfix D41 primers.",
    journeyStep2: "02. Protective & Marine Coats",
    journeyStep2Desc: "Jotamastic, Hempadur, and SigmaCover high-build epoxy barriers.",
    journeyStep3: "03. MultiColor Finishes",
    journeyStep3Desc: "Fenomastic and Jotashield architectural tinting on demand.",
    journeyStep4: "04. Site Hardware & PPE",
    journeyStep4Desc: "Rollers, airless spray tips, Pattex, Fevicol, WD-40, and safety gear.",

    studioEyebrow: "AUTHORIZED JOTUN PARTNER • MULTICOLOR TINTING",
    studioHeadingLead: "Match your colours",
    studioHeadingAccent: "with JCT.",
    studioBody:
      "Factory-calibrated tinting centers and bulk drum inventories engineered for Saudi industrial specifications.",
    studioPaletteLabel: "12+ Yrs Heat-Reflective Protection",
    studioFilterAll: "All Shades",
    studioFilterExterior: "Exterior Heat-Reflective",
    studioFilterInterior: "Interior Matte & Silk",
    studioFilterIndustrial: "Industrial & Marine",
    studioViewExterior: "Exterior Facade",
    studioViewInterior: "Interior Lobby",
    studioSpecFinishLabel: "FINISH",
    studioSpecSystemLabel: "SYSTEM",
    studioSpecBranchLabel: "BRANCH",
    studioFinishExtreme: "Jotashield Extreme",
    studioFinishRichMatt: "Fenomastic Rich Matt",
    studioFinishSilk: "Silk Sheen",
    studioSystemMultiColor: "MultiColor Tinted",
    studioSystemHeatReflective: "Heat-Reflective",
    studioBranchJubail: "Jubail Main",
    studioBranchDammam: "Jotun Dammam",
    studioOrderCta: "Order Tinted Sample / Quote",
    studioSriLabel: "SRI",
    studioClickHint: "Click to cycle",

    branchesEyebrow: "EASTERN PROVINCE NETWORK • 4 LOCATIONS",
    branchesHeading: "One flagship hardware hub. Four specialized branches.",
    branchesHeadingLead: "One flagship hardware hub.",
    branchesHeadingAccent: "Four specialized branches.",
    branchesSelectHint: "Select any branch to locate on 3D map",
    branchesInspectMap: "Inspect on Map",
    branchesRequestQuote: "Request Quote",
    branchesSub:
      "Same-day dispatch and technical counter support across Al-Jubail and Dammam.",
    branch1Title: "Jubail Main — Hardware & Jotun MultiColor",
    branch1Loc: "PO Box 1461, Al-Jabal St, Al-Jubail 35514",
    branch2Title: "Dammam Branch — Jotun Paints",
    branch2Loc: "Near Novotel Business Park, 1st Industrial City",
    branch3Title: "Hempel Paints — Jabal Hub Trading Co.",
    branch3Loc: "Al-Jabal Street, Jubail",
    branch4Title: "Sigma Paints Branch",
    branch4Loc: "Eastern Province, Kingdom of Saudi Arabia",

    mapEyebrow: "Daylight 3D Store Diorama",
    mapHeadline: "Jubail to Dammam — 4 Architectural Supply Centers",
    mapHoursHeader: "06:30 AM - 08:30 PM (SAT-THU)",
    mapHeadingLead: "Jubail to Dammam —",
    mapHeadingAccent: "4 Architectural Supply Centers",
    mapSub:
      "Interactive 3D Eastern Province corridor map linking all 4 branches along Highway 95.",
    mapStageTag: "THREE.JS / R3F 3D CORRIDOR CANVAS PLACEHOLDER",
    mapDioramaAlt:
      "Daylight 3D architectural scale-model diorama of the Jubail to Dammam Eastern Province supply corridor",
    mapOpenNowBadge: "• Open Now",
    mapCompactHours: "06:30–20:30",
    mapHoursLabel: "KSA HOURS",
    mapGoogleMapsBtn: "Google Maps",
    mapCallBtn: "Call",
    mapWhatsAppBtn: "WhatsApp",
    mapDirectionsBtn: "Get Directions",
    mapQuoteBranchBtn: "Quote From Branch",
    mapJubailCityLabel: "AL-JUBAIL",
    mapDammamCityLabel: "DAMMAM",
    mapHighwayLabel: "HIGHWAY 95 CORRIDOR",
    mapGulfLabel: "ARABIAN GULF",

    footerExploreTitle: "EXPLORE",
    footerBranchesTitle: "BRANCHES",
    footerNavAbout: "About",
    footerNavPillars: "Pillars",
    footerNavJourney: "Journey",
    footerNavStudio: "Color Studio",
    footerNavLocations: "Locations",
    footerRights:
      "© 2026 Jubail Corporation Trading Co. (JCT) • Est. 1422 H • Eastern Province, KSA",
    footerMotto: "Either we have it or we can get it for you.",
  },
  ar: {
    brandShort: "شركة الجبيل",
    brandFull: "شركة الجبيل للتجارة (JCT)",
    navCatalog: "الكتالوج",
    navBrands: "العلامات",
    navLocations: "الفروع",
    navQuote: "طلب سعر",
    langToggle: "EN | العربية",
    langToggleAria: "تبديل اللغة بين الإنجليزية والعربية",
    menuLabel: "القائمة",
    closeLabel: "إغلاق",

    heroEyebrow: "مستلزمات البناء • وكالات الدهانات • السعودية",
    heroHeadlineLead: "وجهتك الشاملة لجميع",
    heroHeadlineAccent: "احتياجات البناء",
    heroHeadlineLine1: "وجهتك الشاملة لجميع",
    heroHeadlineLine2: "احتياجات البناء والمشاريع",
    heroMotto: "«إما أن لدينا المنتج أو نوفره لك.»",
    heroStatementMuted:
      "توريد الجملة للعدد والسباكة ودهانات جوتن وهمبل وسيجما المعتمدة — ",
    heroStatementHighlight: "إما أن لدينا المنتج أو نوفره لك.",
    heroCanvasAria:
      "مشهد ثلاثي الأبعاد لموجة الدهانات السائلة ومواد البناء الفولاذية من JCT",
    calloutPiping: "٠١ السباكة والمواسير",
    calloutHandTools: "٠٢ العدد اليدوية",
    calloutPower: "٠٣ المعدات الكهربائية",
    calloutFasteners: "٠٤ المثبتات والبراغي",
    heroSub:
      "المركز الرائد لمستلزمات البناء والموزع المعتمد لدهانات جوتن وهمبل وسيجما في الجبيل والدمام.",
    heroStageTag: "منصة العرض ثلاثي الأبعاد ٢٤/٧",
    heroStageHint: "جاهزة لدمج مشهد Three.js / React Three Fiber",
    heroPrimaryCta: "تصفح الكتالوج",
    heroSecondaryCta: "٤ فروع",

    // Section 2: About Us & Heritage (Arabic)
    aboutEyebrow: "من نحن • تأسست عام ١٤٢٢ هـ",
    aboutHeadingLead: "تأسسنا على عتاد البناء،",
    aboutHeadingAccent: "وموثوقون على كل سطح.",
    aboutBody:
      "منذ تأسيسها عام ١٤٢٢ هـ في الجبيل، تجمع شركة الجبيل للتجارة (JCT) بين مخزون متكامل من عدد ومواد البناء والوكالات المعتمدة لدهانات جوتن وهمبل وسيجما في المنطقة الشرقية.",
    aboutMilestone1Value: "١٤٢٢ هـ",
    aboutMilestone1Label: "تأسست في الجبيل",
    aboutMilestone2Value: "٤",
    aboutMilestone2Label: "فروع متخصصة",
    aboutMilestone3Value: "+١٢ سنة",
    aboutMilestone3Label: "حماية عاكسة للحرارة",
    aboutSpecsToggle: "المواصفات الفنية",

    aboutCard1Num: "٠١",
    aboutCard1Badge: "توريد مخصص",
    aboutCard1Title: "نهتم حقاً بمشروعك",
    aboutCard1Quote: "«إما أن لدينا المنتج أو نوفره لك.»",
    aboutCard1Body:
      "توريد مخصص لقطاع الأعمال يوفّر أدق مواصفات العدد والسباكة والكهرباء والدهانات بسرعة فائقة.",
    aboutCard1Spec:
      "شبكة مصانع وموزعين مباشرة • مطابقة جداول الكميات في نفس اليوم • توريد عاجل للمواقع",
    aboutCard1Cta: "اطلب توريداً مخصصاً",
    aboutCard1ImgAlt:
      "أخصائي فني يعرض عينات ألوان الدهانات المعمارية وقطع السباكة النحاسية والفولاذية على طاولة ترافرتين",

    aboutCard2Num: "٠٢",
    aboutCard2Badge: "تأسست ١٤٢٢ هـ",
    aboutCard2Title: "خبرة وموثوقية راسخة",
    aboutCard2Body:
      "أكثر من عقدين في خدمة المقاولين السعوديين — تطورنا من مؤسسة رائدة للعدد في الجبيل إلى منظومة متكاملة لمواد البناء والعزل والتلوين الفوري.",
    aboutCard2Spec:
      "عوازل بيتومات وإيزوماكس • مثبتات إنشائية • معدات السباكة واللواصق وأدوات المواقع",
    aboutCard2Cta: "استعرض نطاق التوريد",
    aboutCard2ImgAlt:
      "أدوات قياس فولاذية دقيقة ومثبتات إنشائية وأحجار ترافرتين معمارية في إضاءة نهارية",

    aboutCard3Num: "٠٣",
    aboutCard3Badge: "JOTUN",
    aboutCard3SubBadge: "ملتي كالر",
    aboutCard3Title: "وكيل جوتن المعتمد",
    aboutCard3Body:
      "وكلاء معتمدون لدهانات جوتن — نقدم ثبات ألوان يتجاوز ١٢ عاماً مع طلاءات عاكسة للحرارة وتلوين فوري مصمم لمناخ الخليج القاسي.",
    aboutCard3Spec:
      "جوتاشيلد العاكس للحرارة • دهانات فينوماستيك الداخلية • تلوين رقمي فوري بمعايير RAL و NCS",
    aboutCard3Cta: "استكشف استوديو جوتن",
    aboutCard3ImgAlt:
      "واجهة فيلا سعودية حديثة مطلية بدهانات عاكسة للحرارة بلون الرمل المطفي والأبيض المعماري",

    aboutCard4Num: "٠٤",
    aboutCard4Badge1: "HEMPEL",
    aboutCard4Badge2: "SIGMA",
    aboutCard4Title: "فروع وكالات متخصصة",
    aboutCard4Body:
      "مقر شركة جبل هب للتجارة (الوكيل المعتمد لطلاءات همبل البحرية والصناعية)، إلى جانب فرع سيجما الجبيل وجوتن الدمام.",
    aboutCard4Spec:
      "طلاءات حماية إيبوكسي ISO 12944 • طلاءات بحرية وصناعية • تغطية ممر الجبيل – الدمام",
    aboutCard4Cta: "استعرض الفروع الأربعة",
    aboutCard4ImgAlt:
      "جسر وهيكل فولاذي ساحلي حديث مطلي بطلاءات الحماية فوق مياه الخليج العربي",

    // Interactive B2B Sourcing & Quote Drawer (Arabic)
    quoteDrawerEyebrow: "مكتب التوريد وطلبات الأسعار B2B",
    quoteDrawerTitle: "طلب توريد مواد أو عرض سعر",
    quoteDrawerSub:
      "أرسل قائمة المواد أو المواصفات المطلوبة، وسيتواصل معك فريق المبيعات الفنية في الجبيل والدمام خلال ساعات العمل (٠٦:٣٠ – ٢٠:٣٠).",
    quoteCompanyLabel: "اسم الشركة / المقاول",
    quoteCompanyPlaceholder: "مثال: مؤسسة الشرقية للمقاولات الصناعية",
    quotePhoneLabel: "رقم الجوال / واتساب (+966)",
    quotePhonePlaceholder: "+966 5X XXX XXXX",
    quoteBranchLabel: "الفرع المفضل",
    quoteBranchJubailMain: "الجبيل الرئيسي",
    quoteBranchJotunDammam: "جوتن الدمام",
    quoteBranchHempelJubail: "همبل الجبيل (جبل هب)",
    quoteBranchSigmaJubail: "سيجما الجبيل",
    quoteCategoryLabel: "التصنيف",
    quoteCatHardware: "العدد والأدوات الصناعية",
    quoteCatPaints: "دهانات جوتن / همبل / سيجما",
    quoteCatPiping: "السباكة ومواد العزل",
    quoteCatCustom: "توريد مخصص «نوفره لك»",
    quoteNotesLabel: "قائمة المواد / الملاحظات",
    quoteNotesPlaceholder:
      "اذكر أرقام الأصناف، نظام الطلاء (السماكة / كود اللون)، أحجام العبوات، أو الكميات المطلوبة...",
    quoteSubmitBtn: "إرسال طلب عرض السعر",
    quoteWhatsAppBtn: "إرسال عبر واتساب الفرع",
    quotePromiseNote: "«إما أن لدينا المنتج أو نوفره لك.»",
    quoteSuccessBadge: "تم تسجيل الطلب • المكتب الفني جاهز",
    quoteSuccessTitle: "تم استلام طلبك لدى JCT",
    quoteSuccessBody:
      "تم توجيه طلب التوريد إلى مختصي الفرع المختار. احتفظ برقم المرجع لمتابعة الطلب بسرعة.",
    quoteRefLabel: "رقم المرجع",
    quoteSummaryBranch: "الفرع المختار",
    quoteSummaryCategory: "مسار التوريد",
    quoteNewRequestBtn: "إرسال طلب آخر",
    quoteDoneBtn: "العودة للصفحة",

    // Section 3: Core Pillars (Arabic)
    pillarsEyebrow: "الأقسام الرئيسية • ركائز المنتجات",
    pillarsHeadingLead: "أربع ركائز أساسية لكل",
    pillarsHeadingAccent: "مرحلة من مراحل البناء.",
    pillarsStatement:
      "من عتاد الفولاذ الإنشائي ومواسير الـ MEP إلى أنظمة طلاء جوتن وهمبل وسيجما المتخصصة — متوفرة بمخزون عميق في المنطقة الشرقية.",

    // Section 4: The Construction Journey (Arabic)
    journeyEyebrow: "رحلة البناء المتكاملة",
    journeyHeading: "تعرّف كيف ندعمك في كل مرحلة من مراحل البناء.",
    journeyHeadingLead: "تعرّف كيف ندعمك في كل مرحلة",
    journeyHeadingAccent: "من مراحل البناء.",
    journeySub:
      "اختر أي مرحلة إنشائية لاستعراض المواد المتوفرة، المعايير المعتمدة، وأنظمة الطلاء.",
    journeyPhaseLabel: "المرحلة",
    journeyItemsLabel: "أبرز مواد التوريد",
    journeyStandardsLabel: "العلامات والمعايير المعتمدة",
    journeyPhaseCta: "اطلب عرض سعر للمرحلة",
    journeyMissingLead: "لم تجد المواصفة المطلوبة؟",
    journeyMissingMotto: "إما أن لدينا المنتج أو نوفره لك.",
    journeyMissingCta: "طلب توريد مخصص",
    journeyExplore3dCta: "اضغط للاستكشاف ثلاثي الأبعاد",
    journeyRequestStageCta: "اطلب عرض سعر لهذه المرحلة",
    journeyHardwareCol: "العدد والأدوات",
    journeyCoatingsCol: "الدهانات والكيماويات",
    journeyGuideMeBtn: "جولة إرشادية (دقيقتان)",
    journeyPauseGuideBtn: "إيقاف الجولة",
    journeyNextStageBtn: "المرحلة التالية",
    journeyStageBadgePrefix: "المرحلة",
    journeyStageBadgeOf: "من ٠٣",
    journeyZoomInAria: "تكبير المجسم ثلاثي الأبعاد",
    journeyZoomOutAria: "تصغير المجسم ثلاثي الأبعاد",
    journeyToolsSelectLabel: "كتالوج المرحلة (٧ عناصر) • اختر من النموذج أو القائمة",
    journeyAddToQuoteBtn: "أضف لطلب السعر",
    journeyScaleLabel: "حجم المشروع",
    journeyEstQtyLabel: "الكمية التقديرية",
    journeyUseEstQtyBtn: "اعتماد الكمية التقديرية",
    journeyBrandLabel: "العلامة التجارية / المواصفة",
    journeyQtyLabel: "الكمية",
    journeyBranchLabel: "الفرع المورد",
    journeyAddToBoqBtn: "+ أضف إلى جدول الكميات BOQ",
    journeyAddedToBoqBtn: "✓ تمت الإضافة للجدول",
    journeyProjectBoqBtn: "جدول الكميات BOQ",
    journeyResetZoomBtn: "إعادة ضبط التكبير ↺",
    journeyBoqEyebrow: "جدول الكميات متعدد المراحل",
    journeyBoqTitle: "جدول كميات المشروع BOQ",
    journeyBoqSubtitle:
      "قائمة مجمعة للعتاد ومواد السباكة والدهانات عبر جميع مراحل البناء.",
    journeyBoqEmpty:
      "لم تتم إضافة مواد بعد. اختر أي نقطة على النموذج ثلاثي الأبعاد لإضافتها للجدول.",
    journeyBoqCopyBtn: "نسخ جدول الكميات",
    journeyBoqCopiedBtn: "✓ تم نسخ الجدول",
    journeyBoqSubmitBtn: "إرسال الجدول الكامل إلى JCT",
    journeyBoqClearBtn: "إفراغ الجدول",
    journeyBoqRemoveAria: "إزالة الصنف من الجدول",
    journeyScrubberLabel: "مواد البناء والتوريد",
    journeySpecGradeLabel: "المواصفة الفنية",
    journeyStageCutawayAlt:
      "مقطع ثلاثي الأبعاد لمرحلة التأسيس يوضح مجرفة الحفر والقوالب الخشبية وحديد التسليح وجهاز الليزر ومسامير التثبيت وخطوط التخطيط",
    journeyStep1: "٠١. تأسيس الأسطح والعزل",
    journeyStep1Desc: "لفائف بيتومات وعوازل إيزوماكس وبرايمر ساندفيكس D41.",
    journeyStep2: "٠٢. طلاءات الحماية والبحرية",
    journeyStep2Desc: "أنظمة إيبوكسي جوتاماستيك وهيمبادور وسيجما كوفر.",
    journeyStep3: "٠٣. التلوين المعماري الفوري",
    journeyStep3Desc: "دهانات فينوماستيك وجوتاشيلد بتلوين دقيق حسب الطلب.",
    journeyStep4: "٠٤. العدد ومعدات السلامة",
    journeyStep4Desc: "رولات، فوهات رش، لواصق باتكس وفيفيكول، WD-40 ومعدات السلامة.",

    studioEyebrow: "وكيل جوتن المعتمد • التلوين الفوري ملتي كالر",
    studioHeadingLead: "طابق ألوان مشروعك",
    studioHeadingAccent: "مع JCT.",
    studioBody:
      "مراكز تلوين معايرة من المصنع ومخزون جاهز من البراميل والعبوات للمشاريع الصناعية السعودية.",
    studioPaletteLabel: "حماية عاكسة للحرارة +١٢ سنة",
    studioFilterAll: "جميع الدرجات",
    studioFilterExterior: "خارجي عاكس للحرارة",
    studioFilterInterior: "داخلي مطفي وحريري",
    studioFilterIndustrial: "صناعي وبحري",
    studioViewExterior: "واجهة خارجية",
    studioViewInterior: "بهو داخلي",
    studioSpecFinishLabel: "التشطيب",
    studioSpecSystemLabel: "النظام",
    studioSpecBranchLabel: "الفرع",
    studioFinishExtreme: "جوتاشيلد إكستريم",
    studioFinishRichMatt: "فينوماستيك مطفي غني",
    studioFinishSilk: "لمعة حريرية",
    studioSystemMultiColor: "تلوين ملتي كالر",
    studioSystemHeatReflective: "عاكس للحرارة",
    studioBranchJubail: "الجبيل الرئيسي",
    studioBranchDammam: "جوتن الدمام",
    studioOrderCta: "اطلب عينة ملونة / عرض سعر",
    studioSriLabel: "مؤشر SRI",
    studioClickHint: "اضغط للتبديل",

    branchesEyebrow: "شبكة المنطقة الشرقية • ٤ فروع",
    branchesHeading: "مركز رئيسي للعتاد. أربعة فروع متخصصة.",
    branchesHeadingLead: "مركز رئيسي للعتاد.",
    branchesHeadingAccent: "أربعة فروع متخصصة.",
    branchesSelectHint: "اختر أي فرع لتحديده على الخريطة ثلاثية الأبعاد",
    branchesInspectMap: "عرض على الخريطة",
    branchesRequestQuote: "طلب عرض سعر",
    branchesSub: "توريد فوري ودعم فني مباشر في الجبيل والدمام.",
    branch1Title: "الجبيل الرئيسي — العدد ومركز جوتن",
    branch1Loc: "ص.ب ١٤٦١، شارع الجبل، الجبيل ٣٥٥١٤",
    branch2Title: "فرع الدمام — دهانات جوتن",
    branch2Loc: "بالقرب من نوفوتيل، المدينة الصناعية الأولى",
    branch3Title: "همبل للدهانات — شركة جبل هب",
    branch3Loc: "شارع الجبل، الجبيل",
    branch4Title: "فرع دهانات سيجما",
    branch4Loc: "المنطقة الشرقية، المملكة العربية السعودية",

    mapEyebrow: "مجسم ثلاثي الأبعاد نهاري للمعارض",
    mapHeadline: "من الجبيل إلى الدمام — ٤ مراكز إمداد معمارية",
    mapHoursHeader: "٠٦:٣٠ ص - ٠٨:٣٠ م (السبت - الخميس)",
    mapHeadingLead: "من الجبيل إلى الدمام —",
    mapHeadingAccent: "٤ مراكز إمداد معمارية",
    mapSub:
      "خريطة تفاعلية ثلاثية الأبعاد تربط فروعنا الأربعة عبر المنطقة الشرقية.",
    mapStageTag: "مساحة خريطة THREE.JS / R3F ثلاثية الأبعاد",
    mapDioramaAlt:
      "مجسم معماري ثلاثي الأبعاد نهاري لممر الإمداد من الجبيل إلى الدمام في المنطقة الشرقية",
    mapOpenNowBadge: "• مفتوح الآن",
    mapCompactHours: "٠٦:٣٠–٢٠:٣٠",
    mapHoursLabel: "ساعات العمل",
    mapGoogleMapsBtn: "خرائط جوجل",
    mapCallBtn: "اتصال",
    mapWhatsAppBtn: "واتساب",
    mapDirectionsBtn: "الاتجاهات",
    mapQuoteBranchBtn: "طلب سعر من الفرع",
    mapJubailCityLabel: "الجبيل",
    mapDammamCityLabel: "الدمام",
    mapHighwayLabel: "طريق ٩٥ السريع",
    mapGulfLabel: "الخليج العربي",

    footerExploreTitle: "التصفح",
    footerBranchesTitle: "الفروع",
    footerNavAbout: "من نحن",
    footerNavPillars: "الركائز",
    footerNavJourney: "رحلة البناء",
    footerNavStudio: "استوديو الألوان",
    footerNavLocations: "الفروع",
    footerRights:
      "© ٢٠٢٦ شركة الجبيل للتجارة (JCT) • تأسست ١٤٢٢ هـ • المنطقة الشرقية",
    footerMotto: "إما أن لدينا المنتج أو نوفره لك.",
  },
} as const;

export type Dictionary = { [K in keyof (typeof dictionary)["en"]]: string };

export type CorePillarId = "exterior" | "interior" | "mep" | "hardware";

export interface CorePillarItem {
  id: CorePillarId;
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  imageSlot: string;
  quoteCategory: "paints" | "piping" | "hardware";
  prefillNote: string;
}

export const corePillars: Record<Lang, CorePillarItem[]> = {
  en: [
    {
      id: "exterior",
      number: "01",
      title: "Exterior & Facade Systems",
      subtitle: "12+ yr heat-reflective Jotun coatings",
      tag: "FACADE SHIELD",
      imageSlot: "/images/pillars/pillar-exterior.jpg",
      quoteCategory: "paints",
      prefillNote:
        "Core Pillar 01 Inquiry — Exterior & Facade Systems (12+ yr heat-reflective Jotun coatings / Jotashield):",
    },
    {
      id: "interior",
      number: "02",
      title: "Interior Finishes & Tinting",
      subtitle: "On-site MultiColor architectural shades",
      tag: "MULTICOLOR STUDIO",
      imageSlot: "/images/pillars/pillar-interior.jpg",
      quoteCategory: "paints",
      prefillNote:
        "Core Pillar 02 Inquiry — Interior Finishes & Tinting (On-site MultiColor architectural shades / Fenomastic):",
    },
    {
      id: "mep",
      number: "03",
      title: "Piping, Valves & MEP",
      subtitle: "GI, UPVC, brass fittings & gate valves",
      tag: "FLOW & MEP",
      imageSlot: "/images/pillars/pillar-mep.jpg",
      quoteCategory: "piping",
      prefillNote:
        "Core Pillar 03 Inquiry — Piping, Valves & MEP (GI, UPVC, CPVC, brass/SS fittings & gate valves):",
    },
    {
      id: "hardware",
      number: "04",
      title: "Heavy Hardware & Tools",
      subtitle: "Structural fasteners, anchors & power tools",
      tag: "SITE HARDWARE",
      imageSlot: "/images/pillars/pillar-hardware.jpg",
      quoteCategory: "hardware",
      prefillNote:
        "Core Pillar 04 Inquiry — Heavy Hardware & Tools (Structural fasteners, anchor bolts & industrial power tools):",
    },
  ],
  ar: [
    {
      id: "exterior",
      number: "01",
      title: "الأنظمة الخارجية والواجهات",
      subtitle: "طلاءات جوتن العاكسة للحرارة +١٢ سنة",
      tag: "حماية الواجهات",
      imageSlot: "/images/pillars/pillar-exterior.jpg",
      quoteCategory: "paints",
      prefillNote:
        "استفسار الركيزة ٠١ — الأنظمة الخارجية والواجهات (طلاءات جوتن العاكسة للحرارة +١٢ سنة / جوتاشيلد):",
    },
    {
      id: "interior",
      number: "02",
      title: "التشطيبات الداخلية والتلوين",
      subtitle: "ألوان معمارية فورية بتقنية ملتي كالر",
      tag: "استوديو الألوان",
      imageSlot: "/images/pillars/pillar-interior.jpg",
      quoteCategory: "paints",
      prefillNote:
        "استفسار الركيزة ٠٢ — التشطيبات الداخلية والتلوين (ألوان معمارية فورية بتقنية ملتي كالر / فينوماستيك):",
    },
    {
      id: "mep",
      number: "03",
      title: "المواسير والصمامات وأنظمة MEP",
      subtitle: "مواسير حديد وUPVC وقطع نحاسية وصمامات",
      tag: "أنظمة الإمداد",
      imageSlot: "/images/pillars/pillar-mep.jpg",
      quoteCategory: "piping",
      prefillNote:
        "استفسار الركيزة ٠٣ — المواسير والصمامات وأنظمة MEP (مواسير GI وUPVC، وصلات نحاسية وصمامات بوابة):",
    },
    {
      id: "hardware",
      number: "04",
      title: "العتاد الثقيل والمعدات",
      subtitle: "مثبتات إنشائية، براغي وأدوات كهربائية",
      tag: "عتاد المواقع",
      imageSlot: "/images/pillars/pillar-hardware.jpg",
      quoteCategory: "hardware",
      prefillNote:
        "استفسار الركيزة ٠٤ — العتاد الثقيل والمعدات (مثبتات إنشائية، مسامير تثبيت وأدوات كهربائية):",
    },
  ],
};

export type JourneyPhaseId =
  | "structural"
  | "piping"
  | "waterproofing"
  | "coatings";

export interface JourneySupplyItem {
  id: string;
  name: string;
  spec: string;
}

export interface JourneyPhaseBadge {
  id: string;
  label: string;
  highlight?: boolean;
}

export interface JourneyPhaseData {
  id: JourneyPhaseId;
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  quoteCategory: "hardware" | "piping" | "paints";
  prefillNote: string;
  items: JourneySupplyItem[];
  badges: JourneyPhaseBadge[];
}

export const journeyPhases: Record<Lang, JourneyPhaseData[]> = {
  en: [
    {
      id: "structural",
      number: "01",
      shortTitle: "Structural Hardware",
      title: "Structural & Heavy Hardware",
      summary:
        "High-tensile structural fasteners, certified expansion anchors, heavy steel hardware, brushless site power tools, and continuous job-site consumables stocked for industrial contractors.",
      quoteCategory: "hardware",
      prefillNote:
        "Phase 01 RFQ — Structural & Heavy Hardware (fasteners, anchor bolts, steel hardware, power tools & site consumables):",
      items: [
        {
          id: "str-fasteners",
          name: "Hex Bolts, Studs & Nuts",
          spec: "ASTM A325 / DIN 933 Galvanized & SS316",
        },
        {
          id: "str-anchors",
          name: "Heavy Expansion Anchor Bolts",
          spec: "Wedge, sleeve & chemical M8–M24 anchoring",
        },
        {
          id: "str-steel",
          name: "Structural Steel Hardware",
          spec: "Plates, brackets, shackles & beam clamps",
        },
        {
          id: "str-tools",
          name: "Industrial Power Tools",
          spec: "Rotary hammers, impact drivers & grinders",
        },
        {
          id: "str-consumables",
          name: "Cutting Discs & Site Consumables",
          spec: "Steel blades, diamond discs & drill bits",
        },
        {
          id: "str-ppe",
          name: "Safety Gear & Rigging Hardware",
          spec: "ANSI PPE, harnesses & heavy hand tools",
        },
      ],
      badges: [
        { id: "str-saso", label: "SASO / ASTM COMPLIANT", highlight: true },
        { id: "str-grade", label: "STRUCTURAL GRADE" },
        { id: "str-boq", label: "BULK BOQ READY" },
      ],
    },
    {
      id: "piping",
      number: "02",
      shortTitle: "Piping & MEP",
      title: "Piping, Valves & MEP",
      summary:
        "Complete pressurized utility lines and corrosion-resistant flow assemblies—from GI, UPVC, and CPVC schedules to machined brass and stainless-steel fittings, industrial gate valves, and drainage systems.",
      quoteCategory: "piping",
      prefillNote:
        "Phase 02 RFQ — Piping, Valves & MEP (GI/UPVC/CPVC pipes, brass/SS elbow fittings, gate valves & drainage):",
      items: [
        {
          id: "mep-pipes",
          name: "GI, UPVC & CPVC Pipe Schedules",
          spec: "Class 4 / Class 5 & Schedule 40/80 runs",
        },
        {
          id: "mep-elbows",
          name: "Brass & SS 90° Elbow Fittings",
          spec: "NPT/BSP threaded & seamless butt-weld",
        },
        {
          id: "mep-valves",
          name: "Industrial Gate & Ball Valves",
          spec: "PN16/PN25 flanged & brass isolation valves",
        },
        {
          id: "mep-couplings",
          name: "Couplings, Flanges & Nipples",
          spec: "High-pressure SS304/SS316 forged manifolds",
        },
        {
          id: "mep-drainage",
          name: "Site & Floor Drainage Systems",
          spec: "Heavy-duty trench drains, traps & cleanouts",
        },
        {
          id: "mep-clamps",
          name: "Pipe Hangers & Solvent Cements",
          spec: "Rubber-lined riser clamps & CPVC weld",
        },
      ],
      badges: [
        { id: "mep-astm", label: "ASTM / DIN / BS", highlight: true },
        { id: "mep-grade", label: "MEP & UTILITY GRADE" },
        { id: "mep-saso", label: "SASO CERTIFIED" },
      ],
    },
    {
      id: "waterproofing",
      number: "03",
      shortTitle: "Waterproofing & Prep",
      title: "Waterproofing & Surface Prep",
      summary:
        "Multi-layer sub-grade moisture barriers, heat-resistant roof shields, deep-penetrating surface primers, industrial sealants, and preparation abrasives built for coastal Eastern Province concrete.",
      quoteCategory: "piping",
      prefillNote:
        "Phase 03 RFQ — Waterproofing & Surface Prep (Bitumat membranes, Izomaks, Sandfix D41 primers, sealants & abrasives):",
      items: [
        {
          id: "wp-bitumat",
          name: "Torch-Applied Bitumen Membranes",
          spec: "4mm SBS/APP mineral & smooth rolls",
        },
        {
          id: "wp-cement",
          name: "Cementitious Tanking Systems",
          spec: "Two-component flexible basement shields",
        },
        {
          id: "wp-primers",
          name: "Surface Primers & Bonding Agents",
          spec: "Bituminous primers, Sandfix D41 & SBR",
        },
        {
          id: "wp-sealants",
          name: "PU & Expansion Joint Sealants",
          spec: "UV-stable elastomeric concrete fillers",
        },
        {
          id: "wp-adhesives",
          name: "Industrial Adhesives & Lubricants",
          spec: "Pattex, Fevicol & WD-40 maintenance stock",
        },
        {
          id: "wp-abrasives",
          name: "Prep Abrasives & Wire Wheels",
          spec: "Surface grinding cups, grit rolls & scrapers",
        },
      ],
      badges: [
        { id: "wp-bitumat-b", label: "BITUMAT", highlight: true },
        { id: "wp-izomaks-b", label: "IZOMAKS", highlight: true },
        { id: "wp-sandfix-b", label: "SANDFIX D41" },
        { id: "wp-saso-b", label: "SASO / ASTM COMPLIANT" },
      ],
    },
    {
      id: "coatings",
      number: "04",
      shortTitle: "Protective Coatings",
      title: "Architectural & Industrial Coatings",
      summary:
        "Factory-authorized coating centers delivering Jotun MultiColor computerized tinting with 12+ year heat-reflective facades, Hempel marine & structural steel protection via Jabal Hub Trading Co., and Sigma industrial systems.",
      quoteCategory: "paints",
      prefillNote:
        "Phase 04 RFQ — Architectural & Industrial Coatings (Jotun MultiColor/Jotashield, Hempel marine/steel, Sigma industrial):",
      items: [
        {
          id: "coat-multicolor",
          name: "Jotun MultiColor Studio Tinting",
          spec: "Precision computerized RAL & NCS matching",
        },
        {
          id: "coat-jotashield",
          name: "12+ Yr Heat-Reflective Exteriors",
          spec: "Jotashield Thermo & UV-shield villa systems",
        },
        {
          id: "coat-hempel",
          name: "Hempel Marine & Steel Epoxies",
          spec: "Authorized via Jabal Hub Trading Co., Jubail",
        },
        {
          id: "coat-sigma",
          name: "Sigma Industrial & Tank Linings",
          spec: "SigmaCover & high-build petrochemical coats",
        },
        {
          id: "coat-fenomastic",
          name: "Washable Interior Topcoats",
          spec: "Fenomastic hygiene, matte & silk emulsions",
        },
        {
          id: "coat-applicators",
          name: "Airless Spray Tips & Pro Rollers",
          spec: "High-transfer sleeves, nozzles & thinners",
        },
      ],
      badges: [
        { id: "coat-b-jotun", label: "JOTUN", highlight: true },
        { id: "coat-b-hempel", label: "HEMPEL", highlight: true },
        { id: "coat-b-sigma", label: "SIGMA", highlight: true },
        { id: "coat-b-iso", label: "ISO 12944 / SASO" },
      ],
    },
  ],
  ar: [
    {
      id: "structural",
      number: "01",
      shortTitle: "العتاد الإنشائي",
      title: "العتاد الإنشائي والمعدات الثقيلة",
      summary:
        "مثبتات إنشائية عالية الشد، براغي تثبيت معتمدة، مستلزمات الفولاذ الإنشائي، معدات كهربائية احترافية، ومستهلكات مواقع البناء المتوفرة بكميات للمقاولين.",
      quoteCategory: "hardware",
      prefillNote:
        "طلب سعر المرحلة ٠١ — العتاد الإنشائي والمعدات الثقيلة (البراغي، المثبتات، الفولاذ، والمعدات الكهربائية):",
      items: [
        {
          id: "str-fasteners",
          name: "براغي سداسية وصواميل إنشائية",
          spec: "مواصفات ASTM A325 / DIN 933 مجلفن وستانلس SS316",
        },
        {
          id: "str-anchors",
          name: "مسامير تثبيت وأوتاد ثقيلة",
          spec: "مثبتات إسفينية وكيميائية بمقاسات M8–M24",
        },
        {
          id: "str-steel",
          name: "معدات وهاردوير الفولاذ الإنشائي",
          spec: "صفائح ربط، مشابك عوارض، وأقفال تحميل",
        },
        {
          id: "str-tools",
          name: "المعدات والأدوات الكهربائية",
          spec: "دريلات تخريم، مفكات صدمية، وصواريخ قص",
        },
        {
          id: "str-consumables",
          name: "أقراص القطع ومستهلكات الموقع",
          spec: "أقراص قص الحديد والخرسانة وريش الثقب",
        },
        {
          id: "str-ppe",
          name: "معدات السلامة وأدوات الرفع",
          spec: "معدات حماية ANSI وأحزمة أمان وعدد يدوية",
        },
      ],
      badges: [
        { id: "str-saso", label: "مطابق لمواصفات SASO / ASTM", highlight: true },
        { id: "str-grade", label: "تصنيف إنشائي ثقيل" },
        { id: "str-boq", label: "جاهز لجداول الكميات BOQ" },
      ],
    },
    {
      id: "piping",
      number: "02",
      shortTitle: "المواسير والصمامات",
      title: "المواسير والصمامات وأنظمة MEP",
      summary:
        "منظومة متكاملة لخطوط الإمداد ومقاومة التآكل — من مواسير الحديد المجلفن وUPVC وCPVC إلى أكواع النحاس والستانلس ستيل، وصمامات البوابة الصناعية وأنظمة التصريف.",
      quoteCategory: "piping",
      prefillNote:
        "طلب سعر المرحلة ٠٢ — المواسير والصمامات وأنظمة MEP (مواسير GI/UPVC/CPVC، أكواع نحاس وستانلس، وصمامات):",
      items: [
        {
          id: "mep-pipes",
          name: "مواسير GI وUPVC وCPVC",
          spec: "جداول الضغط Class 4/5 وSchedule 40/80",
        },
        {
          id: "mep-elbows",
          name: "أكواع نحاسية وستانلس 90°",
          spec: "وصلات مسننة NPT/BSP ووصلات لحام غير ملحومة",
        },
        {
          id: "mep-valves",
          name: "صمامات بوابة وكرة صناعية",
          spec: "صمامات عزل فلنجات PN16/PN25 ونحاسية",
        },
        {
          id: "mep-couplings",
          name: "وصلات وفلنجات ونبل ستانلس",
          spec: "موزعات ضغط عالي SS304/SS316 مطروقة",
        },
        {
          id: "mep-drainage",
          name: "أنظمة الصرف الأرضي للمشاريع",
          spec: "قنوات تصريف ثقيلة ومصائد ومخارج فحص",
        },
        {
          id: "mep-clamps",
          name: "مشابك مواسير وغراء حراري",
          spec: "حوامل مبطنة بالمطاط ولواصق CPVC",
        },
      ],
      badges: [
        { id: "mep-astm", label: "ASTM / DIN / BS", highlight: true },
        { id: "mep-grade", label: "معتمد لمشاريع MEP" },
        { id: "mep-saso", label: "معتمد من SASO" },
      ],
    },
    {
      id: "waterproofing",
      number: "03",
      shortTitle: "العزل وتأسيس الأسطح",
      title: "العزل المائي وتجهيز الأسطح",
      summary:
        "حواجز رطوبة متعددة الطبقات، عوازل أسطح مقاومة للحرارة، برايمر اختراق عميق، مواد حقن وإغلاق فواصل، ومواد تجهيز الأسطح المصممة لبيئة المنطقة الشرقية.",
      quoteCategory: "piping",
      prefillNote:
        "طلب سعر المرحلة ٠٣ — العزل المائي وتجهيز الأسطح (لفائف بيتومات، إيزوماكس، برايمر ساندفيكس D41 ومواد الإغلاق):",
      items: [
        {
          id: "wp-bitumat",
          name: "لفائف العزل البيتومينية باللهب",
          spec: "لفائف SBS/APP بسماكة ٤ ملم ناعمة ومحببة",
        },
        {
          id: "wp-cement",
          name: "أنظمة العزل الأسمنتي للخزانات",
          spec: "عوازل مرنة ثنائية المركب للأساسات والأقبية",
        },
        {
          id: "wp-primers",
          name: "برايمر تأسيس ومواد ربط",
          spec: "برايمر بيتوميني، ساندفيكس D41 ومستحلبات SBR",
        },
        {
          id: "wp-sealants",
          name: "مواد عزل فواصل البولي يوريثان",
          spec: "معاجين تمدد مقاومة للأشعة فوق البنفسجية",
        },
        {
          id: "wp-adhesives",
          name: "لواصق صناعية ومواد صيانة",
          spec: "مخزون باتكس وفيفيكول وWD-40 الصناعي",
        },
        {
          id: "wp-abrasives",
          name: "مواد صنفرة وتجهيز الأسطح",
          spec: "أقراص جلي الخرسانة وفراشي سلكية",
        },
      ],
      badges: [
        { id: "wp-bitumat-b", label: "BITUMAT", highlight: true },
        { id: "wp-izomaks-b", label: "IZOMAKS", highlight: true },
        { id: "wp-sandfix-b", label: "SANDFIX D41" },
        { id: "wp-saso-b", label: "SASO / ASTM" },
      ],
    },
    {
      id: "coatings",
      number: "04",
      shortTitle: "الدهانات والطلاءات",
      title: "الدهانات المعمارية والصناعية",
      summary:
        "مراكز تلوين معتمدة تقدم تقنية جوتن ملتي كالر وواجهات عاكسة للحرارة بأداء يتجاوز ١٢ عاماً، وطلاءات همبل البحرية والصناعية عبر شركة جبل هب للتجارة، وأنظمة سيجما الصناعية.",
      quoteCategory: "paints",
      prefillNote:
        "طلب سعر المرحلة ٠٤ — الدهانات المعمارية والصناعية (جوتن ملتي كالر وجوتاشيلد، همبل البحرية، وسيجما الصناعية):",
      items: [
        {
          id: "coat-multicolor",
          name: "مركز جوتن ملتي كالر الفوري",
          spec: "تلوين إلكتروني دقيق بمعايير RAL و NCS",
        },
        {
          id: "coat-jotashield",
          name: "طلاءات خارجية عاكسة للحرارة +١٢ سنة",
          spec: "جوتاشيلد ثيرمو للواجهات المقاومة للأشعة",
        },
        {
          id: "coat-hempel",
          name: "إيبوكسي همبل البحري والهيكلي",
          spec: "وكيل معتمد عبر شركة جبل هب للتجارة بالجبيل",
        },
        {
          id: "coat-sigma",
          name: "طلاءات سيجما الصناعية والخزانات",
          spec: "سيجما كوفر وأنظمة البتروكيماويات الثقيلة",
        },
        {
          id: "coat-fenomastic",
          name: "دهانات داخلية قابلة للغسل",
          spec: "فينوماستيك صحي بتشطيبات مطفية وحريرية",
        },
        {
          id: "coat-applicators",
          name: "فوهات رش لا هوائي ورولات احترافية",
          spec: "أغطية رولات عالية التغطية ومخففات معتمدة",
        },
      ],
      badges: [
        { id: "coat-b-jotun", label: "JOTUN", highlight: true },
        { id: "coat-b-hempel", label: "HEMPEL", highlight: true },
        { id: "coat-b-sigma", label: "SIGMA", highlight: true },
        { id: "coat-b-iso", label: "ISO 12944 / SASO" },
      ],
    },
  ],
};

export type ProjectScaleId = "villa" | "commercial" | "industrial";

export interface ProjectScalePreset {
  id: ProjectScaleId;
  label: string;
  areaLabel: string;
  multiplier: number;
}

export const projectScales: Record<Lang, ProjectScalePreset[]> = {
  en: [
    { id: "villa", label: "Villa", areaLabel: "350 m²", multiplier: 1 },
    { id: "commercial", label: "Commercial", areaLabel: "1,200 m²", multiplier: 3.4 },
    { id: "industrial", label: "Industrial", areaLabel: "5,000 m²", multiplier: 14 },
  ],
  ar: [
    { id: "villa", label: "فيلا سكنية", areaLabel: "٣٥٠ م²", multiplier: 1 },
    { id: "commercial", label: "مبنى تجاري", areaLabel: "١,٢٠٠ م²", multiplier: 3.4 },
    { id: "industrial", label: "مشروع صناعي", areaLabel: "٥,٠٠٠ م²", multiplier: 14 },
  ],
};

export type JourneyStageId = "stage-01" | "stage-02" | "stage-03";

export interface JourneyHotspot {
  id: string;
  number: string;
  name: string;
  specGrade: string;
  summary: string;
  xPercent: number;
  yPercent: number;
  quoteCategory: "hardware" | "piping" | "paints" | "custom";
  unit: string;
  baseQty: number;
  standard: string;
  branchId: JctBranchId;
  brandOptions: string[];
}

export interface JourneyStageData {
  id: JourneyStageId;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  nextStageCta: string;
  imageSrc: string;
  quoteCategory: "hardware" | "piping" | "paints";
  prefillNote: string;
  hardwareBullets: { id: string; text: string }[];
  coatingsBullets: { id: string; text: string }[];
  hotspots: JourneyHotspot[];
}

export const journeyStages: Record<Lang, JourneyStageData[]> = {
  en: [
    {
      id: "stage-01",
      tabLabel: "01 Foundation & Site Prep",
      eyebrow: "STAGE 01 • FOUNDATION & SITE PREP",
      headline: "Excavation, timber formwork, anchor bolts & sub-grade primers",
      nextStageCta: "Next Stage: 02 Semi-Finished & MEP →",
      imageSrc: "/images/journey/stage-01-foundation.png",
      quoteCategory: "hardware",
      prefillNote:
        "Stage 01 Supply Quote — Foundation & Site Prep (Excavation spades, timber formwork, rebar, rotary laser levels, galvanized anchor bolts & sub-grade bituminous primers):",
      hardwareBullets: [
        {
          id: "s1-hw-1",
          text: "Excavation spades, rotary laser levels & layout tapes",
        },
        {
          id: "s1-hw-2",
          text: "Hot-dip galvanized M16–M24 anchor bolts & tie wires",
        },
        {
          id: "s1-hw-3",
          text: "Timber shuttering formwork, rebar cages & mallets",
        },
      ],
      coatingsBullets: [
        {
          id: "s1-ch-1",
          text: "Sub-grade bituminous primers & foundation sealers",
        },
        {
          id: "s1-ch-2",
          text: "Line-marking & layout spray aerosols",
        },
        {
          id: "s1-ch-3",
          text: "Concrete form release oil & curing compounds",
        },
      ],
      hotspots: [
        {
          id: "s1-hs-spade",
          number: "01",
          name: "Heavy Excavation Spade & Trenching Tools",
          specGrade: "Forged Carbon Steel • Trench Grade",
          summary:
            "Forged carbon-steel trenching spades for footing excavation",
          xPercent: 25,
          yPercent: 46,
          quoteCategory: "hardware",
          unit: "Sets",
          baseQty: 6,
          standard: "Heavy Duty Pro",
          branchId: "jubail-main",
          brandOptions: ["JCT Heavy Forged", "Stanley FatMax Pro", "Truper Industrial"],
        },
        {
          id: "s1-hs-formwork",
          number: "02",
          name: "Timber Formwork & Deformed Steel Rebar",
          specGrade: "18mm Shuttering Ply • Rebar & Tie Wire",
          summary:
            "Shuttering ply, rebar cages & tie wires for footing reinforcement",
          xPercent: 43,
          yPercent: 59,
          quoteCategory: "hardware",
          unit: "Sheets / Bundles",
          baseQty: 28,
          standard: "SASO / ASTM A615",
          branchId: "jubail-main",
          brandOptions: ["18mm Film-Faced Ply + Sabic Rebar", "Phenolic Marine Ply"],
        },
        {
          id: "s1-hs-laser",
          number: "03",
          name: "Rotary Laser Level & Tripod",
          specGrade: "IP66 Self-Leveling • ±1.5mm / 30m",
          summary:
            "Self-leveling site elevation laser for slab grading accuracy",
          xPercent: 62,
          yPercent: 24,
          quoteCategory: "hardware",
          unit: "Kits",
          baseQty: 1,
          standard: "IP66 Precision",
          branchId: "jubail-main",
          brandOptions: ["DeWalt 20V Rotary Kit", "Bosch GRL 300 HV", "Makita SKR200Z"],
        },
        {
          id: "s1-hs-anchors",
          number: "04",
          name: "Hot-Dip Galvanized Structural Anchor Bolts",
          specGrade: "ASTM A325 • Heavy M16–M24 Plates",
          summary:
            "Heavy-duty M16–M24 foundation anchor bolts & plates",
          xPercent: 73,
          yPercent: 40,
          quoteCategory: "hardware",
          unit: "Boxes (50 pcs)",
          baseQty: 8,
          standard: "SASO / ASTM A325",
          branchId: "jubail-main",
          brandOptions: ["Hilti HST3 / HAS-U", "Fischer FBN II HDG", "JCT Structural M20"],
        },
        {
          id: "s1-hs-primer",
          number: "05",
          name: "Sub-Grade Bituminous Waterproofing Primer",
          specGrade: "ASTM D41 • Below-Grade Concrete Sealer",
          summary:
            "Below-grade concrete sealer protecting foundation footings",
          xPercent: 34,
          yPercent: 36,
          quoteCategory: "piping",
          unit: "Pails (20L)",
          baseQty: 8,
          standard: "SASO / ASTM D41",
          branchId: "jubail-main",
          brandOptions: ["Bitumat Primer D41", "Izomaks Bitumen Coat", "Sandfix D41"],
        },
        {
          id: "s1-hs-hammers",
          number: "06",
          name: "Site Layout Hammers, Mallets & Steel Tapes",
          specGrade: "Shock-Absorb Grips • 8m Steel Tape",
          summary:
            "Carpentry & shuttering alignment hand tools",
          xPercent: 46,
          yPercent: 34,
          quoteCategory: "hardware",
          unit: "Sets",
          baseQty: 6,
          standard: "Heavy Duty Pro",
          branchId: "jubail-main",
          brandOptions: ["DeWalt ToughSeries", "Stanley AntiVibe", "Jetex Contractor"],
        },
        {
          id: "s1-hs-curing",
          number: "07",
          name: "Concrete Form Release & Curing Compounds",
          specGrade: "Anti-Stick Shutter Oil • Acrylic Spray",
          summary:
            "Anti-stick shutter oil & moisture-retention curing spray",
          xPercent: 55,
          yPercent: 46,
          quoteCategory: "piping",
          unit: "Pails (20L)",
          baseQty: 5,
          standard: "ASTM C309",
          branchId: "jubail-main",
          brandOptions: ["Delmon Cure-All", "Bitumat Form Oil", "Sandfix Acrylic Cure"],
        },
      ],
    },
    {
      id: "stage-02",
      tabLabel: "02 Semi-Finished: Waterproofing & MEP",
      eyebrow: "STAGE 02 • SEMI-FINISHED: WATERPROOFING, MEP & SANITARY",
      headline: "Bitumat waterproofing, green PPR/PVC piping, brass valves & rough-in",
      nextStageCta: "Next Stage: 03 Finished & Coatings →",
      imageSrc: "/images/journey/stage-02-semi-finished.png",
      quoteCategory: "piping",
      prefillNote:
        "Stage 02 Supply Quote — Semi-Finished: Waterproofing, MEP & Sanitary (Bitumat rolls, liquid bitumen tanking, ceramic rough-in, pump controllers, brass gate valves, PVC drainage & DeWalt/Jetex power tools):",
      hardwareBullets: [
        {
          id: "s2-hw-1",
          text: "Grey PVC drainage pipes, 4-way UPVC cross & risers",
        },
        {
          id: "s2-hw-2",
          text: "Brass gate valves, red-lever ball valves & pump switches",
        },
        {
          id: "s2-hw-3",
          text: "DeWalt cordless drill, circular saw & Jetex grinder",
        },
      ],
      coatingsBullets: [
        {
          id: "s2-ch-1",
          text: "Bituminous 4mm SBS/APP torch-applied waterproofing rolls",
        },
        {
          id: "s2-ch-2",
          text: "Liquid bitumen tanking compound pails & primers",
        },
        {
          id: "s2-ch-3",
          text: "Ceramic basin rough-in sealants & CPVC weld cements",
        },
      ],
      hotspots: [
        {
          id: "s2-hs-rolls",
          number: "01",
          name: "Bituminous Torch-Applied Waterproofing Roll",
          specGrade: "4mm SBS/APP • Bitumat / Izomaks",
          summary:
            "4mm SBS/APP membrane roll sealing wet-area slab & walls",
          xPercent: 41,
          yPercent: 36,
          quoteCategory: "piping",
          unit: "Rolls (10m²)",
          baseQty: 24,
          standard: "SASO / ASTM D6123",
          branchId: "jubail-main",
          brandOptions: ["Bitumat 4mm SBS", "Izomaks APP 4mm", "Delmon Mineral APP"],
        },
        {
          id: "s2-hs-tanking",
          number: "02",
          name: "Liquid Bitumen Tanking Compound Pail",
          specGrade: "Cold-Applied Primer & Chemical Sealer",
          summary:
            "Cold-applied wet-room waterproofing primer & chemical sealer",
          xPercent: 35,
          yPercent: 32,
          quoteCategory: "piping",
          unit: "Pails (20L)",
          baseQty: 10,
          standard: "ASTM D1227",
          branchId: "jubail-main",
          brandOptions: ["Bitumat Bituflex", "Izomaks Tanking Coat", "Sandfix WetShield"],
        },
        {
          id: "s2-hs-sanitary",
          number: "03",
          name: "Ceramic Sanitary Basin & Chrome Mixer Rough-In",
          specGrade: "Architectural Washbasin • Concealed Frame",
          summary:
            "Architectural washbasin & concealed mixer mounted on rough-in frame",
          xPercent: 45,
          yPercent: 26,
          quoteCategory: "piping",
          unit: "Sets",
          baseQty: 4,
          standard: "SASO / EN 14688",
          branchId: "jubail-main",
          brandOptions: ["Saudi Ceramic + Grohe Rough-In", "Rak Ceramics + Kludi"],
        },
        {
          id: "s2-hs-pump",
          number: "04",
          name: "Automatic Pump Pressure Controller & Gauge",
          specGrade: "Digital/Gauge Booster Pressure Switch",
          summary:
            "Digital/gauge booster pump pressure switch on water riser",
          xPercent: 58,
          yPercent: 16,
          quoteCategory: "piping",
          unit: "Units",
          baseQty: 2,
          standard: "IP65 Booster Control",
          branchId: "jubail-main",
          brandOptions: ["Pedrollo EasyPress", "Grundfos PM2", "Jetex AutoControl"],
        },
        {
          id: "s2-hs-valves",
          number: "05",
          name: "Brass Gate Valve & Red-Lever Ball Valves",
          specGrade: "Forged Brass PN16/PN25 • Inline Manifold",
          summary:
            "Heavy-duty brass isolation valves inline on water manifold",
          xPercent: 58,
          yPercent: 28,
          quoteCategory: "piping",
          unit: "Units",
          baseQty: 18,
          standard: "BS 5154 PN20",
          branchId: "jubail-main",
          brandOptions: ["Pegler Yorkshire Brass", "Itap Italy PN25", "Kitz Industrial Brass"],
        },
        {
          id: "s2-hs-pvc",
          number: "06",
          name: "Grey PVC Drainage Pipes & 4-Way UPVC Cross",
          specGrade: "High-Pressure Drainage • Stack Cross",
          summary:
            "High-pressure drainage pipe bundle & vertical stack cross fitting",
          xPercent: 64,
          yPercent: 35,
          quoteCategory: "piping",
          unit: "Lengths (6m)",
          baseQty: 32,
          standard: "DIN 8077 / SASO",
          branchId: "jubail-main",
          brandOptions: ["Neproplast Class 5", "Al-Maimani UPVC", "Aplaco Sch 80"],
        },
        {
          id: "s2-hs-drills",
          number: "07",
          name: "DeWalt Cordless Drill, Circular Saw & Jetex Grinder",
          specGrade: "MEP Cutting, Drilling & Wrench Kit",
          summary:
            "Heavy-duty MEP cutting, drilling & open-end wrench kit",
          xPercent: 66,
          yPercent: 44,
          quoteCategory: "hardware",
          unit: "Kits",
          baseQty: 3,
          standard: "Heavy Duty Pro",
          branchId: "jubail-main",
          brandOptions: ["DeWalt 20V XR Brushless", "Jetex Industrial Pro", "Makita LXT 18V"],
        },
      ],
    },
    {
      id: "stage-03",
      tabLabel: "03 Finished Project: Coatings & Fixtures",
      eyebrow: "STAGE 03 • FINISHED PROJECT: COATINGS & FIXTURES",
      headline: "Jotun MultiColor & Jotashield 12+ yr facades, Hempel/Sigma & vanity",
      nextStageCta: "Restart: 01 Foundation & Site Prep ↺",
      imageSrc: "/images/journey/stage-03-finished.png",
      quoteCategory: "paints",
      prefillNote:
        "Stage 03 Supply Quote — Finished Project: Coatings & Fixtures (Jotun Fenomastic, Jotashield 12+ yr, microfiber rollers, floating vanity, silicone sealant gun, Hempel steel drum & Sigma industrial pail):",
      hardwareBullets: [
        {
          id: "s3-hw-1",
          text: "Microfiber paint rollers, trays & angled trim brushes",
        },
        {
          id: "s3-hw-2",
          text: "Completed floating vanity, ceramic basin & LED mirror",
        },
        {
          id: "s3-hw-3",
          text: "Neutral silicone sealant guns & glazing aerosols",
        },
      ],
      coatingsBullets: [
        {
          id: "s3-ch-1",
          text: "Jotun Fenomastic Rich Matt & Jotashield 12+ yr exterior",
        },
        {
          id: "s3-ch-2",
          text: "Hempel protective & marine anti-corrosion steel drums",
        },
        {
          id: "s3-ch-3",
          text: "Sigma high-build industrial & architectural coatings",
        },
      ],
      hotspots: [
        {
          id: "s3-hs-fenomastic",
          number: "01",
          name: "Jotun Fenomastic Rich Matt Interior Paint",
          specGrade: "Washable Low-VOC • MultiColor Tinted",
          summary:
            "Washable, low-VOC MultiColor tinted interior wall emulsion",
          xPercent: 59,
          yPercent: 32,
          quoteCategory: "paints",
          unit: "Pails (18L)",
          baseQty: 14,
          standard: "SASO Low-VOC / Green",
          branchId: "jotun-dammam",
          brandOptions: ["Jotun Fenomastic Rich Matt", "Jotun Fenomastic Wonderwall Silk"],
        },
        {
          id: "s3-hs-jotashield",
          number: "02",
          name: "Jotashield 12+ Yr Heat-Reflective Exterior Pail",
          specGrade: "UV-Resistant Weatherproof Facade System",
          summary:
            "UV-resistant weatherproof exterior & protective coating",
          xPercent: 64,
          yPercent: 33,
          quoteCategory: "paints",
          unit: "Pails (18L)",
          baseQty: 16,
          standard: "12+ Yr SRI Thermo",
          branchId: "jotun-dammam",
          brandOptions: ["Jotashield Extreme Thermo", "Jotashield ColourLast"],
        },
        {
          id: "s3-hs-rollers",
          number: "03",
          name: "Microfiber Paint Roller, Tray & Trim Brushes",
          specGrade: "Streak-Free Sleeves & Angled Brushes",
          summary:
            "Streak-free roller sleeves & angled brushes on drop cloth",
          xPercent: 57,
          yPercent: 27,
          quoteCategory: "hardware",
          unit: "Packs (10 pcs)",
          baseQty: 6,
          standard: "Pro Applicator Grade",
          branchId: "jubail-main",
          brandOptions: ["Jotun Pro Microfiber", "Purdy / Harris Contractor"],
        },
        {
          id: "s3-hs-vanity",
          number: "04",
          name: "Completed Floating Vanity, Basin & Lit Mirror",
          specGrade: "Architectural Sanitary Ware & Chrome Tap",
          summary:
            "Final architectural sanitary ware, chrome tap & LED mirror",
          xPercent: 46,
          yPercent: 25,
          quoteCategory: "piping",
          unit: "Sets",
          baseQty: 4,
          standard: "Moisture-Shield MDF / Ceramic",
          branchId: "jubail-main",
          brandOptions: ["JCT Architectural Vanity + Grohe", "Rak Porcelain Suite"],
        },
        {
          id: "s3-hs-silicone",
          number: "05",
          name: "Neutral Silicone Sealant Gun & Glazing Sprays",
          specGrade: "Weatherproof Window & Tile-Trim Sealants",
          summary:
            "Weatherproof window perimeter sealants & tile-trim aerosols",
          xPercent: 64,
          yPercent: 44,
          quoteCategory: "piping",
          unit: "Cases (24 tubes)",
          baseQty: 3,
          standard: "ASTM C920 Neutral",
          branchId: "jubail-main",
          brandOptions: ["Pattex Neutral Silicone", "SikaSil WS-605", "WD-40 & Fevicol Kit"],
        },
        {
          id: "s3-hs-hempel",
          number: "06",
          name: "Hempel Protective & Marine Steel Drum",
          specGrade: "Jabal Hub Authorized • ISO 12944",
          summary:
            "Heavy-duty industrial anti-corrosion coating drum on pallet",
          xPercent: 78,
          yPercent: 38,
          quoteCategory: "paints",
          unit: "Drums (200L)",
          baseQty: 2,
          standard: "ISO 12944 C5-M",
          branchId: "hempel-jubail",
          brandOptions: ["Hempel Hempadur 15570", "Hempel Hempathane HS 55610"],
        },
        {
          id: "s3-hs-sigma",
          number: "07",
          name: "Sigma Industrial & Architectural Coating Pail",
          specGrade: "SigmaCover High-Build Protective Finish",
          summary:
            "High-build protective finish pail for structural steel & facades",
          xPercent: 82,
          yPercent: 38,
          quoteCategory: "paints",
          unit: "Pails (20L)",
          baseQty: 8,
          standard: "ISO 12944 Industrial",
          branchId: "sigma-jubail",
          brandOptions: ["SigmaCover 456 Epoxy", "SigmaDur 550 Polyurethane"],
        },
      ],
    },
  ],
  ar: [
    {
      id: "stage-01",
      tabLabel: "٠١ التأسيس وتجهيز الموقع",
      eyebrow: "المرحلة ٠١ • التأسيس وتجهيز الموقع",
      headline: "أعمال الحفر، القوالب الخشبية، مسامير التثبيت والبرايمر البيتوميني",
      nextStageCta: "المرحلة التالية: ٠٢ نصف التشطيب والـ MEP ←",
      imageSrc: "/images/journey/stage-01-foundation.png",
      quoteCategory: "hardware",
      prefillNote:
        "طلب سعر المرحلة ٠١ — التأسيس وتجهيز الموقع (مجارف الحفر، القوالب الخشبية، التسليح، أجهزة الليزر، مسامير التثبيت المجلفنة والبرايمر البيتوميني):",
      hardwareBullets: [
        {
          id: "s1-hw-1",
          text: "مجارف الحفر، أجهزة الليزر الدوارة وأشرطة القياس",
        },
        {
          id: "s1-hw-2",
          text: "مسامير التثبيت المجلفنة M16–M24 وأسلاك الربط",
        },
        {
          id: "s1-hw-3",
          text: "القوالب الخشبية، أقفاص حديد التسليح والمطارق",
        },
      ],
      coatingsBullets: [
        {
          id: "s1-ch-1",
          text: "البرايمر البيتوميني ومواد عزل القواعد تحت التربة",
        },
        {
          id: "s1-ch-2",
          text: "بخاخات تخطيط المواقع وتحديد محاور الأساسات",
        },
        {
          id: "s1-ch-3",
          text: "زيوت فك القوالب ومواد معالجة الخرسانة المصبوبة",
        },
      ],
      hotspots: [
        {
          id: "s1-hs-spade",
          number: "٠١",
          name: "مجرفة الحفر وأدوات شق الخنادق الثقيلة",
          specGrade: "فولاذ كربوني مطروق • للخنادق الثقيلة",
          summary:
            "مجارف حفر من الفولاذ الكربوني المطروق لحفر القواعد والخنادق",
          xPercent: 25,
          yPercent: 46,
          quoteCategory: "hardware",
          unit: "أطقم",
          baseQty: 6,
          standard: "فئة ثقيلة احترافية",
          branchId: "jubail-main",
          brandOptions: ["JCT فولاذ مطروق", "Stanley FatMax Pro", "Truper الصناعي"],
        },
        {
          id: "s1-hs-formwork",
          number: "٠٢",
          name: "القوالب الخشبية وحديد التسليح المشرشر",
          specGrade: "بليود صب ١٨ ملم • حديد تسليح وأسلاك ربط",
          summary:
            "ألواح الشدات الخشبية وأقفاص التسليح وأسلاك الربط لتدعيم القواعد",
          xPercent: 43,
          yPercent: 59,
          quoteCategory: "hardware",
          unit: "لوح / حزمة",
          baseQty: 28,
          standard: "SASO / ASTM A615",
          branchId: "jubail-main",
          brandOptions: ["بليود ١٨ ملم + حديد سابك", "بليود بحري معالج"],
        },
        {
          id: "s1-hs-laser",
          number: "٠٣",
          name: "جهاز الليزر الدوار والحامل الثلاثي",
          specGrade: "تسوية ذاتية IP66 • دقة ±١.٥ ملم / ٣٠ م",
          summary:
            "جهاز ليزر ذاتي التسوية لضبط مناسيب الصب والأساسات بدقة عالية",
          xPercent: 62,
          yPercent: 24,
          quoteCategory: "hardware",
          unit: "أطقم",
          baseQty: 1,
          standard: "معيار دقة IP66",
          branchId: "jubail-main",
          brandOptions: ["DeWalt 20V Rotary", "Bosch GRL 300 HV", "Makita SKR200Z"],
        },
        {
          id: "s1-hs-anchors",
          number: "٠٤",
          name: "مسامير التثبيت الإنشائية المجلفنة",
          specGrade: "ASTM A325 • مقاسات M16–M24 وصفائح",
          summary:
            "مسامير تثبيت قواعد عالية التحمل مجلفنة على الساخن وصفائح التثبيت",
          xPercent: 73,
          yPercent: 40,
          quoteCategory: "hardware",
          unit: "صندوق (٥٠ حبة)",
          baseQty: 8,
          standard: "SASO / ASTM A325",
          branchId: "jubail-main",
          brandOptions: ["Hilti HST3 / HAS-U", "Fischer FBN II", "JCT إنشائي M20"],
        },
        {
          id: "s1-hs-primer",
          number: "٠٥",
          name: "برايمر العزل البيتوميني تحت التربة",
          specGrade: "ASTM D41 • عازل خرساني تحت الأرض",
          summary:
            "مادة تأسيس وعزل خرسانية باردة لحماية القواعد من الرطوبة الأرضية",
          xPercent: 34,
          yPercent: 36,
          quoteCategory: "piping",
          unit: "سطل (٢٠ لتر)",
          baseQty: 8,
          standard: "SASO / ASTM D41",
          branchId: "jubail-main",
          brandOptions: ["بيتومات D41", "إيزوماكس بيتومين", "ساندفيكس D41"],
        },
        {
          id: "s1-hs-hammers",
          number: "٠٦",
          name: "مطارق الموقع، المطرقة المطاطية وأشرطة القياس",
          specGrade: "مقابض مريحة • شريط فولاذي ٨ م",
          summary:
            "أدوات النجارة اليدوية وضبط استقامة القوالب الخشبية بالموقع",
          xPercent: 46,
          yPercent: 34,
          quoteCategory: "hardware",
          unit: "أطقم",
          baseQty: 6,
          standard: "فئة ثقيلة احترافية",
          branchId: "jubail-main",
          brandOptions: ["DeWalt ToughSeries", "Stanley AntiVibe", "Jetex للمقاولين"],
        },
        {
          id: "s1-hs-curing",
          number: "٠٧",
          name: "زيوت فك القوالب ومواد معالجة الخرسانة",
          specGrade: "زيت عزل الشدات • بخاخ حفظ الرطوبة",
          summary:
            "زيوت منع التصاق الشدات ومواد رش المعالجة لحفظ رطوبة الخرسانة",
          xPercent: 55,
          yPercent: 46,
          quoteCategory: "piping",
          unit: "سطل (٢٠ لتر)",
          baseQty: 5,
          standard: "ASTM C309",
          branchId: "jubail-main",
          brandOptions: ["ديلمون للمعالجة", "بيتومات فك القوالب", "ساندفيكس أكريليك"],
        },
      ],
    },
    {
      id: "stage-02",
      tabLabel: "٠٢ نصف التشطيب: العزل والـ MEP",
      eyebrow: "المرحلة ٠٢ • نصف التشطيب: العزل وتمديدات الـ MEP والصحية",
      headline: "لفائف العزل، مواسير PVC، صمامات النحاس وتأسيس المغاسل",
      nextStageCta: "المرحلة التالية: ٠٣ التشطيب والدهانات ←",
      imageSrc: "/images/journey/stage-02-semi-finished.png",
      quoteCategory: "piping",
      prefillNote:
        "طلب سعر المرحلة ٠٢ — نصف التشطيب: العزل والـ MEP (لفائف العزل باللهب، براميل البيتومين السائل، تأسيس المغسلة، منظم المضخات، صمامات النحاس، مواسير PVC ومعدات DeWalt وJetex):",
      hardwareBullets: [
        {
          id: "s2-hw-1",
          text: "مواسير تصريف PVC الرمادية ووصلات UPVC رباعية",
        },
        {
          id: "s2-hw-2",
          text: "صمامات البوابة النحاسية ومفاتيح الكرة ومنظمات المضخات",
        },
        {
          id: "s2-hw-3",
          text: "دريل DeWalt اللاسلكي، منشار دائري وصاروخ Jetex",
        },
      ],
      coatingsBullets: [
        {
          id: "s2-ch-1",
          text: "لفائف العزل البيتومينية باللهب ٤ ملم SBS/APP",
        },
        {
          id: "s2-ch-2",
          text: "عبوات البيتومين السائل البارد لعزل المناطق الرطبة",
        },
        {
          id: "s2-ch-3",
          text: "تأسيس المغاسل الخزفية وغراء مواسير الضغط العالي",
        },
      ],
      hotspots: [
        {
          id: "s2-hs-rolls",
          number: "٠١",
          name: "لفائف العزل البيتوميني باللهب",
          specGrade: "٤ ملم SBS/APP • بيتومات / إيزوماكس",
          summary:
            "لفائف عزل ٤ ملم SBS/APP لإحكام عزل البلاطات والجدران الرطبة",
          xPercent: 41,
          yPercent: 36,
          quoteCategory: "piping",
          unit: "رولات (١٠ م²)",
          baseQty: 24,
          standard: "SASO / ASTM D6123",
          branchId: "jubail-main",
          brandOptions: ["بيتومات ٤ ملم SBS", "إيزوماكس APP ٤ ملم", "ديلمون محبب"],
        },
        {
          id: "s2-hs-tanking",
          number: "٠٢",
          name: "عبوة مركب العزل البيتوميني السائل",
          specGrade: "برايمر عزل بارد ومانع تسرب كيميائي",
          summary:
            "برايمر عزل مائي بارد ومغلق مسام كيميائي للحمامات والمناطق الرطبة",
          xPercent: 35,
          yPercent: 32,
          quoteCategory: "piping",
          unit: "سطل (٢٠ لتر)",
          baseQty: 10,
          standard: "ASTM D1227",
          branchId: "jubail-main",
          brandOptions: ["بيتومات بيتوفلكس", "إيزوماكس عزل سائل", "ساندفيكس للرطوبة"],
        },
        {
          id: "s2-hs-sanitary",
          number: "٠٣",
          name: "تأسيس المغسلة الخزفية والخلاط المخفي",
          specGrade: "حوض معماري • إطار خلاط دفن",
          summary:
            "حوض غسيل معماري وخلاط مخفي مثبت على إطار التأسيس الإنشائي",
          xPercent: 45,
          yPercent: 26,
          quoteCategory: "piping",
          unit: "أطقم",
          baseQty: 4,
          standard: "SASO / EN 14688",
          branchId: "jubail-main",
          brandOptions: ["الخزف السعودي + جروهي دفن", "سيراميك رأس الخيمة + كلودي"],
        },
        {
          id: "s2-hs-pump",
          number: "٠٤",
          name: "منظم ضغط المضخة الأوتوماتيكي والمقياس",
          specGrade: "مفتاح ضغط رقمي وبمقياس على الصاعد",
          summary:
            "مفتاح ضغط رقمي وبمقياس لمضخات التقوية على خط المياه الصاعد",
          xPercent: 58,
          yPercent: 16,
          quoteCategory: "piping",
          unit: "وحدة",
          baseQty: 2,
          standard: "تحكم مضخات IP65",
          branchId: "jubail-main",
          brandOptions: ["Pedrollo EasyPress", "Grundfos PM2", "Jetex AutoControl"],
        },
        {
          id: "s2-hs-valves",
          number: "٠٥",
          name: "صمام البوابة النحاسي ومحابس الكرة الحمراء",
          specGrade: "نحاس مطروق PN16/PN25 • خط التوزيع",
          summary:
            "صمامات عزل نحاسية ثقيلة مركبة على خط توزيع المياه الرئيسي",
          xPercent: 58,
          yPercent: 28,
          quoteCategory: "piping",
          unit: "حبة",
          baseQty: 18,
          standard: "BS 5154 PN20",
          branchId: "jubail-main",
          brandOptions: ["بيجلر الإنجليزية نحاس", "إيتاب إيطالي PN25", "كيتز الصناعية"],
        },
        {
          id: "s2-hs-pvc",
          number: "٠٦",
          name: "مواسير تصريف PVC الرمادية ووصلة رباعية",
          specGrade: "أنابيب ضغط عالي • وصلة صاعد رباعية",
          summary:
            "حزمة أنابيب تصريف عالية الضغط ووصلة UPVC رباعية للصواعد",
          xPercent: 64,
          yPercent: 35,
          quoteCategory: "piping",
          unit: "ماسورة (٦ م)",
          baseQty: 32,
          standard: "DIN 8077 / SASO",
          branchId: "jubail-main",
          brandOptions: ["نيبروبلاست Class 5", "الميمني UPVC", "أبلاكو Sch 80"],
        },
        {
          id: "s2-hs-drills",
          number: "٠٧",
          name: "دريل DeWalt لاسلكي، منشار وصاروخ Jetex",
          specGrade: "طقم القص والتخريم ومفاتيح MEP",
          summary:
            "طقم معدات قص وتخريم ومفاتيح ربط ثقيلة لتنفيذ أعمال الـ MEP",
          xPercent: 66,
          yPercent: 44,
          quoteCategory: "hardware",
          unit: "أطقم",
          baseQty: 3,
          standard: "فئة ثقيلة احترافية",
          branchId: "jubail-main",
          brandOptions: ["DeWalt 20V XR Brushless", "Jetex Industrial Pro", "Makita LXT 18V"],
        },
      ],
    },
    {
      id: "stage-03",
      tabLabel: "٠٣ المشروع المكتمل: الدهانات والتشطيب",
      eyebrow: "المرحلة ٠٣ • المشروع المكتمل: الدهانات والتركيبات النهائية",
      headline: "جوتن فينوماستيك وجوتاشيلد +١٢ سنة، همبل وسيجما والمغسلة المكتملة",
      nextStageCta: "إعادة: ٠١ التأسيس وتجهيز الموقع ↺",
      imageSrc: "/images/journey/stage-03-finished.png",
      quoteCategory: "paints",
      prefillNote:
        "طلب سعر المرحلة ٠٣ — المشروع المكتمل: الدهانات والتركيبات (جوتن فينوماستيك، جوتاشيلد +١٢ سنة، رولات مايكروفايبر، مغسلة عائمة، مسدس سيليكون، برميل همبل وعبوة سيجما):",
      hardwareBullets: [
        {
          id: "s3-hw-1",
          text: "رولات دهان مايكروفايبر وصواني وفراشي تحديد الزوايا",
        },
        {
          id: "s3-hw-2",
          text: "وحدة المغسلة العائمة المكتملة والحوض والمرآة المضيئة",
        },
        {
          id: "s3-hw-3",
          text: "مسدس السيليكون المتعادل وبخاخات زوايا البلاط والنوافذ",
        },
      ],
      coatingsBullets: [
        {
          id: "s3-ch-1",
          text: "جوتن فينوماستيك الداخلي وجوتاشيلد العاكس للحرارة +١٢ سنة",
        },
        {
          id: "s3-ch-2",
          text: "براميل همبل للطلاءات الصناعية والبحرية المقاومة للتآكل",
        },
        {
          id: "s3-ch-3",
          text: "عبوات سيجما الصناعية والمعمارية عالية السماكة",
        },
      ],
      hotspots: [
        {
          id: "s3-hs-fenomastic",
          number: "٠١",
          name: "دهان جوتن فينوماستيك مطفي غني داخلي",
          specGrade: "قابل للغسل منخفض المركبات • ملتي كالر",
          summary:
            "طلاء جدران داخلي قابل للغسل ومنخفض الروائح بتلوين ملتي كالر",
          xPercent: 59,
          yPercent: 32,
          quoteCategory: "paints",
          unit: "سطل (١٨ لتر)",
          baseQty: 14,
          standard: "SASO صديق للبيئة",
          branchId: "jotun-dammam",
          brandOptions: ["جوتن فينوماستيك مطفي غني", "جوتن فينوماستيك حريري"],
        },
        {
          id: "s3-hs-jotashield",
          number: "٠٢",
          name: "جوتاشيلد الخارجي العاكس للحرارة +١٢ سنة",
          specGrade: "طلاء واجهات مقاوم للأشعة والحرارة",
          summary:
            "طلاء واجهات خارجي مقاوم للأشعة فوق البنفسجية والعوامل الجوية",
          xPercent: 64,
          yPercent: 33,
          quoteCategory: "paints",
          unit: "سطل (١٨ لتر)",
          baseQty: 16,
          standard: "عاكس للحرارة +١٢ سنة",
          branchId: "jotun-dammam",
          brandOptions: ["جوتاشيلد إكستريم ثيرمو", "جوتاشيلد كالرلاست"],
        },
        {
          id: "s3-hs-rollers",
          number: "٠٣",
          name: "رولة دهان مايكروفايبر وصينية وفراشي",
          specGrade: "تغطية خالية من الخطوط وفراشي زاوية",
          summary:
            "رولات مايكروفايبر احترافية وفراشي تحديد زوايا خالية من الأثر",
          xPercent: 57,
          yPercent: 27,
          quoteCategory: "hardware",
          unit: "حزمة (١٠ قطع)",
          baseQty: 6,
          standard: "فئة تطبيق احترافية",
          branchId: "jubail-main",
          brandOptions: ["جوتن مايكروفايبر برو", "فراشي Purdy / Harris"],
        },
        {
          id: "s3-hs-vanity",
          number: "٠٤",
          name: "المغسلة العائمة المكتملة والحوض والمرآة المضيئة",
          specGrade: "أطقم صحية نهائية وخلاط كروم ومرآة LED",
          summary:
            "التركيب النهائي للقطع الصحية مع خلاط الكروم والمرآة المضيئة",
          xPercent: 46,
          yPercent: 25,
          quoteCategory: "piping",
          unit: "أطقم",
          baseQty: 4,
          standard: "مقاوم للرطوبة / خزف",
          branchId: "jubail-main",
          brandOptions: ["وحدة مغسلة JCT + خلاط جروهي", "طقم خزف رأس الخيمة"],
        },
        {
          id: "s3-hs-silicone",
          number: "٠٥",
          name: "مسدس السيليكون المتعادل وبخاخات التثبيت",
          specGrade: "مانع تسرب للنوافذ وبخاخات زوايا البلاط",
          summary:
            "مواد إغلاق محيط النوافذ المقاومة للطقس وبخاخات تشطيب البلاط",
          xPercent: 64,
          yPercent: 44,
          quoteCategory: "piping",
          unit: "كرتون (٢٤ أنبوب)",
          baseQty: 3,
          standard: "ASTM C920 متعادل",
          branchId: "jubail-main",
          brandOptions: ["باتكس سيليكون متعادل", "سيكا سيل WS-605", "طقم WD-40 وفيفيكول"],
        },
        {
          id: "s3-hs-hempel",
          number: "٠٦",
          name: "برميل همبل للحماية البحرية والهياكل الفولاذية",
          specGrade: "وكيل جبل هب المعتمد • ISO 12944",
          summary:
            "برميل طلاء صناعي مقاوم للتآكل لحماية المنشآت البحرية والفولاذية",
          xPercent: 78,
          yPercent: 38,
          quoteCategory: "paints",
          unit: "برميل (٢٠٠ لتر)",
          baseQty: 2,
          standard: "ISO 12944 C5-M",
          branchId: "hempel-jubail",
          brandOptions: ["همبل هيمبادور 15570", "همبل هيمباثين 55610"],
        },
        {
          id: "s3-hs-sigma",
          number: "٠٧",
          name: "عبوة سيجما للطلاءات الصناعية والمعمارية",
          specGrade: "تشطيب سيجما كوفر عالي السماكة",
          summary:
            "طلاء حماية عالي السماكة للهياكل الفولاذية والواجهات المعمارية",
          xPercent: 82,
          yPercent: 38,
          quoteCategory: "paints",
          unit: "سطل (٢٠ لتر)",
          baseQty: 8,
          standard: "ISO 12944 صناعي",
          branchId: "sigma-jubail",
          brandOptions: ["سيجما كوفر 456 إيبوكسي", "سيجما دور 550 بولي يوريثان"],
        },
      ],
    },
  ],
};

export type SwatchCategory = "exterior" | "interior" | "industrial";

export interface JotunSwatchItem {
  id: string;
  code: string;
  hex: string;
  sri: number;
  category: SwatchCategory;
  name: Bilingual;
}

export const jotunSwatches: JotunSwatchItem[] = [
  {
    id: "sw-12075",
    code: "12075",
    hex: "#DFD4C3",
    sri: 78,
    category: "exterior",
    name: { en: "Travertine Sand", ar: "رمل الترافرتين" },
  },
  {
    id: "sw-1001",
    code: "1001",
    hex: "#ECE6DA",
    sri: 86,
    category: "exterior",
    name: { en: "Jubail Pearl", ar: "لؤلؤة الجبيل" },
  },
  {
    id: "sw-1876",
    code: "1876",
    hex: "#D7CFC2",
    sri: 74,
    category: "exterior",
    name: { en: "Dammam Limestone", ar: "حجر الدمام الجيري" },
  },
  {
    id: "sw-1376",
    code: "1376",
    hex: "#E6DDD0",
    sri: 82,
    category: "exterior",
    name: { en: "Khobar Mist White", ar: "ضباب الخبر الأبيض" },
  },
  {
    id: "sw-11174",
    code: "11174",
    hex: "#C5A880",
    sri: 61,
    category: "exterior",
    name: { en: "Desert Ochre", ar: "مغرة الصحراء" },
  },
  {
    id: "sw-10679",
    code: "10679",
    hex: "#CFC4B4",
    sri: 71,
    category: "exterior",
    name: { en: "Washed Linen", ar: "كتان مغسول" },
  },
  {
    id: "sw-1024",
    code: "1024",
    hex: "#DCD3C4",
    sri: 76,
    category: "interior",
    name: { en: "Timeless Travertine", ar: "ترافرتين خالد" },
  },
  {
    id: "sw-8281",
    code: "8281",
    hex: "#C9D0C6",
    sri: 70,
    category: "interior",
    name: { en: "Al Khobar Mist", ar: "نسيم الخبر" },
  },
  {
    id: "sw-8478",
    code: "8478",
    hex: "#A8B5A2",
    sri: 58,
    category: "interior",
    name: { en: "Pale Olive", ar: "زيتوني فاتح" },
  },
  {
    id: "sw-20144",
    code: "20144",
    hex: "#B5785D",
    sri: 46,
    category: "interior",
    name: { en: "Warm Terracotta", ar: "تيراكوتا دافئة" },
  },
  {
    id: "sw-12078",
    code: "12078",
    hex: "#9B8E7E",
    sri: 49,
    category: "interior",
    name: { en: "Comfort Taupe", ar: "توب مريح" },
  },
  {
    id: "sw-5489",
    code: "5489",
    hex: "#009E8E",
    sri: 52,
    category: "interior",
    name: { en: "Gulf Turquoise", ar: "تركواز الخليج" },
  },
  {
    id: "sw-6352",
    code: "6352",
    hex: "#397D7B",
    sri: 44,
    category: "interior",
    name: { en: "Coastal Teal", ar: "تيل ساحلي" },
  },
  {
    id: "sw-4638",
    code: "4638",
    hex: "#4B6275",
    sri: 38,
    category: "interior",
    name: { en: "Arabian Slate Blue", ar: "أزرق الخليج الداكن" },
  },
  {
    id: "sw-10002",
    code: "10002",
    hex: "#FACC15",
    sri: 81,
    category: "industrial",
    name: { en: "Industrial Safety Yellow", ar: "أصفر السلامة الصناعي" },
  },
  {
    id: "sw-9938",
    code: "9938",
    hex: "#3E4246",
    sri: 24,
    category: "industrial",
    name: { en: "Architectural Slate", ar: "رمادي صخري معماري" },
  },
  {
    id: "sw-5351",
    code: "5351",
    hex: "#195A6B",
    sri: 35,
    category: "industrial",
    name: { en: "Offshore Marine Teal", ar: "أزرق بحري صناعي" },
  },
  {
    id: "sw-20118",
    code: "20118",
    hex: "#8F4A39",
    sri: 31,
    category: "industrial",
    name: { en: "Oxide Primer Red", ar: "أكسيد برايمر أحمر" },
  },
  {
    id: "sw-9915",
    code: "9915",
    hex: "#8C9398",
    sri: 54,
    category: "industrial",
    name: { en: "Galvanized Steel", ar: "فولاذ مجلفن" },
  },
  {
    id: "sw-9930",
    code: "9930",
    hex: "#1F2224",
    sri: 16,
    category: "industrial",
    name: { en: "Carbon Structural", ar: "فحمي إنشائي" },
  },
];

export type JctBranchId =
  | "jubail-main"
  | "hempel-jubail"
  | "jotun-dammam"
  | "sigma-jubail";

export interface JctBranchData {
  id: JctBranchId;
  name: string;
  shortName: string;
  pinLabel: string;
  dioramaTitle: string;
  badge: string;
  franchiseLabel: string;
  summary: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  tags: string[];
  mapsUrl: string;
  quoteCategory: "hardware" | "paints";
  xPercent: number;
  yPercent: number;
  panX: number;
  panY: number;
}

export const jctBranches: Record<Lang, JctBranchData[]> = {
  en: [
    {
      id: "jubail-main",
      name: "JCT — Jubail Corporation Trading Co. (Flagship Hub)",
      shortName: "Jubail Main Flagship",
      pinLabel: "Jubail Main: Hardware & Jotun",
      dioramaTitle: "Jubail Main: Hardware & Jotun",
      badge: "FLAGSHIP HARDWARE HUB • EST. 1422 H",
      franchiseLabel: "JCT Flagship • Hardware & Jotun MultiColor",
      summary:
        "Main construction hardware, power tools, MEP piping, structural fasteners & wholesale procurement serving Eastern Province contractors since 1422 H.",
      address: BRANCH_CONTACTS["jubail-main"].address.en,
      phone: BRANCH_CONTACTS["jubail-main"].phone,
      whatsapp: BRANCH_CONTACTS["jubail-main"].whatsapp,
      hours: "06:30 AM – 08:30 PM",
      tags: ["Hardware & Power Tools", "MEP Piping", "Jotun MultiColor"],
      mapsUrl: BRANCH_CONTACTS["jubail-main"].mapsUrl,
      quoteCategory: "hardware",
      xPercent: 28,
      yPercent: 39,
      panX: 16,
      panY: 10,
    },
    {
      id: "hempel-jubail",
      name: "Jabal Hub Trading Co. (Authorized Hempel)",
      shortName: "Hempel Jubail (Jabal Hub)",
      pinLabel: "Hempel Branch Jubail",
      dioramaTitle: "Hempel Branch Jubail — Jabal Hub Trading Co.",
      badge: "AUTHORIZED HEMPEL • JABAL HUB",
      franchiseLabel: "Jabal Hub Trading Co.",
      summary:
        "Protective, marine & heavy industrial steel coatings stocked for Gulf petrochemical, port & structural infrastructure projects.",
      address: BRANCH_CONTACTS["hempel-jubail"].address.en,
      phone: BRANCH_CONTACTS["hempel-jubail"].phone,
      whatsapp: BRANCH_CONTACTS["hempel-jubail"].whatsapp,
      hours: "06:30 AM – 08:30 PM",
      tags: ["Marine Epoxies", "ISO 12944 Steel", "Petrochemical Coats"],
      mapsUrl: BRANCH_CONTACTS["hempel-jubail"].mapsUrl,
      quoteCategory: "paints",
      xPercent: 41,
      yPercent: 49,
      panX: 6,
      panY: -2,
    },
    {
      id: "jotun-dammam",
      name: "Jotun Authorized Center — Dammam",
      shortName: "Jotun Dammam",
      pinLabel: "Jotun Branch Dammam",
      dioramaTitle: "Jotun Branch Dammam — 1st Industrial City",
      badge: "AUTHORIZED JOTUN • MULTICOLOR",
      franchiseLabel: "Jotun Authorized Center",
      summary:
        "Architectural exterior/interior coatings, 12+ yr heat-reflective Jotashield systems & computerized MultiColor tinting.",
      address: BRANCH_CONTACTS["jotun-dammam"].address.en,
      phone: BRANCH_CONTACTS["jotun-dammam"].phone,
      whatsapp: BRANCH_CONTACTS["jotun-dammam"].whatsapp,
      hours: "06:30 AM – 08:30 PM",
      tags: ["Jotashield 12+ Yr", "MultiColor Tinting", "Fenomastic"],
      mapsUrl: BRANCH_CONTACTS["jotun-dammam"].mapsUrl,
      quoteCategory: "paints",
      xPercent: 70,
      yPercent: 56,
      panX: -16,
      panY: -8,
    },
    {
      id: "sigma-jubail",
      name: "Sigma Coatings — Jubail Branch",
      shortName: "Sigma Jubail",
      pinLabel: "Sigma Branch Jubail",
      dioramaTitle: "Sigma Branch Jubail — Industrial Coatings",
      badge: "SIGMA COATINGS • INDUSTRIAL",
      franchiseLabel: "Sigma Coatings Branch",
      summary:
        "Specialized industrial, protective tank-lining & architectural coating systems engineered for Eastern Province facilities.",
      address: BRANCH_CONTACTS["sigma-jubail"].address.en,
      phone: BRANCH_CONTACTS["sigma-jubail"].phone,
      whatsapp: BRANCH_CONTACTS["sigma-jubail"].whatsapp,
      hours: "06:30 AM – 08:30 PM",
      tags: ["SigmaCover Epoxy", "Tank Linings", "Architectural Finishes"],
      mapsUrl: BRANCH_CONTACTS["sigma-jubail"].mapsUrl,
      quoteCategory: "paints",
      xPercent: 54,
      yPercent: 37,
      panX: -4,
      panY: 10,
    },
  ],
  ar: [
    {
      id: "jubail-main",
      name: "شركة الجبيل للتجارة (JCT) — المركز الرئيسي",
      shortName: "الجبيل الرئيسي",
      pinLabel: "الجبيل الرئيسي: العتاد وجوتن",
      dioramaTitle: "الجبيل الرئيسي: العتاد ومركز جوتن",
      badge: "المركز الرئيسي للعتاد • تأسس ١٤٢٢ هـ",
      franchiseLabel: "الفرع الرئيسي • العتاد وجوتن ملتي كالر",
      summary:
        "المركز الرئيسي لعتاد البناء، المعدات الكهربائية، مواسير MEP، المثبتات الإنشائية وتوريد الجملة لمقاولي المنطقة الشرقية منذ ١٤٢٢ هـ.",
      address: BRANCH_CONTACTS["jubail-main"].address.ar,
      phone: BRANCH_CONTACTS["jubail-main"].phone,
      whatsapp: BRANCH_CONTACTS["jubail-main"].whatsapp,
      hours: "٠٦:٣٠ ص – ٠٨:٣٠ م",
      tags: ["العتاد والمعدات", "مواسير MEP", "جوتن ملتي كالر"],
      mapsUrl: BRANCH_CONTACTS["jubail-main"].mapsUrl,
      quoteCategory: "hardware",
      xPercent: 28,
      yPercent: 39,
      panX: 16,
      panY: 10,
    },
    {
      id: "hempel-jubail",
      name: "شركة جبل هب للتجارة (وكيل همبل المعتمد)",
      shortName: "همبل الجبيل (جبل هب)",
      pinLabel: "فرع همبل الجبيل",
      dioramaTitle: "فرع همبل الجبيل — شركة جبل هب للتجارة",
      badge: "وكيل همبل المعتمد • جبل هب",
      franchiseLabel: "شركة جبل هب للتجارة",
      summary:
        "طلاءات الحماية البحرية والهياكل الفولاذية الثقيلة لمشاريع البتروكيماويات والموانئ والبنية التحتية في الخليج.",
      address: BRANCH_CONTACTS["hempel-jubail"].address.ar,
      phone: BRANCH_CONTACTS["hempel-jubail"].phone,
      whatsapp: BRANCH_CONTACTS["hempel-jubail"].whatsapp,
      hours: "٠٦:٣٠ ص – ٠٨:٣٠ م",
      tags: ["إيبوكسي بحري", "معيار ISO 12944", "طلاءات البتروكيماويات"],
      mapsUrl: BRANCH_CONTACTS["hempel-jubail"].mapsUrl,
      quoteCategory: "paints",
      xPercent: 41,
      yPercent: 49,
      panX: 6,
      panY: -2,
    },
    {
      id: "jotun-dammam",
      name: "مركز جوتن المعتمد — الدمام",
      shortName: "جوتن الدمام",
      pinLabel: "فرع جوتن الدمام",
      dioramaTitle: "فرع جوتن الدمام — المدينة الصناعية الأولى",
      badge: "وكيل جوتن المعتمد • ملتي كالر",
      franchiseLabel: "مركز جوتن المعتمد",
      summary:
        "دهانات معمارية داخلية وخارجية، أنظمة جوتاشيلد العاكسة للحرارة +١٢ سنة، وتلوين ملتي كالر الإلكتروني الفوري.",
      address: BRANCH_CONTACTS["jotun-dammam"].address.ar,
      phone: BRANCH_CONTACTS["jotun-dammam"].phone,
      whatsapp: BRANCH_CONTACTS["jotun-dammam"].whatsapp,
      hours: "٠٦:٣٠ ص – ٠٨:٣٠ م",
      tags: ["جوتاشيلد +١٢ سنة", "تلوين ملتي كالر", "فينوماستيك"],
      mapsUrl: BRANCH_CONTACTS["jotun-dammam"].mapsUrl,
      quoteCategory: "paints",
      xPercent: 70,
      yPercent: 56,
      panX: -16,
      panY: -8,
    },
    {
      id: "sigma-jubail",
      name: "دهانات سيجما — فرع الجبيل",
      shortName: "سيجما الجبيل",
      pinLabel: "فرع سيجما الجبيل",
      dioramaTitle: "فرع سيجما الجبيل — الطلاءات الصناعية",
      badge: "سيجما للدهانات • أنظمة صناعية",
      franchiseLabel: "فرع دهانات سيجما",
      summary:
        "أنظمة طلاء صناعية متخصصة وبطانات خزانات وطلاءات حماية معمارية مصممة لمنشآت المنطقة الشرقية.",
      address: BRANCH_CONTACTS["sigma-jubail"].address.ar,
      phone: BRANCH_CONTACTS["sigma-jubail"].phone,
      whatsapp: BRANCH_CONTACTS["sigma-jubail"].whatsapp,
      hours: "٠٦:٣٠ ص – ٠٨:٣٠ م",
      tags: ["سيجما كوفر إيبوكسي", "بطانات الخزانات", "تشطيبات معمارية"],
      mapsUrl: BRANCH_CONTACTS["sigma-jubail"].mapsUrl,
      quoteCategory: "paints",
      xPercent: 54,
      yPercent: 37,
      panX: -4,
      panY: 10,
    },
  ],
};
