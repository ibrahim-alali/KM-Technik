import { Clock, MapPin, Phone } from "lucide-react";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { formatNumber, tr, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { hours } from "@/lib/hours";
import { contacts, navLinks, site } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.footer;

  return (
    <footer className="bg-ink text-white/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3">
              <Logo className="border-white/15" />
              <span className="text-[19px] font-extrabold text-white">{site.name}</span>
            </a>
            <p className="mt-4 leading-7 max-w-md text-sm">{t.about}</p>
            <SocialLinks locale={locale} tone="dark" className="mt-5" />
          </div>

          <div>
            <p className="text-sm font-extrabold text-white">{t.sections}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-primary transition">
                    {dict.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-extrabold text-white">{t.contact}</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2 text-white font-bold">
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden />
                <span>{site.address.full[locale]}</span>
              </li>
              {contacts.map((c) => (
                <li key={c.tel}>
                  <a
                    href={`tel:${c.tel}`}
                    className="flex items-center gap-2 text-white font-bold hover:text-primary transition"
                  >
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden />
                    <span>{tr(c.name, locale)}:</span>
                    <span dir="ltr" className="num">
                      {c.number}
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden />
                <span>
                  {hours.daysLabel[locale]}: {hours.timeLabel[locale]}
                  <br />
                  <span className="text-white/60">{hours.offLabel[locale]}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>
            © <span className="num">{formatNumber(site.copyrightYear, locale)}</span> <bdi>{site.name}</bdi>. {t.rights}
          </p>
          <LanguageSwitch
            locale={locale}
            className="bg-white/5! border-white/15! text-white/80! hover:text-white! hover:border-primary!"
          />
        </div>
      </div>
    </footer>
  );
}
