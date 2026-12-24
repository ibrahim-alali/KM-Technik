import type { L10n } from "@/i18n/config";

/** أنواع السيارات التي يخدمها المركز حسب بلد المنشأ — عدّل الأمثلة كما تريد */
export type CarOrigin = {
  id: string;
  /** رمز البلد يظهر في الشارة */
  code: string;
  label: L10n;
  brands: L10n[];
};

const b = (ar: string, en: string): L10n => ({ ar, en });

export const carOrigins: CarOrigin[] = [
  {
    id: "german",
    code: "DE",
    label: b("ألماني", "German"),
    brands: [b("مرسيدس", "Mercedes-Benz"), b("BMW", "BMW"), b("أودي", "Audi"), b("فولكس فاجن", "Volkswagen"), b("بورشه", "Porsche"), b("أوبل", "Opel")],
  },
  {
    id: "japanese",
    code: "JP",
    label: b("ياباني", "Japanese"),
    brands: [b("تويوتا", "Toyota"), b("نيسان", "Nissan"), b("هوندا", "Honda"), b("ميتسوبيشي", "Mitsubishi"), b("مازدا", "Mazda"), b("سوزوكي", "Suzuki")],
  },
  {
    id: "american",
    code: "US",
    label: b("أمريكي", "American"),
    brands: [b("فورد", "Ford"), b("شيفروليه", "Chevrolet"), b("جيب", "Jeep"), b("دودج", "Dodge"), b("GMC", "GMC"), b("كاديلاك", "Cadillac")],
  },
  {
    id: "korean",
    code: "KR",
    label: b("كوري", "Korean"),
    brands: [b("هيونداي", "Hyundai"), b("كيا", "Kia"), b("جينيسيس", "Genesis"), b("سانغ يونغ", "SsangYong")],
  },
  {
    id: "chinese",
    code: "CN",
    label: b("صيني", "Chinese"),
    brands: [b("شيري", "Chery"), b("جيلي", "Geely"), b("BYD", "BYD"), b("شانجان", "Changan"), b("هافال", "Haval"), b("MG", "MG")],
  },
  {
    id: "british",
    code: "GB",
    label: b("بريطاني", "British"),
    brands: [b("لاند روفر", "Land Rover"), b("رينج روفر", "Range Rover"), b("جاكوار", "Jaguar"), b("ميني", "MINI"), b("بنتلي", "Bentley")],
  },
  {
    id: "french",
    code: "FR",
    label: b("فرنسي", "French"),
    brands: [b("بيجو", "Peugeot"), b("رينو", "Renault"), b("سيتروين", "Citroën")],
  },
  {
    id: "other",
    code: "+",
    label: b("وغيرها", "And more"),
    brands: [b("إيطالي", "Italian"), b("سويدي", "Swedish"), b("تشيكي", "Czech"), b("وأي نوع آخر", "Any other make")],
  },
];

/** نص مختصر يُستخدم في الفقرات */
export const carOriginsSummary: L10n = {
  ar: "ألماني، ياباني، أمريكي، كوري، صيني، بريطاني، فرنسي وغيرها",
  en: "German, Japanese, American, Korean, Chinese, British, French and more",
};
