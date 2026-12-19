/** إعدادات الموقع العامة — عدّل هنا لتتغير في كل الصفحات */
export const site = {
  name: "KM TECHNIK",
  location: "سوريا - دمشق",
  city: "دمشق",
  countryCode: "SY",
  title: "KM TECHNIK — مركز ميكانيك وصيانة وغسيل السيارات | سوريا - دمشق",
  description:
    "مركز KM TECHNIK في سوريا - دمشق: ميكانيك سيارات ديزل وبنزين، دوزان ميزان، صيانة سيارات، غيار زيت، غسيل وتلميع سيارات، وزينة سيارات.",
  /** ضع رابط الموقع الحقيقي في ملف .env.local بالمتغير NEXT_PUBLIC_SITE_URL */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  themeColor: "#059669",
  copyrightYear: 2026,
  images: {
    logo: "/images/logo.jpg",
    garage: "/images/garage.jpg",
  },
} as const;

export const navLinks = [
  { href: "#services", label: "الخدمات" },
  { href: "#how", label: "آلية العمل" },
  { href: "#impact", label: "إنجازاتنا" },
  { href: "#location", label: "الموقع والتواصل" },
] as const;
