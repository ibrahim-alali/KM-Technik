import type { L10n, Locale } from "@/i18n/config";

/**
 * رابط الموقع الأساسي (يُستخدم في الـ SEO وخريطة الموقع):
 * 1. NEXT_PUBLIC_SITE_URL إن وُضع (الدومين الخاص بك)
 * 2. رابط الإنتاج على Vercel تلقائياً
 * 3. localhost أثناء التطوير
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** إعدادات الموقع العامة — عدّل هنا لتتغير في كل الصفحات وباللغتين */
export const site = {
  name: "KM TECHNIK",
  location: { ar: "سوريا - دمشق", en: "Damascus, Syria" } satisfies L10n,
  countryCode: "SY",
  url: resolveSiteUrl(),
  themeColor: "#047857",
  copyrightYear: 2026,
  /** العنوان التفصيلي */
  address: {
    full: { ar: "٦ تشرين، دمشق، سوريا", en: "6th Tishreen, Damascus, Syria" } satisfies L10n,
    street: "6th Tishreen",
    city: "Damascus",
  },
  /** موقع الكراج على الخريطة */
  geo: {
    lat: 33.541815,
    lng: 36.341953,
    /** رابط المشاركة من خرائط Google */
    mapsUrl: "https://maps.app.goo.gl/LZHHNPFfSZwY9ghcA",
  },
  images: {
    logo: "/images/logo.jpg",
    garage: "/images/garage-front.jpg",
    /** صورة المشاركة على واتساب وفيسبوك (1200×630) */
    og: "/images/og-image.jpg",
  },
};

/** واتساب الكراج — الرقم بالصيغة الدولية بدون + أو مسافات */
export const whatsapp = {
  number: "963954630087",
  display: "+963 954 630 087",
};

/** رابط محادثة واتساب مع رسالة جاهزة (اختياري) */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** أرقام التواصل — number للعرض، tel بالصيغة الدولية للاتصال */
export const contacts: Array<{ name: L10n; number: string; tel: string }> = [
  { name: { ar: "ماجد", en: "Majd" }, number: "+963 954 630 087", tel: "+963954630087" },
];

/** حسابات الكراج على مواقع التواصل */
export const socials = [
  {
    id: "facebook",
    label: { ar: "فيسبوك", en: "Facebook" },
    handle: "KM TECHNIK",
    href: "https://www.facebook.com/share/1JWHSrvfhz/",
  },
  {
    id: "instagram",
    label: { ar: "إنستغرام", en: "Instagram" },
    handle: "@kmtechnik.sy",
    href: "https://www.instagram.com/kmtechnik.sy/",
  },
] as const;

export type SocialId = (typeof socials)[number]["id"];

/** روابط القائمة — النصوص في src/i18n/ui.ts */
export const navLinks = [
  { href: "#services", key: "services" },
  { href: "#makes", key: "makes" },
  { href: "#how", key: "how" },
  { href: "#why", key: "why" },
  { href: "#location", key: "location" },
] as const;

/** رابط الخريطة المضمّنة (لا يحتاج مفتاح API) */
export const mapEmbedUrl = (locale: Locale) =>
  `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&hl=${locale}&z=16&output=embed`;

/** يفتح الاتجاهات من موقع الزائر إلى الكراج مباشرة */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
