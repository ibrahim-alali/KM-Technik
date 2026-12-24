import { homePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { hours } from "@/lib/hours";
import { contacts, site, socials } from "@/lib/site";
import { carOrigins } from "@/lib/car-origins";
import { services } from "@/lib/services";

/** بيانات منظمة تساعد Google على فهم أن الموقع لمركز صيانة سيارات في دمشق */
export function LocalBusinessJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: getDictionary(locale).meta.description,
    url: new URL(homePath(locale), site.url).toString(),
    inLanguage: locale,
    image: [new URL(site.images.og, site.url).toString(), new URL(site.images.garage, site.url).toString()],
    logo: new URL(site.images.logo, site.url).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.geo.mapsUrl,
    telephone: contacts[0].tel,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contacts[0].tel,
      contactType: "customer service",
      availableLanguage: ["Arabic", "English"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: `${String(hours.open).padStart(2, "0")}:00`,
        closes: `${String(hours.close).padStart(2, "0")}:00`,
      },
    ],
    areaServed: { "@type": "City", name: locale === "ar" ? "دمشق" : "Damascus" },
    sameAs: socials.map((s) => s.href),
    knowsAbout: carOrigins.filter((o) => o.id !== "other").flatMap((o) => o.brands.map((b) => b[locale])),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "ar" ? "خدمات KM TECHNIK" : "KM TECHNIK services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name[locale], description: s.details[locale] },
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
