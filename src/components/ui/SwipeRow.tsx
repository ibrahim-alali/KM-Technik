"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { cn } from "@/lib/utils";

type SwipeRowProps = {
  locale: Locale;
  children: ReactNode;
  /** عنوان يُقرأ لقارئات الشاشة */
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * صف بطاقات يُسحب أفقياً:
 * - الموبايل: سحب بالإصبع مع توقف كل بطاقة في مكانها
 * - الكمبيوتر: أسهم للتنقل + السحب بالماوس
 */
export function SwipeRow({ locale, children, label, tone = "light", className }: SwipeRowProps) {
  const t = getDictionary(locale).swipe;
  const rtl = locale === "ar";
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // في RTL تكون scrollLeft صفراً عند البداية وسالبة كلما تقدمنا، وفي LTR موجبة
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    setEdges({ start: pos < 4, end: pos + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: (rtl ? -dir : dir) * el.clientWidth * 0.85, behavior: "smooth" });
  };

  // السحب بالماوس (اللمس يعمل تلقائياً)
  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const el = ref.current;
    if (el) {
      el.style.scrollSnapType = "";
      el.style.cursor = "";
    }
    drag.current = null;
  };

  const arrow = cn(
    "h-11 w-11 rounded-xl grid place-items-center border transition disabled:opacity-30 disabled:cursor-not-allowed",
    tone === "dark"
      ? "bg-white/5 border-white/15 text-white enabled:hover:bg-primary enabled:hover:border-primary"
      : "bg-white border-line text-ink enabled:hover:bg-primary enabled:hover:border-primary enabled:hover:text-white",
  );

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className={cn("text-xs font-bold", tone === "dark" ? "text-white/60" : "text-ink-mute")}>
          {t.hint}
        </p>
        <div className="hidden md:flex gap-2">
          <button type="button" className={arrow} onClick={() => go(-1)} disabled={edges.start} aria-label={t.prev}>
            {rtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
          <button type="button" className={arrow} onClick={() => go(1)} disabled={edges.end} aria-label={t.next}>
            {rtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <ul
        ref={ref}
        aria-label={label}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => drag.current?.moved && e.preventDefault()}
        className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-bar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-2 md:cursor-grab select-none"
      >
        {children}
      </ul>
    </div>
  );
}
