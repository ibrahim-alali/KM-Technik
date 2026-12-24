import { Languages } from "lucide-react";
import { homePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { cn } from "@/lib/utils";

type LanguageSwitchProps = { locale: Locale; className?: string; full?: boolean };

/** زر التبديل بين العربية والإنجليزية */
export function LanguageSwitch({ locale, className, full }: LanguageSwitchProps) {
  const t = getDictionary(locale).lang;
  const other: Locale = locale === "ar" ? "en" : "ar";
  const visible = full ? t.switchTo : t.short;

  return (
    <a
      href={homePath(other)}
      hrefLang={other}
      lang={other}
      aria-label={`${visible} — ${t.switchLabel}`}
      title={t.switchLabel}
      className={cn(
        "h-11 rounded-xl border border-line bg-white hover:border-primary hover:text-primary text-ink-soft font-bold inline-flex items-center justify-center gap-2 transition shrink-0",
        full ? "w-full px-4 text-[15px]" : "px-3 text-sm",
        className,
      )}
    >
      <Languages className="w-4 h-4" aria-hidden />
      <span>{visible}</span>
    </a>
  );
}
