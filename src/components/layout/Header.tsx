"use client";

import { useEffect, useState } from "react";
import { MapPin, Menu, Wrench, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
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
        <div className="h-[72px] flex items-center gap-4">
          {/* الشعار */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <Logo className="border-line" />
            <span className="leading-tight">
              <span className="block text-[19px] font-extrabold tracking-tight text-ink">{site.name}</span>
              <span className="block text-[11px] text-primary font-bold">{site.location}</span>
            </span>
          </a>

          {/* الموقع الثابت */}
          <div className="hidden lg:flex items-center mr-2">
            <LocationChip />
          </div>

          {/* الروابط */}
          <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-1 text-[15px] font-medium mr-auto">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-ink-soft hover:text-primary hover:bg-primary-wash transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* زر أساسي */}
          <a
            href="#services"
            className="hidden md:inline-flex h-11 px-5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[15px] font-bold items-center gap-2 shadow-glow active:scale-95 transition shrink-0"
          >
            <Wrench className="w-4 h-4" aria-hidden />
            استعرض الخدمات
          </a>

          {/* زر الموبايل */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden mr-auto h-11 w-11 rounded-xl border border-line grid place-items-center hover:bg-canvas transition"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      <div id="mobile-menu" hidden={!open} className="md:hidden border-t border-line bg-white">
        <div className="px-4 py-4 space-y-1">
          <LocationChip className="mb-3 flex" />
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="block px-3 py-3 rounded-lg font-medium hover:bg-primary-wash hover:text-primary transition"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a href="#services" onClick={close} className="h-12 rounded-xl bg-primary text-white font-bold grid place-items-center">
              استعرض الخدمات
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function LocationChip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-11 px-4 rounded-xl bg-primary-wash border border-primary-light text-primary-darker text-sm font-bold inline-flex items-center gap-2",
        className,
      )}
    >
      <MapPin className="w-4 h-4 text-primary" aria-hidden />
      <span>{site.location}</span>
    </div>
  );
}
