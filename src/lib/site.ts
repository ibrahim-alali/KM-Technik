/** إعدادات الموقع العامة — عدّل هنا لتتغير في كل الصفحات */
export const site = {
  name: "KM TECHNIK",
  location: "سوريا - دمشق",
  city: "دمشق",
  countryCode: "SY",
  title: "KM TECHNIK — ميكانيك وسمكرة ودهان وقطع غيار لجميع أنواع السيارات | سوريا - دمشق",
  description:
    "مركز KM TECHNIK في سوريا - دمشق: ميكانيك سيارات ديزل وبنزين، سمكرة وبويا ودهان، قطع غيار، دوزان ميزان، صيانة، غيار زيت، غسيل وتلميع وزينة سيارات — لجميع أنواع السيارات الألمانية واليابانية والأمريكية والكورية والصينية والبريطانية.",
  /** ضع رابط الموقع الحقيقي في ملف .env.local بالمتغير NEXT_PUBLIC_SITE_URL */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  themeColor: "#059669",
  copyrightYear: 2026,
  images: {
    logo: "/images/logo.jpg",
    garage: "/images/garage-front.jpg",
  },
} as const;

export const navLinks = [
  { href: "#services", label: "الخدمات" },
  { href: "#makes", label: "أنواع السيارات" },
  { href: "#how", label: "آلية العمل" },
  { href: "#impact", label: "إنجازاتنا" },
  { href: "#location", label: "الموقع والتواصل" },
] as const;
