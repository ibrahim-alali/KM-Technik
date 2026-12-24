"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, SearchX } from "lucide-react";
import { homePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

export default function NotFound() {
  // صفحة 404 لا تستقبل المعاملات، فنحدد اللغة من الرابط
  const pathname = usePathname() ?? "/";
  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ar";
  const t = getDictionary(locale).notFound;
  const Arrow = locale === "ar" ? ArrowRight : ArrowLeft;

  return (
    <main className="min-h-screen grid place-items-center bg-canvas px-4 text-center">
      <div>
        <span className="h-16 w-16 rounded-2xl bg-white border border-line text-ink-faint grid place-items-center mx-auto">
          <SearchX className="w-7 h-7" aria-hidden />
        </span>
        <p className="mt-5 text-5xl font-extrabold num text-primary">{locale === "ar" ? "٤٠٤" : "404"}</p>
        <h1 className="mt-3 text-2xl font-extrabold">{t.title}</h1>
        <p className="mt-2 text-ink-mute">{t.text}</p>
        <Link
          href={homePath(locale)}
          className="mt-6 h-12 px-6 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold inline-flex items-center gap-2 transition"
        >
          <Arrow className="w-4 h-4" aria-hidden />
          {t.back}
        </Link>
      </div>
    </main>
  );
}
