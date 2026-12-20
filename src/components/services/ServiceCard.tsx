import Image from "next/image";
import { Info, MapPin } from "lucide-react";
import { categoryAccent, categories, type Service } from "@/lib/services";
import { site } from "@/lib/site";

type ServiceCardProps = {
  service: Service;
  onMore: (service: Service) => void;
};

const categoryLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));

export function ServiceCard({ service, onMore }: ServiceCardProps) {
  const Icon = service.icon;
  const accent = categoryAccent[service.category];

  return (
    <article className="group bg-white rounded-2xl border border-line overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1.5 transition-all duration-300 flex flex-col animate-rise">
      {/* رأس البطاقة: صورة الخدمة إن وُجدت، وإلا تصميم خاص بأيقونتها ولون تصنيفها */}
      <div
        className="relative h-44 overflow-hidden"
        style={{ backgroundImage: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
      >
        {service.image ? (
          <>
            <Image
              src={service.image}
              alt={`${service.name} في ${site.name}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
            <Icon
              className="absolute -left-6 -bottom-8 w-44 h-44 text-white/10 -rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-transform duration-500"
              strokeWidth={1.5}
              aria-hidden
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="h-20 w-20 rounded-3xl bg-white/15 border border-white/25 backdrop-blur-sm grid place-items-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-10 h-10 text-white" strokeWidth={1.75} aria-hidden />
              </span>
            </span>
          </>
        )}

        <span
          className="absolute top-3 right-3 h-7 px-3 rounded-full bg-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm"
          style={{ color: accent.solid }}
        >
          <Icon className="w-3.5 h-3.5" aria-hidden /> {service.badge}
        </span>
        <span className="absolute top-3 left-3 h-7 px-2.5 rounded-full bg-black/20 text-white text-[11px] font-bold inline-flex items-center backdrop-blur-sm">
          {categoryLabel[service.category]}
        </span>
        <span className="absolute bottom-3 right-3 h-7 px-2.5 rounded-full bg-white/95 text-ink text-xs font-extrabold inline-flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" style={{ color: accent.solid }} aria-hidden /> {site.location}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2">
          <span
            className="h-7 w-7 rounded-full text-[10px] font-extrabold grid place-items-center shrink-0 text-white"
            style={{ backgroundColor: accent.solid }}
          >
            KM
          </span>
          <span className="text-[13px] text-ink-mute font-medium truncate">
            {site.name} · {service.tagline}
          </span>
        </div>

        <h3 className="mt-2.5 text-[18px] font-extrabold leading-snug">{service.name}</h3>
        <p className="mt-1.5 text-[13px] text-ink-mute leading-6">{service.summary}</p>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onMore(service)}
            className="w-full h-11 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition"
          >
            <span>عرض المزيد من المعلومات</span>
            <Info className="w-4 h-4" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}
