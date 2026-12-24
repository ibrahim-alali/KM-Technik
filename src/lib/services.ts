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
import type { L10n } from "@/i18n/config";

/* ═════════ التصنيفات ═════════ */
export const categories = [
  { id: "mechanical", label: { ar: "ميكانيك وصيانة", en: "Mechanics & Maintenance" } },
  { id: "body", label: { ar: "سمكرة ودهان", en: "Bodywork & Paint" } },
  { id: "parts", label: { ar: "قطع غيار", en: "Spare Parts" } },
  { id: "fluids", label: { ar: "غيار زيت", en: "Oil Change" } },
  { id: "care", label: { ar: "غسيل وتلميع وزينة", en: "Wash, Polish & Accessories" } },
] as const satisfies ReadonlyArray<{ id: string; label: L10n }>;

export type CategoryId = (typeof categories)[number]["id"];
export type CategoryFilter = CategoryId | "all";

/** لون مميز لكل تصنيف — from/to لتدرّج رأس البطاقة، و solid للنصوص (بتباين كافٍ مع الأبيض) */
export const categoryAccent: Record<CategoryId, { from: string; to: string; solid: string }> = {
  mechanical: { from: "#10b981", to: "#064e3b", solid: "#047857" },
  body: { from: "#f59e0b", to: "#7c2d12", solid: "#b45309" },
  parts: { from: "#38bdf8", to: "#0c4a6e", solid: "#0369a1" },
  fluids: { from: "#facc15", to: "#713f12", solid: "#a16207" },
  care: { from: "#a78bfa", to: "#4c1d95", solid: "#6d28d9" },
};

/* ═════════ الخدمات ═════════ */
export type Service = {
  id: string;
  order: number;
  category: CategoryId;
  icon: LucideIcon;
  /** صورة خاصة بالخدمة (اختياري) — ضعها في public/images/services/ واكتب مسارها هنا */
  image?: string;
  name: L10n;
  badge: L10n;
  tagline: L10n;
  summary: L10n;
  details: L10n;
};

