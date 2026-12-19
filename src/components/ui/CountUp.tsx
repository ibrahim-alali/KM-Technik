"use client";

import { useEffect, useRef, useState } from "react";
import { toArabicDigits } from "@/lib/utils";

type CountUpProps = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

/** عدّاد يبدأ من الصفر عند ظهوره على الشاشة */
export function CountUp({ to, suffix = "", duration = 1200, className }: CountUpProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <p ref={ref} className={className} aria-label={`${toArabicDigits(to)}${suffix}`}>
      {toArabicDigits(value)}
      {suffix}
    </p>
  );
}
