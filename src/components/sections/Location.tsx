import { ArrowUp, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { GarageMap } from "@/components/sections/GarageMap";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { OpenStatusBadge } from "@/components/ui/OpenStatusBadge";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { tr, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { hours } from "@/lib/hours";
import { contacts, site, whatsappLink } from "@/lib/site";

export function Location({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.location;
  return (
    <section id="location" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <Reveal className="lg:col-span-7 rounded-3xl bg-ink text-white p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-16 -end-16 h-56 w-56 rounded-full bg-primary/25 blur-2xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-white/10 text-primary-light text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" aria-hidden />
                {site.address.full[locale]}
              </span>
              <h2 className="mt-5 text-2xl sm:text-3xl font-extrabold leading-snug">{t.title}</h2>
              <p className="mt-3 text-white/75 leading-7 max-w-xl">
                {t.textBefore} <strong className="text-white">{site.location[locale]}</strong> {t.textAfter}
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-[14px]">
                {t.offered.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 bg-white/5 rounded-xl px-4 py-3 border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 rounded-3xl bg-primary-wash border border-primary-light p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <Logo size={64} className="rounded-2xl border-primary-light" />
              <h3 className="mt-5 text-2xl font-extrabold text-ink">{t.address}</h3>
              <p className="mt-2 text-lg font-extrabold text-primary-darker">{site.address.full[locale]}</p>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-sm font-extrabold text-ink flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-primary" aria-hidden />
                  {t.hours}
                </p>
                <OpenStatusBadge locale={locale} className="h-8 border border-primary-light" />
              </div>
              <dl className="mt-3 bg-white rounded-2xl border border-primary-light divide-y divide-line text-sm">
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <dt className="font-bold text-ink">{hours.daysLabel[locale]}</dt>
                  <dd className="font-extrabold text-primary-darker">{hours.timeLabel[locale]}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <dt className="font-bold text-ink">{hours.offDay[locale]}</dt>
                  <dd className="font-extrabold text-red-600">{t.off}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <p className="text-sm font-extrabold text-ink">{t.contact}</p>
              <ul className="mt-3 space-y-2.5">
                {contacts.map((c) => (
                  <li
                    key={c.tel}
                    className="bg-white rounded-2xl border border-primary-light p-4"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-bold text-ink-mute">{tr(c.name, locale)}</p>
                      <p dir="ltr" className="text-base sm:text-lg font-extrabold num text-ink whitespace-nowrap">
                        {c.number}
                      </p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <a
                        href={`tel:${c.tel}`}
                        aria-label={t.callAria(tr(c.name, locale), c.number)}
                        className="h-11 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition"
                      >
                        <Phone className="w-4 h-4" aria-hidden />
                        {t.call}
                      </a>
                      <a
                        href={whatsappLink(dict.whatsapp.greeting + " ")}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.whatsappAria(tr(c.name, locale))}
                        className="h-11 rounded-xl bg-[#25D366] hover:brightness-95 text-ink text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        {t.whatsapp}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="text-sm font-extrabold text-ink">{t.follow}</p>
              <SocialLinks locale={locale} variant="buttons" className="mt-3" />
            </div>

            <a
              href="#services"
              className="mt-3 w-full h-12 px-6 rounded-xl bg-white border border-primary-light hover:bg-primary hover:text-white text-primary-darker font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <span>{t.back}</span>
              <ArrowUp className="w-4 h-4" aria-hidden />
            </a>
          </Reveal>
        </div>

        <GarageMap locale={locale} />
      </div>
    </section>
  );
}
