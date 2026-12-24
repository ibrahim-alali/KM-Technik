import { CarFront, Clock, Fuel, Layers, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { carOriginsSummary } from "@/lib/car-origins";
import { hours } from "@/lib/hours";

type Feature = { icon: LucideIcon; title: string; text: string };

/** قسم «لماذا نحن» — مميزات المركز */
export function WhyUs({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).why;
  const features: Feature[] = [
    { icon: CarFront, title: t.makes, text: carOriginsSummary[locale] },
    { icon: Layers, title: t.oneRoof, text: t.oneRoofText },
    { icon: Fuel, title: t.fuel, text: t.fuelText },
    {
      icon: Clock,
      title: t.days,
      text: `${hours.daysLabel[locale]}${locale === "ar" ? "، " : ", "}${hours.timeLabel[locale]}`,
    },
  ];

  return (
    <section id="why" className="py-14 sm:py-20 bg-canvas border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10">
          <SectionHeading eyebrow={t.eyebrow} title={t.title}>
            {t.text}
          </SectionHeading>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {features.map(({ icon: Icon, title, text }) => (
            <Reveal
              key={title}
              className="h-full bg-white rounded-2xl border border-line p-4 sm:p-6 hover:shadow-card hover:-translate-y-1 transition"
            >
              <span className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-primary-wash text-primary grid place-items-center">
                <Icon className="w-6 h-6" aria-hidden />
              </span>
              <h3 className="mt-4 sm:mt-5 text-base sm:text-xl font-extrabold leading-snug">{title}</h3>
              <p className="mt-1.5 text-[12px] sm:text-[13px] text-ink-mute leading-6">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
