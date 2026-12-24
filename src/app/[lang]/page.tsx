import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CarMakes } from "@/components/sections/CarMakes";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Location } from "@/components/sections/Location";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/Stats";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { isLocale } from "@/i18n/config";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <LocalBusinessJsonLd locale={lang} />
      <AnnouncementBar locale={lang} />
      <Header locale={lang} />
      <main>
        <Hero locale={lang} />
        <WhyUs locale={lang} />
        <Services locale={lang} />
        <CarMakes locale={lang} />
        <HowItWorks locale={lang} />
        <Location locale={lang} />
      </main>
      <Footer locale={lang} />
      <FloatingContact locale={lang} />
    </>
  );
}