export const services: Service[] = [
  {
    id: "engine-mechanics",
    order: 1,
    category: "mechanical",
    icon: Wrench,
    name: { ar: "ميكانيك سيارات ديزل وبنزين", en: "Diesel & Petrol Mechanics" },
    badge: { ar: "ميكانيك", en: "Mechanics" },
    tagline: { ar: "ديزل وبنزين", en: "Diesel & petrol" },
    summary: {
      ar: "صيانة ومعالجة أعطال محركات الديزل والبنزين وفق معايير عملية واضحة.",
      en: "Servicing and repair of diesel and petrol engines to clear, practical standards.",
    },
    details: {
      ar: "تشخيص ومعالجة الأعطال الميكانيكية لمحركات الديزل والبنزين، وفحص الأجزاء المتحركة والمنظومات الميكانيكية الأساسية للسيارة بدقة وعناية في مركز KM TECHNIK بدمشق.",
      en: "Diagnosis and repair of mechanical faults in diesel and petrol engines, with careful inspection of moving parts and the car's core mechanical systems at KM TECHNIK in Damascus.",
    },
  },
  {
    id: "wheel-alignment",
    order: 2,
    category: "mechanical",
    icon: Gauge,
    name: { ar: "دوزان ميزان", en: "Wheel Alignment" },
    badge: { ar: "دوزان ميزان", en: "Alignment" },
    tagline: { ar: "ثبات وتوازن", en: "Stability & balance" },
    summary: {
      ar: "ضبط ومعايرة الميزان لتحسين ثبات القيادة وحماية الإطارات.",
      en: "Alignment adjustment and calibration for steadier driving and longer-lasting tyres.",
    },
    details: {
      ar: "ضبط ومعايرة دوزان الميزان لضمان ثبات السيارة على الطريق، وتقليل التآكل غير المنتظم للإطارات، وتحسين استجابة المقود في سوريا - دمشق.",
      en: "Precise wheel alignment to keep your car stable on the road, reduce uneven tyre wear and sharpen steering response.",
    },
  },
  {
    id: "car-maintenance",
    order: 3,
    category: "mechanical",
    icon: ShieldCheck,
    name: { ar: "صيانة سيارات", en: "Car Servicing" },
    badge: { ar: "صيانة سيارات", en: "Servicing" },
    tagline: { ar: "صيانة دورية", en: "Routine service" },
    summary: {
      ar: "صيانة دورية شاملة وفحص النقاط الأساسية للحفاظ على جاهزية السيارة.",
      en: "Comprehensive routine servicing and checks of key points to keep your car road-ready.",
    },
    details: {
      ar: "أعمال الصيانة الدورية والوقائية للسيارات، وفحص النقاط الأساسية للحفاظ على أداء مستقر وموثوقية عالية أثناء الاستخدام اليومي في دمشق.",
      en: "Routine and preventive maintenance with inspection of all key points, for steady performance and dependable everyday driving.",
    },
  },
  {
    id: "bodywork",
    order: 4,
    category: "body",
    icon: Hammer,
    name: { ar: "سمكرة سيارات", en: "Panel Beating & Bodywork" },
    badge: { ar: "سمكرة", en: "Bodywork" },
    tagline: { ar: "إصلاح الهيكل", en: "Body repair" },
    summary: {
      ar: "إصلاح الصدمات والانبعاجات وتقويم أجزاء الهيكل وإعادتها لشكلها الأصلي.",
      en: "Repairing impacts and dents and straightening body panels back to their original shape.",
    },
    details: {
      ar: "معالجة آثار الحوادث والصدمات والانبعاجات، وتقويم وتجهيز أجزاء هيكل السيارة الخارجية بدقة لتعود إلى شكلها الأصلي قبل مرحلة الدهان في مركز KM TECHNIK بدمشق.",
      en: "Repairing accident damage, impacts and dents, and carefully straightening and preparing exterior body panels to their original shape before painting, at KM TECHNIK in Damascus.",
    },
  },
  {
    id: "paint",
    order: 5,
    category: "body",
    icon: PaintBucket,
    name: { ar: "بويا ودهان سيارات", en: "Car Painting" },
    badge: { ar: "بويا ودهان", en: "Paint" },
    tagline: { ar: "مطابقة اللون", en: "Colour matching" },
    summary: {
      ar: "دهان كامل أو جزئي للسيارة مع مطابقة دقيقة للون الأصلي ولمسة نهائية لامعة.",
      en: "Full or partial resprays with an accurate match to the original colour and a glossy finish.",
    },
    details: {
      ar: "تجهيز السطح ودهان السيارة كاملة أو أجزاء منها بالبويا، مع مطابقة اللون الأصلي بعناية والحصول على تشطيب نهائي متجانس ولامع في سوريا - دمشق.",
      en: "Surface preparation and painting of the whole car or individual panels, with careful matching to the original colour for an even, glossy finish.",
    },
  },
  {
    id: "spare-parts",
    order: 6,
    category: "parts",
    icon: Package,
    name: { ar: "قطع غيار سيارات", en: "Spare Parts" },
    badge: { ar: "قطع غيار", en: "Parts" },
    tagline: { ar: "لكل الأنواع", en: "For every make" },
    summary: {
      ar: "توفير قطع الغيار المناسبة لسيارتك وتركيبها ضمن أعمال الصيانة والإصلاح.",
      en: "Sourcing the right spare parts for your car and fitting them as part of servicing and repairs.",
    },
    details: {
      ar: "تأمين قطع الغيار المناسبة لمختلف أنواع السيارات الألمانية واليابانية والأمريكية والكورية والصينية والبريطانية وغيرها، وتركيبها مباشرة ضمن أعمال الصيانة في مركز KM TECHNIK.",
      en: "Sourcing the right parts for German, Japanese, American, Korean, Chinese, British and other cars, and fitting them directly as part of servicing at KM TECHNIK.",
    },
  },
  {
    id: "oil-change",
    order: 7,
    category: "fluids",
    icon: Droplets,
    name: { ar: "غيار زيت", en: "Oil Change" },
    badge: { ar: "غيار زيت", en: "Oil change" },
    tagline: { ar: "حماية المحرك", en: "Engine protection" },
    summary: {
      ar: "تبديل زيت المحرك وفحص المستويات للحفاظ على سلاسة وكفاءة الأداء.",
      en: "Engine oil change and fluid level checks to keep your engine smooth and efficient.",
    },
    details: {
      ar: "خدمة غيار زيت المحرك ومتابعة مستوى الزيوت الأساسية لتقليل الاحتكاك وحماية مكونات المحرك على المدى الطويل داخل مركز KM TECHNIK.",
      en: "Engine oil change and checks of essential fluid levels to reduce friction and protect engine components over the long term at KM TECHNIK.",
    },
  },
  {
    id: "wash-polish",
    order: 8,
    category: "care",
    icon: Sparkles,
    name: { ar: "غسيل وتلميع سيارات", en: "Car Wash & Polish" },
    badge: { ar: "غسيل وتلميع", en: "Wash & polish" },
    tagline: { ar: "نظافة ولمعان", en: "Clean & shiny" },
    summary: {
      ar: "تنظيف شامل وتلميع للهيكل والتفاصيل لإعادة المظهر الأنيق للسيارة.",
      en: "Thorough cleaning and polishing of the body and details to bring back your car's sharp look.",
    },
    details: {
      ar: "غسيل خارجي وداخلي متقن وتلميع يبرز رونق الطلاء والتفاصيل الخارجية والداخلية للسيارة بعناية عالية في مركز KM TECHNIK.",
      en: "Careful exterior and interior washing plus polishing that brings out the shine of the paint and every interior and exterior detail at KM TECHNIK.",
    },
  },
  {
    id: "car-accessories",
    order: 9,
    category: "care",
    icon: Car,
    name: { ar: "زينة سيارات", en: "Car Accessories" },
    badge: { ar: "زينة سيارات", en: "Accessories" },
    tagline: { ar: "لمسات وتجهيز", en: "Finishing touches" },
    summary: {
      ar: "إكسسوارات ولمسات زينة تضيف طابعاً عملياً وجمالياً للسيارة.",
      en: "Accessories and styling touches that add practicality and character to your car.",
    },
    details: {
      ar: "توفير وتركيب إكسسوارات ولمسات الزينة الداخلية والخارجية للسيارات بما يمنح سيارتك مظهراً مرتباً ومميزاً في سوريا - دمشق.",
      en: "Supplying and fitting interior and exterior accessories and styling touches to give your car a neat, distinctive look.",
    },
  },
];

