import Image from "next/image";
import { CarFront, Clock, Cog, Hammer, MapPin, Package, Phone, Wrench } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { OpenStatusBadge } from "@/components/ui/OpenStatusBadge";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { hours } from "@/lib/hours";
import { contacts, site } from "@/lib/site";

const highlightIcons = [Cog, Hammer, Package, CarFront];

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).hero;

  return (
    <section className="relative overflow-hidden bg-white grain">
      <div className="absolute -top-24 -end-32 h-[28rem] w-[28rem] rounded-full bg-primary-light blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-32 -start-24 h-[24rem] w-[24rem] rounded-full bg-primary-light blur-3xl opacity-35 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* النص */}
          <div className="lg:col-span-6 animate-rise">
            <span className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-primary-wash border border-primary-light text-primary-darker text-[13px] font-bold">
              <MapPin className="w-3.5 h-3.5" aria-hidden />
              {site.location[locale]} · {locale === "ar" ? `${t.center} ` : ""}
              <bdi>{site.name}</bdi>
              {locale === "en" ? ` ${t.center}` : ""}
            </span>

            <h1 className="mt-5 text-[34px] sm:text-5xl lg:text-[54px] leading-[1.15] font-extrabold tracking-tight">
              {t.h1Before}{" "}
              {/* تظليل يتبع النص حتى لو انقسم على سطرين */}
              <span className="text-primary box-decoration-clone bg-[linear-gradient(transparent_60%,var(--color-primary-light)_60%,var(--color-primary-light)_94%,transparent_94%)]">
                {t.h1Highlight}
              </span>{" "}
              {t.h1After}
            </h1>

            <p className="mt-5 text-lg text-ink-soft leading-8 max-w-xl">{t.text}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${contacts[0].tel}`}
                className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-[15px] inline-flex items-center gap-2 shadow-glow active:scale-95 transition"
              >
                <Phone className="w-4 h-4" aria-hidden />
                {t.call}
              </a>
              <a
                href="#services"
                className="px-6 py-3.5 rounded-xl bg-ink hover:bg-ink-soft text-white font-bold text-[15px] inline-flex items-center gap-2 active:scale-95 transition"
              >
                <Wrench className="w-4 h-4" aria-hidden />
                {t.browse}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-ink-mute font-medium">
              {t.highlights.map((label, i) => {
                const Icon = highlightIcons[i];
                return (
                  <span key={label} className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-primary" aria-hidden /> {label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* الصورة */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[28px] overflow-hidden border border-line shadow-lift bg-ink h-[320px] sm:h-[420px] lg:h-[480px]">
              <Image
                src={site.images.garage}
                alt={t.imageAlt}
                fill
                preload
                fetchPriority="high"
                loading="eager"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />

              {/* حالة الدوام */}
              <OpenStatusBadge locale={locale} className="absolute bottom-4 end-4 sm:bottom-5 sm:end-5 shadow-sm" />

              {/* الاسم والموقع — على الموبايل فقط (على الشاشات الأكبر تظهر البطاقة العائمة) */}
              <div className="sm:hidden absolute bottom-4 start-4 end-4 text-white">
                <p className="text-xl font-extrabold">{site.name}</p>
                <p className="text-sm font-bold text-primary-light flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden />
                  {site.location[locale]}
                </p>
              </div>
            </div>

            {/* بطاقة عائمة */}
            <div className="hidden sm:block absolute -bottom-7 -start-6 w-72 bg-white rounded-2xl border border-line shadow-lift p-4 animate-floaty">
              <div className="flex items-center gap-3">
                <Logo className="border-line" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">{site.name}</p>
                  <p className="text-xs text-ink-mute flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden />
                    {hours.daysLabel[locale]} · {hours.timeLabel[locale]}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs font-bold text-primary-darker bg-primary-wash px-3 py-2 rounded-lg">
                {t.cardServices}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
