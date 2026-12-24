import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { dirOf, homePath, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { site } from "@/lib/site";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;

  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: `%s | ${site.name}` },
    description: t.description,
    applicationName: site.name,
    keywords: t.keywords,
    category: "automotive",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // ضع رمز التحقق من Google Search Console في المتغير NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: {
      canonical: homePath(lang),
      languages: { ar: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      alternateLocale: lang === "ar" ? ["en_US"] : ["ar_SY"],
      siteName: site.name,
      title: t.title,
      description: t.description,
      url: homePath(lang),
      images: [{ url: site.images.og, width: 1200, height: 630, alt: t.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
      images: [site.images.og],
    },
  };
}

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} dir={dirOf(lang)} className={fontVariables}>
      <body className="bg-canvas text-ink font-sans antialiased">
        {/* بدون JavaScript: أظهر العناصر التي تظهر عادةً بحركة عند التمرير */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
