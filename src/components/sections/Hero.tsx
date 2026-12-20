import Image from "next/image";
import { CarFront, Cog, Hammer, MapPin, Package, Wrench } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/site";

const highlights = [
  { icon: Cog, label: "ديزل وبنزين" },
  { icon: Hammer, label: "سمكرة وبويا ودهان" },
  { icon: Package, label: "قطع غيار" },
  { icon: CarFront, label: "جميع أنواع السيارات" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white grain">
      <div className="absolute -top-24 -left-32 h-[28rem] w-[28rem] rounded-full bg-primary-light blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 h-[24rem] w-[24rem] rounded-full bg-primary-light blur-3xl opacity-35 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* النص */}
          <div className="lg:col-span-6 animate-rise">
            <span className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-primary-wash border border-primary-light text-primary-darker text-[13px] font-bold">
              <MapPin className="w-3.5 h-3.5" aria-hidden />
              {site.location} · مركز {site.name}
            </span>

            <h1 className="mt-5 text-[34px] sm:text-5xl lg:text-[54px] leading-[1.15] font-extrabold tracking-tight">
              عناية متكاملة لسيارتك{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-primary">بدقة وهندسة</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-primary-light rounded" />
              </span>{" "}
              في قلب دمشق
            </h1>

            <p className="mt-5 text-lg text-ink-soft leading-8 max-w-xl">
              نقدم خدمات ميكانيك سيارات الديزل والبنزين، السمكرة والبويا والدهان، قطع الغيار، دوزان الميزان،
              الصيانة الشاملة، غيار الزيوت، والغسيل والتلميع والزينة — لجميع أنواع السيارات الألمانية واليابانية
              والأمريكية والكورية والصينية والبريطانية وغيرها.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#services"
                className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-[15px] inline-flex items-center gap-2 shadow-glow active:scale-95 transition"
              >
                <Wrench className="w-4 h-4" aria-hidden />
                تصفّح الخدمات
              </a>
              <a
                href="#location"
                className="px-6 py-3.5 rounded-xl bg-ink hover:bg-ink-soft text-white font-bold text-[15px] inline-flex items-center gap-2 active:scale-95 transition"
              >
                <MapPin className="w-4 h-4" aria-hidden />
                موقعنا: {site.location}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-ink-mute font-medium">
              {highlights.map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary" aria-hidden /> {label}
                </span>
              ))}
            </div>
          </div>

          {/* الصورة */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[28px] overflow-hidden border border-line shadow-lift bg-ink h-[320px] sm:h-[420px] lg:h-[480px]">
              <Image
                src={site.images.garage}
                alt={`مركز ${site.name} للسيارات في ${site.location}`}
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />

              <div className="absolute bottom-5 right-5 left-5 flex items-end justify-between gap-3">
                <div className="text-white">
                  <p className="text-xs font-bold text-primary-light">الموقع المعتمد</p>
                  <p className="text-xl font-extrabold">
                    {site.name} — {site.location}
                  </p>
                </div>
                <span className="h-9 px-3.5 rounded-full bg-white/95 text-ink text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse-soft" />
                  المركز جاهز
                </span>
              </div>
            </div>

            {/* بطاقة عائمة */}
            <div className="hidden sm:block absolute -bottom-7 -right-6 w-64 bg-white rounded-2xl border border-line shadow-lift p-4 animate-floaty">
              <div className="flex items-center gap-3">
                <Logo className="border-line" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">{site.name}</p>
                  <p className="text-xs text-ink-mute">{site.location}</p>
                </div>
              </div>
              <p className="mt-3 text-xs font-bold text-primary-darker bg-primary-wash px-3 py-2 rounded-lg">
                ميكانيك · سمكرة ودهان · قطع غيار
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
