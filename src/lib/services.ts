import {
  Car,
  CheckCircle2,
  Droplets,
  Gauge,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ═════════ التصنيفات ═════════ */
export const categories = [
  { id: "mechanical", label: "ميكانيك وصيانة" },
  { id: "fluids", label: "غيار زيت" },
  { id: "care", label: "غسيل وتلميع وزينة" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type CategoryFilter = CategoryId | "all";

/* ═════════ الخدمات ═════════ */
export type Service = {
  id: string;
  order: number;
  category: CategoryId;
  name: string;
  badge: string;
  icon: LucideIcon;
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
    id: "oil-change",
    order: 4,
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
    order: 5,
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
    order: 6,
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
        text: "ننفذ أعمال الميكانيك والصيانة وتبديل الزيت وفق خطوات واضحة ومرتبة.",
      },
      {
        icon: CheckCircle2,
        title: "جاهزية التسليم",
        text: "تُسلّم السيارة بعد التحقق من إنجاز العمل المطلوب لتكون جاهزة للطريق في دمشق.",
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
