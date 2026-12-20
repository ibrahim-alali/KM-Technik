import {
  Car,
  CheckCircle2,
  Droplets,
  Gauge,
  Hammer,
  Package,
  PaintBucket,
  Palette,
  ScanSearch,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ═════════ التصنيفات ═════════ */
export const categories = [
  { id: "mechanical", label: "ميكانيك وصيانة" },
  { id: "body", label: "سمكرة ودهان" },
  { id: "parts", label: "قطع غيار" },
  { id: "fluids", label: "غيار زيت" },
  { id: "care", label: "غسيل وتلميع وزينة" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type CategoryFilter = CategoryId | "all";

/** لون مميز لكل تصنيف — يظهر في رأس بطاقة الخدمة وشارتها */
export const categoryAccent: Record<CategoryId, { from: string; to: string; solid: string }> = {
  mechanical: { from: "#10b981", to: "#064e3b", solid: "#059669" },
  body: { from: "#f59e0b", to: "#7c2d12", solid: "#d97706" },
  parts: { from: "#38bdf8", to: "#0c4a6e", solid: "#0284c7" },
  fluids: { from: "#facc15", to: "#713f12", solid: "#ca8a04" },
  care: { from: "#a78bfa", to: "#4c1d95", solid: "#7c3aed" },
};

/* ═════════ الخدمات ═════════ */
export type Service = {
  id: string;
  order: number;
  category: CategoryId;
  name: string;
  badge: string;
  icon: LucideIcon;
  /** صورة خاصة بالخدمة (اختياري) — ضعها في public/images/services/ واكتب مسارها هنا */
  image?: string;
  tagline: string;
  summary: string;
  details: string;
};

export const services: Service[] = [
  {
    id: "engine-mechanics",
    order: 1,
    category: "mechanical",
    name: "ميكانيك سيارات ديزل وبنزين",
    badge: "ميكانيك",
    icon: Wrench,
    tagline: "ديزل وبنزين",
    summary: "صيانة ومعالجة أعطال محركات الديزل والبنزين وفق معايير عملية واضحة.",
    details:
      "تشخيص ومعالجة الأعطال الميكانيكية لمحركات الديزل والبنزين، وفحص الأجزاء المتحركة والمنظومات الميكانيكية الأساسية للسيارة بدقة وعناية في مركز KM TECHNIK بدمشق.",
  },
  {
    id: "wheel-alignment",
    order: 2,
    category: "mechanical",
    name: "دوزان ميزان",
    badge: "دوزان ميزان",
    icon: Gauge,
    tagline: "ثبات وتوازن",
    summary: "ضبط ومعايرة الميزان لتحسين ثبات القيادة وحماية الإطارات.",
    details:
      "ضبط ومعايرة دوزان الميزان لضمان ثبات السيارة على الطريق، وتقليل التآكل غير المنتظم للإطارات، وتحسين استجابة المقود في سوريا - دمشق.",
  },
  {
    id: "car-maintenance",
    order: 3,
    category: "mechanical",
    name: "صيانة سيارات",
    badge: "صيانة سيارات",
    icon: ShieldCheck,
    tagline: "صيانة دورية",
    summary: "صيانة دورية شاملة وفحص النقاط الأساسية للحفاظ على جاهزية السيارة.",
    details:
      "أعمال الصيانة الدورية والوقائية للسيارات، وفحص النقاط الأساسية للحفاظ على أداء مستقر وموثوقية عالية أثناء الاستخدام اليومي في دمشق.",
  },
  {
    id: "bodywork",
    order: 4,
    category: "body",
    name: "سمكرة سيارات",
    badge: "سمكرة",
    icon: Hammer,
    tagline: "إصلاح الهيكل",
    summary: "إصلاح الصدمات والانبعاجات وتقويم أجزاء الهيكل وإعادتها لشكلها الأصلي.",
    details:
      "معالجة آثار الحوادث والصدمات والانبعاجات، وتقويم وتجهيز أجزاء هيكل السيارة الخارجية بدقة لتعود إلى شكلها الأصلي قبل مرحلة الدهان في مركز KM TECHNIK بدمشق.",
  },
  {
    id: "paint",
    order: 5,
    category: "body",
    name: "بويا ودهان سيارات",
    badge: "بويا ودهان",
    icon: PaintBucket,
    tagline: "مطابقة اللون",
    summary: "دهان كامل أو جزئي للسيارة مع مطابقة دقيقة للون الأصلي ولمسة نهائية لامعة.",
    details:
      "تجهيز السطح ودهان السيارة كاملة أو أجزاء منها بالبويا، مع مطابقة اللون الأصلي بعناية والحصول على تشطيب نهائي متجانس ولامع في سوريا - دمشق.",
  },
  {
    id: "spare-parts",
    order: 6,
    category: "parts",
    name: "قطع غيار سيارات",
    badge: "قطع غيار",
    icon: Package,
    tagline: "لكل الأنواع",
    summary: "توفير قطع الغيار المناسبة لسيارتك وتركيبها ضمن أعمال الصيانة والإصلاح.",
    details:
      "تأمين قطع الغيار المناسبة لمختلف أنواع السيارات الألمانية واليابانية والأمريكية والكورية والصينية والبريطانية وغيرها، وتركيبها مباشرة ضمن أعمال الصيانة في مركز KM TECHNIK.",
  },
  {
    id: "oil-change",
    order: 7,
    category: "fluids",
    name: "غيار زيت",
    badge: "غيار زيت",
    icon: Droplets,
    tagline: "حماية المحرك",
    summary: "تبديل زيت المحرك وفحص المستويات للحفاظ على سلاسة وكفاءة الأداء.",
    details:
      "خدمة غيار زيت المحرك ومتابعة مستوى الزيوت الأساسية لتقليل الاحتكاك وحماية مكونات المحرك على المدى الطويل داخل مركز KM TECHNIK.",
  },
  {
    id: "wash-polish",
    order: 8,
    category: "care",
    name: "غسيل وتلميع سيارات",
    badge: "غسيل وتلميع",
    icon: Sparkles,
    tagline: "نظافة ولمعان",
    summary: "تنظيف شامل وتلميع للهيكل والتفاصيل لإعادة المظهر الأنيق للسيارة.",
    details:
      "غسيل خارجي وداخلي متقن وتلميع يبرز رونق الطلاء والتفاصيل الخارجية والداخلية للسيارة بعناية عالية في مركز KM TECHNIK.",
  },
  {
    id: "car-accessories",
    order: 9,
    category: "care",
    name: "زينة سيارات",
    badge: "زينة سيارات",
    icon: Car,
    tagline: "لمسات وتجهيز",
    summary: "إكسسوارات ولمسات زينة تضيف طابعاً عملياً وجمالياً للسيارة.",
    details:
      "توفير وتركيب إكسسوارات ولمسات الزينة الداخلية والخارجية للسيارات بما يمنح سيارتك مظهراً مرتباً ومميزاً في سوريا - دمشق.",
  },
];

/* ═════════ آلية العمل ═════════ */
export type Step = { icon: LucideIcon; title: string; text: string };

export const workflows: Array<{ id: string; label: string; steps: Step[] }> = [
  {
    id: "mech",
    label: "الميكانيك والصيانة",
    steps: [
      {
        icon: Search,
        title: "الفحص والمعاينة",
        text: "نحدد احتياج السيارة بدقة سواء كانت محرك ديزل أو بنزين أو تحتاج لضبط دوزان الميزان.",
      },
      {
        icon: Wrench,
        title: "الصيانة وغيار الزيت",
        text: "ننفذ أعمال الميكانيك والصيانة وتبديل الزيت، ونركّب قطع الغيار المناسبة وفق خطوات واضحة ومرتبة.",
      },
      {
        icon: CheckCircle2,
        title: "جاهزية التسليم",
        text: "تُسلّم السيارة بعد التحقق من إنجاز العمل المطلوب لتكون جاهزة للطريق في دمشق.",
      },
    ],
  },
  {
    id: "body",
    label: "السمكرة والدهان",
    steps: [
      {
        icon: ScanSearch,
        title: "تقييم الضرر",
        text: "نعاين الصدمات والانبعاجات وحالة الطلاء لنحدد الأجزاء التي تحتاج إلى سمكرة أو دهان.",
      },
      {
        icon: Hammer,
        title: "السمكرة والتجهيز",
        text: "نقوّم الهيكل ونعالج الانبعاجات ونجهّز السطح ليكون جاهزاً لاستقبال البويا.",
      },
      {
        icon: Palette,
        title: "الدهان والتشطيب",
        text: "دهان بلون مطابق للأصل وتشطيب نهائي لامع يعيد لسيارتك مظهرها الجديد.",
      },
    ],
  },
  {
    id: "wash",
    label: "الغسيل والتلميع والزينة",
    steps: [
      {
        icon: Droplets,
        title: "الغسيل والتنظيف",
        text: "إزالة الأتربة والشوائب وتنظيف السيارة بعناية لتحضيرها للتلميع أو الزينة.",
      },
      {
        icon: Sparkles,
        title: "التلميع واللمسات",
        text: "إبراز لمعان الطلاء وتنسيق تفاصيل السيارة وإكسسوارات الزينة المطلوبة.",
      },
      {
        icon: Car,
        title: "مظهر متجدد",
        text: "استلم سيارتك بمظهر نظيف ومرتب يليق بمركز KM TECHNIK.",
      },
    ],
  },
];
