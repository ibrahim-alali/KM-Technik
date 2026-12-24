import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { whatsappLink } from "@/lib/site";

/** زر واتساب دائري ثابت في الزاوية — يظهر على الكمبيوتر فقط */
export function FloatingContact({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).whatsapp;
  return (
    <a
      href={whatsappLink(t.greeting + " ")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating}
      title={t.floating}
      className="hidden md:grid fixed bottom-6 end-6 z-[60] h-14 w-14 rounded-full bg-[#25D366] text-white place-items-center shadow-lift hover:scale-110 transition"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
