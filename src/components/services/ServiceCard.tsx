import Image from "next/image";
import { Info, MapPin } from "lucide-react";
import type { Service } from "@/lib/services";
import { site } from "@/lib/site";

type ServiceCardProps = {
  service: Service;
  onMore: (service: Service) => void;
};

export function ServiceCard({ service, onMore }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article className="group bg-white rounded-2xl border border-line overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1.5 transition-all duration-300 flex flex-col animate-rise">
      <div className="relative h-44 overflow-hidden bg-ink">
        <Image
          src={site.images.garage}
          alt={`${service.name} في ${site.name}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
        />
        <span className="absolute top-3 right-3 h-7 px-3 rounded-full bg-primary text-white text-xs font-extrabold inline-flex items-center gap-1.5">
          <Icon className="w-3.5 h-3.5" aria-hidden /> {service.badge}
        </span>
        <span className="absolute bottom-3 right-3 h-7 px-2.5 rounded-full bg-white/95 text-ink text-xs font-extrabold inline-flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden /> {site.location}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-full bg-primary-wash text-primary-darker text-[10px] font-extrabold grid place-items-center shrink-0">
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
