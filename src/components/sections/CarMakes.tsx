import { CarFront } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { carOrigins } from "@/lib/car-origins";
import { cn } from "@/lib/utils";

export function CarMakes({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).makes;
  return (
    <section id="makes" className="relative overflow-hidden py-16 sm:py-20 bg-ink text-white">
      <div className="absolute -top-24 -start-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} dark>
            {t.text}
          </SectionHeading>

          <span className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-bold shrink-0 self-start lg:self-auto">
            <CarFront className="w-4 h-4 text-primary-light" aria-hidden />
            {t.chip}
          </span>
        </Reveal>

        <Reveal>
          <SwipeRow locale={locale} label={t.list} tone="dark">
            {carOrigins.map((origin) => {
              const isOther = origin.id === "other";
              return (
                <li
                  key={origin.id}
                  className="snap-start shrink-0 w-[72%] sm:w-[44%] md:w-[31%] lg:w-[calc((100%-3.75rem)/4)]"
                >
                  <div
                    className={cn(
                      "h-full rounded-2xl border p-5 sm:p-6 transition hover:border-primary/60",
                      isOther ? "bg-primary/15 border-primary/40" : "bg-white/5 border-white/10",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "h-11 w-11 rounded-xl grid place-items-center text-sm font-extrabold num shrink-0",
                          isOther ? "bg-white text-primary-darker text-lg" : "bg-primary text-white",
                        )}
                        aria-hidden
                      >
                        {origin.code}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold">{origin.label[locale]}</h3>
                    </div>

                    <p className="mt-4 flex flex-wrap gap-1.5">
                      {origin.brands.map((brand) => (
                        <span
                          key={brand.en}
                          className="h-7 px-2.5 rounded-full bg-white/10 text-[12px] sm:text-[13px] font-medium text-white/85 inline-flex items-center"
                        >
                          {brand[locale]}
                        </span>
                      ))}
                    </p>
                  </div>
                </li>
              );
            })}
          </SwipeRow>
        </Reveal>
      </div>
    </section>
  );
}
