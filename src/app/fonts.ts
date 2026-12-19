import localFont from "next/font/local";

/**
 * الخطوط مستضافة محلياً داخل المشروع (src/fonts) — لا تحتاج اتصالاً بـ Google Fonts
 * أثناء البناء، وتُحمَّل من نفس نطاق الموقع بسرعة ودون انزياح في التصميم.
 * Tajawal مقسوم إلى ملفين (عربي ولاتيني) ويختار المتصفح المناسب لكل حرف.
 */

export const tajawalArabic = localFont({
  variable: "--font-tajawal-ar",
  display: "swap",
  src: [
    { path: "../fonts/tajawal-arabic-300-normal.woff2", weight: "300" },
    { path: "../fonts/tajawal-arabic-400-normal.woff2", weight: "400" },
    { path: "../fonts/tajawal-arabic-500-normal.woff2", weight: "500" },
    { path: "../fonts/tajawal-arabic-700-normal.woff2", weight: "700" },
    { path: "../fonts/tajawal-arabic-800-normal.woff2", weight: "800" },
    { path: "../fonts/tajawal-arabic-900-normal.woff2", weight: "900" },
  ],
});

export const tajawalLatin = localFont({
  variable: "--font-tajawal-latin",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/tajawal-latin-300-normal.woff2", weight: "300" },
    { path: "../fonts/tajawal-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/tajawal-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/tajawal-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/tajawal-latin-800-normal.woff2", weight: "800" },
    { path: "../fonts/tajawal-latin-900-normal.woff2", weight: "900" },
  ],
});

export const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: "../fonts/inter-latin-variable.woff2",
  weight: "100 900",
});

export const fontVariables = [tajawalArabic.variable, tajawalLatin.variable, inter.variable].join(" ");