/* ═════════ آلية العمل ═════════ */
export type Step = { icon: LucideIcon; title: L10n; text: L10n };

export const workflows: Array<{ id: string; label: L10n; steps: Step[] }> = [
  {
    id: "mech",
    label: { ar: "الميكانيك والصيانة", en: "Mechanics & Servicing" },
    steps: [
      {
        icon: Search,
        title: { ar: "الفحص والمعاينة", en: "Inspection" },
        text: {
          ar: "نحدد احتياج السيارة بدقة سواء كانت محرك ديزل أو بنزين أو تحتاج لضبط دوزان الميزان.",
          en: "We pinpoint exactly what your car needs — diesel or petrol engine work, or a wheel alignment.",
        },
      },
      {
        icon: Wrench,
        title: { ar: "الصيانة وغيار الزيت", en: "Servicing & Oil Change" },
        text: {
          ar: "ننفذ أعمال الميكانيك والصيانة وتبديل الزيت، ونركّب قطع الغيار المناسبة وفق خطوات واضحة ومرتبة.",
          en: "We carry out the mechanical work, servicing and oil change, and fit the right parts in clear, orderly steps.",
        },
      },
      {
        icon: CheckCircle2,
        title: { ar: "جاهزية التسليم", en: "Ready for Pickup" },
        text: {
          ar: "تُسلّم السيارة بعد التحقق من إنجاز العمل المطلوب لتكون جاهزة للطريق في دمشق.",
          en: "Your car is handed back once we've checked the work is done, ready for the road.",
        },
      },
    ],
  },
  {
    id: "body",
    label: { ar: "السمكرة والدهان", en: "Bodywork & Paint" },
    steps: [
      {
        icon: ScanSearch,
        title: { ar: "تقييم الضرر", en: "Damage Assessment" },
        text: {
          ar: "نعاين الصدمات والانبعاجات وحالة الطلاء لنحدد الأجزاء التي تحتاج إلى سمكرة أو دهان.",
          en: "We examine impacts, dents and paintwork to decide which panels need bodywork or paint.",
        },
      },
      {
        icon: Hammer,
        title: { ar: "السمكرة والتجهيز", en: "Bodywork & Prep" },
        text: {
          ar: "نقوّم الهيكل ونعالج الانبعاجات ونجهّز السطح ليكون جاهزاً لاستقبال البويا.",
          en: "We straighten the body, repair dents and prepare the surface for paint.",
        },
      },
      {
        icon: Palette,
        title: { ar: "الدهان والتشطيب", en: "Paint & Finish" },
        text: {
          ar: "دهان بلون مطابق للأصل وتشطيب نهائي لامع يعيد لسيارتك مظهرها الجديد.",
          en: "A colour-matched paint job and glossy finish that make your car look new again.",
        },
      },
    ],
  },
  {
    id: "wash",
    label: { ar: "الغسيل والتلميع والزينة", en: "Wash, Polish & Accessories" },
    steps: [
      {
        icon: Droplets,
        title: { ar: "الغسيل والتنظيف", en: "Wash & Clean" },
        text: {
          ar: "إزالة الأتربة والشوائب وتنظيف السيارة بعناية لتحضيرها للتلميع أو الزينة.",
          en: "We remove dust and grime and clean the car carefully, ready for polishing or accessories.",
        },
      },
      {
        icon: Sparkles,
        title: { ar: "التلميع واللمسات", en: "Polish & Details" },
        text: {
          ar: "إبراز لمعان الطلاء وتنسيق تفاصيل السيارة وإكسسوارات الزينة المطلوبة.",
          en: "We bring out the shine in the paint and fit the details and accessories you've chosen.",
        },
      },
      {
        icon: Car,
        title: { ar: "مظهر متجدد", en: "Like New" },
        text: {
          ar: "استلم سيارتك بمظهر نظيف ومرتب يليق بمركز KM TECHNIK.",
          en: "Drive away in a clean, refreshed car worthy of KM TECHNIK.",
        },
      },
    ],
  },
];
