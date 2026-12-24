/** إعدادات اللغات — العربية هي الأساسية وتظهر على "/" والإنجليزية على "/en" */
export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** مسار الصفحة الرئيسية لكل لغة */
export const homePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

/** نص مترجم: قيمة لكل لغة */
export type L10n = Record<Locale, string>;

/** يختار النص المناسب للغة */
export function tr(value: L10n | string, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

/** أرقام عربية للعربية وأرقام لاتينية للإنجليزية */
export function formatNumber(value: number | string, locale: Locale): string {
  return locale === "ar" ? String(value).replace(/\d/g, (d) => AR_DIGITS[Number(d)]) : String(value);
}
