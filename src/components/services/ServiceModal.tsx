"use client";

import { useEffect, useRef } from "react";
import { Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { categories, categoryAccent, type Service } from "@/lib/services";
import { contacts, site, whatsappLink } from "@/lib/site";

type ServiceModalProps = {
  locale: Locale;
  service: Service | null;
  onClose: () => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * نافذة «عرض المزيد من المعلومات»
 * تُغلق بزر الإغلاق أو Esc أو الضغط خارجها، ويبقى التنقل بـ Tab داخلها.
 */
export function ServiceModal({ locale, service, onClose }: ServiceModalProps) {
  const dict = getDictionary(locale);
  const t = dict.modal;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      // حصر التنقل داخل النافذة
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [service, onClose]);

  if (!service) return null;

  const Icon = service.icon;
  const accent = categoryAccent[service.category];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-ink/70 backdrop-blur-xs sm:p-4 animate-fade"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className="bg-white rounded-t-3xl sm:rounded-3xl border border-line shadow-lift max-w-lg w-full p-6 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] relative animate-rise max-h-[90vh] overflow-y-auto"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="h-10 w-10 rounded-xl border border-line text-ink-soft hover:bg-canvas grid place-items-center absolute top-5 end-5 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <span
          className="h-14 w-14 rounded-2xl grid place-items-center text-white"
          style={{ backgroundImage: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
        >
          <Icon className="w-7 h-7" aria-hidden />
        </span>

        <p className="mt-4 text-xs font-extrabold" style={{ color: accent.solid }}>
          {categories.find((c) => c.id === service.category)?.label[locale]}
        </p>
        <h3 id="service-modal-title" className="mt-1 text-2xl font-extrabold text-ink">
          {service.name[locale]}
        </h3>
        <p className="mt-4 text-ink-soft leading-7 text-[15px]">{service.details[locale]}</p>

        <div className="mt-6 pt-5 border-t border-line">
          <p className="text-sm font-extrabold text-ink">{t.inquiry}</p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${contacts[0].tel}`}
              className="h-12 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4" aria-hidden />
              {t.call}
            </a>
            <a
              href={whatsappLink(dict.whatsapp.aboutService(service.name[locale]))}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 rounded-xl bg-[#25D366] hover:brightness-95 text-ink text-sm font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {t.whatsapp}
            </a>
          </div>
          <p className="mt-3 text-xs text-ink-mute text-center">
            <bdi>{site.name}</bdi> · {site.location[locale]}
          </p>
        </div>
      </div>
    </div>
  );
}
