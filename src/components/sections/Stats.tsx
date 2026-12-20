import { CarFront, Fuel, MapPin, Wrench, type LucideIcon } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { carOrigins } from "@/lib/car-origins";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Stat = {
  icon: LucideIcon;
  label: string;
  note: string;
  value: string | { count: number; suffix?: string };
  small?: boolean;
};

const stats: Stat[] = [
  {
    icon: Wrench,
    value: { count: services.length },
    label: "خدمات رئيسية",
    note: "ميكانيك، سمكرة ودهان، قطع غيار، زيت، غسيل",
  },
  { icon: Fuel, value: "ديزل وبنزين", label: "تخصص ميكانيكي", note: "متابعة وفحص المحركات والأعطال" },
  {
    icon: CarFront,
    // بلدان المنشأ المذكورة (بدون بطاقة «وغيرها») مع علامة +
    value: { count: carOrigins.filter((o) => o.id !== "other").length, suffix: "+" },
    label: "منشأ سيارات نخدمه",
    note: "ألماني، ياباني، أمريكي، كوري، صيني، بريطاني",
  },
  { icon: MapPin, value: site.location, label: "الموقع الثابت", note: "خدمة مباشرة في دمشق", small: true },
];

export function Stats() {
  return (
    <section id="impact" className="py-16 sm:py-20 bg-canvas border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10">
          <SectionHeading eyebrow="نظرة على المركز" title="خدمات متكاملة في مكان واحد">
            يجمع مركز {site.name} في {site.location} بين الميكانيك والسمكرة والدهان وقطع الغيار والعناية المظهرية، لجميع أنواع السيارات.
          </SectionHeading>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stats.map(({ icon: Icon, value, label, note, small }) => (
            <Reveal
              key={label}
              className="bg-white rounded-2xl border border-line p-5 sm:p-6 hover:shadow-card hover:-translate-y-1 transition"
            >
              <span className="h-12 w-12 rounded-xl bg-primary-wash text-primary grid place-items-center">
                <Icon className="w-6 h-6" aria-hidden />
              </span>
              {typeof value === "string" ? (
                <p className={cn("mt-5 font-extrabold", small ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl")}>
                  {value}
                </p>
              ) : (
                <CountUp
                  to={value.count}
                  suffix={value.suffix}
                  className="mt-5 text-3xl sm:text-4xl font-extrabold num"
                />
              )}
              <p className="mt-1.5 font-bold text-[15px]">{label}</p>
              <p className="mt-1 text-[13px] text-ink-mute">{note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
