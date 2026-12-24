"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, Wrench, X } from "lucide-react";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { tr, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { contacts, navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line transition-shadow",
        scrolled && "shadow-card",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center gap-3 lg:gap-4">
          {/* الشعار */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <Logo className="border-line" />
            <span className="leading-tight">
              <span className="block text-[19px] font-extrabold tracking-tight text-ink">{site.name}</span>
              <span className="block text-[11px] text-primary font-bold">{site.location[locale]}</span>
            </span>
          </a>

          {/* الروابط */}
          <nav aria-label={t.main} className="hidden lg:flex items-center gap-1 text-[15px] font-medium ms-auto">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-ink-soft hover:text-primary hover:bg-primary-wash transition whitespace-nowrap"
              >
                {t[link.key]}
              </a>
            ))}
          </nav>

          {/* اللغة */}
          <LanguageSwitch locale={locale} className="ms-auto lg:ms-0" />

          {/* زر أساسي */}
          <a
            href="#services"
            className="hidden xl:inline-flex h-11 px-5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[15px] font-bold items-center gap-2 shadow-glow active:scale-95 transition shrink-0"
          >
            <Wrench className="w-4 h-4" aria-hidden />
            {t.browse}
          </a>

          {/* زر الموبايل */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="lg:hidden h-11 w-11 rounded-xl border border-line grid place-items-center hover:bg-canvas transition"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      <div id="mobile-menu" hidden={!open} className="lg:hidden border-t border-line bg-white">
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="block px-3 py-3 rounded-lg font-medium hover:bg-primary-wash hover:text-primary transition"
            >
              {t[link.key]}
            </a>
          ))}
          <div className="pt-3 grid gap-2.5">
            {contacts.map((c) => (
              <a
                key={c.tel}
                href={`tel:${c.tel}`}
                className="h-12 rounded-xl bg-primary text-white font-bold inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden />
                <span>{t.callName(tr(c.name, locale))}</span>
                <span dir="ltr" className="num">
                  {c.number}
                </span>
              </a>
            ))}
            <a
              href="#services"
              onClick={close}
              className="h-12 rounded-xl border border-line text-ink font-bold grid place-items-center"
            >
              {t.browse}
            </a>
          </div>
          <LanguageSwitch locale={locale} full className="mt-2.5" />
          <div className="pt-4 flex items-center justify-between">
            <span className="text-sm font-bold text-ink-mute">{t.follow}</span>
            <SocialLinks locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}
