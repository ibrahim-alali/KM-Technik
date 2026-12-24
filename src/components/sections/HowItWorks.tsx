"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatNumber, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { workflows } from "@/lib/services";
import { cn } from "@/lib/utils";

export function HowItWorks({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).how;
  const [activeId, setActiveId] = useState(workflows[0].id);
  const active = workflows.find((w) => w.id === activeId) ?? workflows[0];

  return (
    <section id="how" className="py-16 sm:py-20 bg-canvas border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} centered>
            {t.text}
          </SectionHeading>
        </Reveal>

        {/* تبويبات */}
        <Reveal className="mt-8 flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-line" role="tablist" aria-label={t.tabs}>
            {workflows.map((w) => {
              const selected = w.id === activeId;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="tab"
                  id={`tab-${w.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${w.id}`}
                  onClick={() => setActiveId(w.id)}
                  className={cn(
                    "min-h-11 px-3 sm:px-6 py-1.5 rounded-xl text-sm font-bold transition",
                    selected ? "bg-primary text-white" : "text-ink-soft hover:text-primary",
                  )}
                >
                  {w.label[locale]}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-10 grid md:grid-cols-3 gap-5 sm:gap-6"
        >
          {active.steps.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title.en}
              className="relative bg-white rounded-2xl border border-line p-7 hover:shadow-card transition animate-rise"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="absolute top-6 end-6 text-5xl font-extrabold text-primary-light num leading-none">
                {formatNumber(i + 1, locale)}
              </span>
              <span className="h-14 w-14 rounded-2xl bg-primary-wash text-primary grid place-items-center">
                <Icon className="w-7 h-7" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-extrabold">{title[locale]}</h3>
              <p className="mt-2 text-ink-soft leading-7">{text[locale]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
