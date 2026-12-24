import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** ملف تعريف التطبيق — يسمح بإضافة الموقع إلى الشاشة الرئيسية للموبايل */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KM TECHNIK — مركز صيانة السيارات",
    short_name: site.name,
    description: "ميكانيك، سمكرة ودهان، قطع غيار وصيانة لجميع أنواع السيارات في دمشق",
    start_url: "/",
    display: "standalone",
    background_color: "#f9fafb",
    theme_color: site.themeColor,
    lang: "ar",
    dir: "rtl",
    icons: [{ src: "/icon.jpg", sizes: "1024x1024", type: "image/jpeg", purpose: "any" }],
  };
}
