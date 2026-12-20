import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "ميكانيك سيارات دمشق",
    "سمكرة سيارات دمشق",
    "بويا ودهان سيارات",
    "قطع غيار سيارات دمشق",
    "صيانة سيارات ألمانية",
    "صيانة سيارات يابانية",
    "صيانة سيارات كورية وصينية",
    "دوزان ميزان",
    "صيانة سيارات",
    "غيار زيت",
    "غسيل وتلميع سيارات",
    "زينة سيارات",
    "KM TECHNIK",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_SY",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.images.garage, width: 1280, height: 960, alt: `مركز ${site.name} في ${site.location}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.images.garage],
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body className="bg-canvas text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
