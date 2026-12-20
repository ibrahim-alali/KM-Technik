/** أنواع السيارات التي يخدمها المركز حسب بلد المنشأ — عدّل الأمثلة كما تريد */
export type CarOrigin = {
  id: string;
  /** رمز البلد يظهر في الشارة */
  code: string;
  label: string;
  brands: string[];
};

export const carOrigins: CarOrigin[] = [
  { id: "german", code: "DE", label: "ألماني", brands: ["مرسيدس", "BMW", "أودي", "فولكس فاجن", "بورشه", "أوبل"] },
  { id: "japanese", code: "JP", label: "ياباني", brands: ["تويوتا", "نيسان", "هوندا", "ميتسوبيشي", "مازدا", "سوزوكي"] },
  { id: "american", code: "US", label: "أمريكي", brands: ["فورد", "شيفروليه", "جيب", "دودج", "GMC", "كاديلاك"] },
  { id: "korean", code: "KR", label: "كوري", brands: ["هيونداي", "كيا", "جينيسيس", "سانغ يونغ"] },
  { id: "chinese", code: "CN", label: "صيني", brands: ["شيري", "جيلي", "BYD", "شانجان", "هافال", "MG"] },
  { id: "british", code: "GB", label: "بريطاني", brands: ["لاند روفر", "رينج روفر", "جاكوار", "ميني", "بنتلي"] },
  { id: "french", code: "FR", label: "فرنسي", brands: ["بيجو", "رينو", "سيتروين"] },
  { id: "other", code: "+", label: "وغيرها", brands: ["إيطالي", "سويدي", "تشيكي", "وأي نوع آخر"] },
];

/** نص مختصر يُستخدم في الفقرات */
export const carOriginsSummary = "ألماني، ياباني، أمريكي، كوري، صيني، بريطاني، فرنسي وغيرها";
