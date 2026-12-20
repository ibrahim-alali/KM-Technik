import { CarFront } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { carOrigins } from "@/lib/car-origins";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CarMakes() {
  return (
    <section id="makes" className="relative overflow-hidden py-16 sm:py-20 bg-ink text-white">
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeading eyebrow="لكل السيارات" title="نخدم جميع أنواع السيارات" dark>
            مهما كان منشأ سيارتك، يستقبلها مركز {site.name} في {site.location} بخبرة في الميكانيك والسمكرة والدهان
            وتوفير قطع الغيار المناسبة لها.
          </SectionHeading>

          <span className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-bold shrink-0 self-start lg:self-auto">
            <CarFront className="w-4 h-4 text-primary-light" aria-hidden />
            ديزل وبنزين · جميع الموديلات
          </span>
        </Reveal>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {carOrigins.map((origin) => {
            const isOther = origin.id === "other";
            return (
              <li key={origin.id}>
                <Reveal
                  className={cn(
                    "h-full rounded-2xl border p-5 sm:p-6 transition hover:-translate-y-1 hover:border-primary/60",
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
                    <h3 className="text-lg sm:text-xl font-extrabold">{origin.label}</h3>
                  </div>

                  <p className="mt-4 flex flex-wrap gap-1.5">
                    {origin.brands.map((brand) => (
                      <span
                        key={brand}
                        className="h-7 px-2.5 rounded-full bg-white/10 text-[12px] sm:text-[13px] font-medium text-white/85 inline-flex items-center"
                      >
                        {brand}
                      </span>
                    ))}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
