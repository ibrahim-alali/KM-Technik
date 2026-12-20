import { site } from "@/lib/site";
import { carOrigins } from "@/lib/car-origins";
import { services } from "@/lib/services";

/** بيانات منظمة تساعد Google على فهم أن الموقع لمركز صيانة سيارات في دمشق */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: site.name,
    description: site.description,
    url: site.url,
    image: new URL(site.images.garage, site.url).toString(),
    logo: new URL(site.images.logo, site.url).toString(),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Damascus",
      addressCountry: site.countryCode,
    },
    areaServed: "دمشق",
    knowsAbout: carOrigins.filter((o) => o.id !== "other").flatMap((o) => o.brands),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات KM TECHNIK",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.details },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
