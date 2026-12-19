"use client";

import { useEffect, useRef } from "react";
import { MapPin, X } from "lucide-react";
import type { Service } from "@/lib/services";
import { site } from "@/lib/site";

type ServiceModalProps = {
  service: Service | null;
  onClose: () => void;
};

/** نافذة «عرض المزيد من المعلومات» — تُغلق بزر الإغلاق أو Esc أو الضغط خارجها */
export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();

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

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/70 backdrop-blur-xs p-4 animate-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl border border-line shadow-lift max-w-lg w-full p-6 sm:p-8 relative animate-rise">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className="h-10 w-10 rounded-xl border border-line text-ink-soft hover:bg-canvas grid place-items-center absolute top-5 left-5 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-primary-wash text-primary-darker text-xs font-extrabold">
          <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden />
          {site.location}
        </span>

        <h3 id="service-modal-title" className="mt-4 text-2xl font-extrabold text-ink">
          {service.name}
        </h3>
        <p className="mt-1 text-sm font-bold text-primary">
          {site.name} — {site.location}
        </p>
        <p className="mt-4 text-ink-soft leading-7 text-[15px]">{service.details}</p>

        <div className="mt-6 pt-5 border-t border-line flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-11 px-6 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold transition"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
