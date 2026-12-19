"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, SearchX } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceModal } from "@/components/services/ServiceModal";
import { categories, services, type CategoryFilter, type Service } from "@/lib/services";
import { site } from "@/lib/site";
import { cn, toArabicDigits } from "@/lib/utils";

type SortKey = "default" | "name" | "category";

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: "default", label: "الترتيب الافتراضي" },
  { value: "name", label: "ترتيب أبجدي" },
  { value: "category", label: "حسب نوع الخدمة" },
];

const categoryRank = Object.fromEntries(categories.map((c, i) => [c.id, i]));

const filters: Array<{ id: CategoryFilter; label: string; count: number }> = [
  { id: "all", label: "الكل", count: services.length },
  ...categories.map((c) => ({
    id: c.id,
    label: c.label,
    count: services.filter((s) => s.category === c.id).length,
  })),
];

export function Services() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [sort, setSort] = useState<SortKey>("default");
  const [selected, setSelected] = useState<Service | null>(null);

  const visible = useMemo(() => {
    const list = services.filter((s) => filter === "all" || s.category === filter);
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name, "ar");
      if (sort === "category") return categoryRank[a.category] - categoryRank[b.category] || a.order - b.order;
      return a.order - b.order;
    });
  }, [filter, sort]);

  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeading eyebrow={`خدمات ${site.name}`} title="تعرّف على خدمات الكراج">
            يعرض حالياً{" "}
            <span className="font-bold text-ink num" aria-live="polite">
              {toArabicDigits(visible.length)}
            </span>{" "}
            خدمات متوفرة في <span className="font-bold text-ink">{site.location}</span>.
          </SectionHeading>

          <label className="relative shrink-0">
            <span className="sr-only">ترتيب الخدمات</span>
            <ArrowUpDown
              className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-mute pointer-events-none"
              aria-hidden
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-12 w-full lg:w-56 rounded-xl border border-line bg-canvas pr-10 pl-4 text-sm font-bold appearance-none focus:border-primary transition"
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
            aria-label="تصنيفات الخدمات"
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
                    {toArabicDigits(f.count)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {visible.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visible.map((service) => (
              <ServiceCard key={service.id} service={service} onMore={setSelected} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="h-16 w-16 rounded-2xl bg-canvas text-ink-faint grid place-items-center mx-auto">
              <SearchX className="w-7 h-7" aria-hidden />
            </span>
            <p className="mt-4 text-lg font-extrabold">لا توجد خدمات في هذا التصنيف الآن</p>
            <p className="mt-1 text-ink-mute text-sm">جرّب اختيار تصنيف آخر.</p>
          </div>
        )}
      </div>

      <ServiceModal service={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
