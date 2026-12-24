"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { getOpenStatus, hours } from "@/lib/hours";
import { cn } from "@/lib/utils";

// متجر بسيط يتحدث كل دقيقة — يعرض الحالة بتوقيت دمشق في المتصفح فقط
function subscribe(callback: () => void) {
  const id = setInterval(callback, 30_000);
  return () => clearInterval(id);
}
const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

/** حالة الدوام الحالية (null أثناء التحميل الأول على الخادم) */
export function useOpenStatus(locale: Locale) {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
  return minute === null ? null : getOpenStatus(new Date(minute * 60_000), locale);
}

type OpenStatusBadgeProps = { locale: Locale; className?: string; tone?: "light" | "dark" };

/** شارة «مفتوح الآن / مغلق الآن» حسب أوقات الدوام */
export function OpenStatusBadge({ locale, className, tone = "light" }: OpenStatusBadgeProps) {
  const status = useOpenStatus(locale);

  return (
    <span
      className={cn(
        "h-9 px-3.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0",
        tone === "light" ? "bg-white/95 text-ink" : "bg-white/10 text-white",
        className,
      )}
      aria-live="polite"
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          status === null ? "bg-ink-faint" : status.open ? "bg-primary animate-pulse-soft" : "bg-red-500",
        )}
      />
      {status ? status.text : hours.short[locale]}
    </span>
  );
}
