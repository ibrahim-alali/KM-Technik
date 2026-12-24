import { tr, type Locale } from "@/i18n/config";
import { socials, type SocialId } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";

const icons: Record<SocialId, typeof FacebookIcon> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

const brandBg: Record<SocialId, string> = {
  facebook: "bg-[#1877F2] hover:bg-[#166fe0]",
  instagram: "bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)] hover:brightness-110",
};

type SocialLinksProps = {
  locale: Locale;
  /** icons: دوائر صغيرة · buttons: أزرار كاملة بالاسم */
  variant?: "icons" | "buttons";
  /** لون الأيقونات الصغيرة حسب خلفية القسم */
  tone?: "light" | "dark";
  className?: string;
};

export function SocialLinks({ locale, variant = "icons", tone = "light", className }: SocialLinksProps) {
  return (
    <ul className={cn("flex gap-2.5", variant === "buttons" && "flex-col sm:flex-row", className)}>
      {socials.map((s) => {
        const Icon = icons[s.id];
        const label = tr(s.label, locale);
        return (
          <li key={s.id} className={cn(variant === "buttons" && "flex-1")}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} — ${s.handle}`}
              title={`${label}: ${s.handle}`}
              className={cn(
                "transition active:scale-95",
                variant === "icons" &&
                  cn(
                    "h-10 w-10 rounded-xl grid place-items-center border",
                    tone === "dark"
                      ? "bg-white/5 border-white/10 text-white/80 hover:bg-primary hover:border-primary hover:text-white"
                      : "bg-white border-line text-ink-soft hover:bg-primary hover:border-primary hover:text-white",
                  ),
                variant === "buttons" &&
                  cn("h-12 w-full px-4 rounded-xl text-white text-sm font-bold inline-flex items-center justify-center gap-2", brandBg[s.id]),
              )}
            >
              <Icon className="w-5 h-5" />
              {variant === "buttons" && <span>{label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
