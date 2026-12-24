import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { directionsUrl, mapEmbedUrl, site } from "@/lib/site";

/** خريطة Google لموقع الكراج مع أزرار الاتجاهات */
export function GarageMap({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).map;
  return (
    <Reveal className="mt-6 rounded-3xl border border-line bg-white overflow-hidden shadow-card">
      <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-line">
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 rounded-2xl bg-primary-wash text-primary grid place-items-center shrink-0">
            <MapPin className="w-6 h-6" aria-hidden />
          </span>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold">{t.title}</h3>
            <p className="text-sm text-ink-mute">
              <bdi>{site.name}</bdi> · {site.address.full[locale]}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-glow active:scale-95 transition"
          >
            <Navigation className="w-4 h-4" aria-hidden />
            {t.directions}
          </a>
          <a
            href={site.geo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-xl border border-line bg-white hover:border-primary hover:text-primary text-ink-soft text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition"
          >
            <ExternalLink className="w-4 h-4" aria-hidden />
            {t.open}
          </a>
        </div>
      </div>

      <iframe
        src={mapEmbedUrl(locale)}
        title={t.frame}
        className="block w-full h-[320px] sm:h-[420px] border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </Reveal>
  );
}
