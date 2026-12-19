import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  centered?: boolean;
};

export function SectionHeading({ eyebrow, title, children, centered }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center")}>
      <span className="text-xs font-extrabold tracking-[.18em] text-primary">{eyebrow}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h2>
      {children && <p className="mt-3 text-ink-soft leading-7">{children}</p>}
    </div>
  );
}
