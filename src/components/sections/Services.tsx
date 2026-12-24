"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, SearchX } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceModal } from "@/components/services/ServiceModal";
import { formatNumber, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { categories, services, type CategoryFilter, type Service } from "@/lib/services";
import { cn } from "@/lib/utils";

type SortKey = "default" | "name" | "category";

const categoryRank = Object.fromEntries(categories.map((c, i) => [c.id, i]));

export function Services({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).services;
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [sort, setSort] = useState<SortKey>("default");
  const [selected, setSelected] = useState<Service | null>(null);

  const sortOptions: Array<{ value: SortKey; label: string }> = [
    { value: "default", label: t.sortDefault },
    { value: "name", label: t.sortName },
    { value: "category", label: t.sortCategory },
  ];

  const filters: Array<{ id: CategoryFilter; label: string; count: number }> = [
    { id: "all", label: t.all, count: services.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label[locale],
      count: services.filter((s) => s.category === c.id).length,
    })),
  ];

  const visible = useMemo(() => {
    const list = services.filter((s) => filter === "all" || s.category === filter);
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name[locale].localeCompare(b.name[locale], locale);
      if (sort === "category") return categoryRank[a.category] - categoryRank[b.category] || a.order - b.order;
      return a.order - b.order;
    });
  }, [filter, sort, locale]);

  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeading eyebrow={t.eyebrow} title={t.title}>
            {t.countBefore}{" "}
            <span className="font-bold text-ink num" aria-live="polite">
              {formatNumber(visible.length, locale)}
            </span>{" "}
            {t.countUnit(visible.length)}
            {t.countAfter}
          </SectionHeading>

          <label className="relative shrink-0">
            <span className="sr-only">{t.sortLabel}</span>
            <ArrowUpDown
              className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-mute pointer-events-none"
              aria-hidden
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-12 w-full lg:w-56 rounded-xl border border-line bg-canvas ps-10 pe-4 text-sm font-bold appearance-none focus:border-primary transition"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </Reveal>

        {/* فلاتر */}
        <Reveal className="mb-8">
          <div
            role="group"
            aria-label={t.filters}
            className="flex gap-2.5 overflow-x-auto no-bar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          >
            {filters.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "shrink-0 h-11 px-5 rounded-full text-sm font-bold border-2 transition",
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-line bg-white text-ink-soft hover:border-primary hover:text-primary",
                  )}
                >
                  {f.label}{" "}
                  <span className={cn("num", active ? "opacity-75" : "text-ink-faint")}>
                    {formatNumber(f.count, locale)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {visible.length > 0 ? (
          <>
            {/* موبايل: شريط يُسحب أفقياً · شاشات أكبر: شبكة */}
            <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-bar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
              {visible.map((service) => (
                <div key={service.id} className="w-[80%] shrink-0 snap-center sm:w-auto">
                  <ServiceCard locale={locale} service={service} onMore={setSelected} />
                </div>
              ))}
            </div>
            {visible.length > 1 && (
              <p className="sm:hidden mt-3 text-center text-xs font-bold text-ink-mute">{t.swipe}</p>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <span className="h-16 w-16 rounded-2xl bg-canvas text-ink-faint grid place-items-center mx-auto">
              <SearchX className="w-7 h-7" aria-hidden />
            </span>
            <p className="mt-4 text-lg font-extrabold">{t.emptyTitle}</p>
            <p className="mt-1 text-ink-mute text-sm">{t.emptyText}</p>
          </div>
        )}
      </div>

      <ServiceModal locale={locale} service={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
