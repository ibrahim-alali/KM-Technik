import type { L10n, Locale } from "@/i18n/config";

/**
 * أوقات دوام الكراج — عدّل هنا فقط.
 * الأيام بترقيم JavaScript: الأحد = 0 … السبت = 6
 */
export const hours = {
  timeZone: "Asia/Damascus",
  openDays: [6, 0, 1, 2, 3, 4] as readonly number[], // السبت → الخميس
  open: 8, // 8 صباحاً
  close: 20, // 8 مساءً
  /** نصوص العرض */
  daysLabel: { ar: "السبت – الخميس", en: "Saturday – Thursday" } satisfies L10n,
  timeLabel: { ar: "٨ صباحاً – ٨ مساءً", en: "8:00 AM – 8:00 PM" } satisfies L10n,
  offDay: { ar: "الجمعة", en: "Friday" } satisfies L10n,
  offLabel: { ar: "الجمعة عطلة", en: "Closed on Fridays" } satisfies L10n,
  short: { ar: "السبت–الخميس ٨ص–٨م", en: "Sat–Thu 8 AM–8 PM" } satisfies L10n,
};

const DAY_NAMES: Record<Locale, string[]> = {
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

const TEXT = {
  ar: {
    open: "مفتوح الآن · حتى ٨ مساءً",
    today: "مغلق الآن · يفتح اليوم ٨ صباحاً",
    tomorrow: "مغلق الآن · يفتح غداً ٨ صباحاً",
    on: (day: string) => `مغلق الآن · يفتح ${day} ٨ صباحاً`,
    closed: "مغلق الآن",
  },
  en: {
    open: "Open now · until 8 PM",
    today: "Closed now · opens today at 8 AM",
    tomorrow: "Closed now · opens tomorrow at 8 AM",
    on: (day: string) => `Closed now · opens ${day} at 8 AM`,
    closed: "Closed now",
  },
};

const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export type OpenStatus = { open: boolean; text: string };

/** هل الكراج مفتوح الآن؟ (بتوقيت دمشق مهما كانت منطقة الزائر) */
export function getOpenStatus(date: Date, locale: Locale): OpenStatus {
  const t = TEXT[locale];
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: hours.timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = WEEKDAY_INDEX[get("weekday")];
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const isOpenDay = hours.openDays.includes(day);

  if (isOpenDay && minutes >= hours.open * 60 && minutes < hours.close * 60) {
    return { open: true, text: t.open };
  }
  if (isOpenDay && minutes < hours.open * 60) {
    return { open: false, text: t.today };
  }
  // ابحث عن أقرب يوم دوام قادم
  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    if (hours.openDays.includes(next)) {
      return { open: false, text: i === 1 ? t.tomorrow : t.on(DAY_NAMES[locale][next]) };
    }
  }
  return { open: false, text: t.closed };
}
