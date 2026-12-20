import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  centered?: boolean;
  /** للأقسام ذات الخلفية الداكنة */
  dark?: boolean;
};

export function SectionHeading({ eyebrow, title, children, centered, dark }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center")}>
      <span className={cn("text-xs font-extrabold tracking-[.18em]", dark ? "text-primary-light" : "text-primary")}>{eyebrow}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h2>
      {children && <p className={cn("mt-3 leading-7", dark ? "text-white/70" : "text-ink-soft")}>{children}</p>}
    </div>
  );
}
