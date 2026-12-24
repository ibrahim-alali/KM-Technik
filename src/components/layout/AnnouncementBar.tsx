"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CarFront, MapPin, Phone, Wrench } from "lucide-react";
import { useOpenStatus } from "@/components/ui/OpenStatusBadge";
import { tr, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { hours } from "@/lib/hours";
import { contacts, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const ROTATE_MS = 4500;

type Item = { id: string; icon: ReactNode; content: ReactNode; href?: string };

/** الشريط العلوي: يعرض معلومات أساسية عن الكراج بالتناوب */
export function AnnouncementBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).bar;
  const status = useOpenStatus(locale);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const contact = contacts[0];

  const items: Item[] = [
    {
      id: "makes",
      icon: <CarFront className="w-4 h-4" />,
      content: (
        <>
          <strong className="font-bold">{t.makes}</strong>
          <span className="hidden sm:inline">{t.makesMore}</span>
        </>
      ),
    },
    {
      id: "hours",
      icon: (
        <span
          className={cn(
            "block h-2 w-2 rounded-full",
            status === null ? "bg-white/50" : status.open ? "bg-primary animate-pulse-soft" : "bg-red-500",
          )}
        />
      ),
      content: (
        <>
          {status && <strong className="font-bold">{status.text}</strong>}
          <span className={cn(status && "hidden sm:inline")}>
            {status && " · "}
            {hours.daysLabel[locale]} {hours.timeLabel[locale]} · {hours.offLabel[locale]}
          </span>
        </>
      ),
    },
    {
      id: "services",
      icon: <Wrench className="w-4 h-4" />,
      content: (
        <>
          <strong className="font-bold">{t.services}</strong>
          <span className="hidden sm:inline">{t.servicesMore}</span>
        </>
      ),
    },
    {
      id: "address",
      icon: <MapPin className="w-4 h-4" />,
      href: "#location",
      content: (
        <>
          <bdi className="font-bold">{site.name}</bdi> — {site.address.full[locale]}
        </>
      ),
    },
    {
      id: "phone",
      icon: <Phone className="w-4 h-4" />,
      href: `tel:${contact.tel}`,
      content: (
        <>
          {t.contact} <strong className="font-bold">{tr(contact.name, locale)}</strong>{" "}
          <span dir="ltr" className="num font-bold">
            {contact.number}
          </span>
        </>
      ),
    },
  ];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const item = items[index];
  const Wrapper = item.href ? "a" : "span";

  return (
    <div
      className="bg-ink text-white text-[13px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-center gap-4">
        <div className="relative flex-1 min-w-0 h-full overflow-hidden" aria-live="off">
          <Wrapper
            key={item.id}
            {...(item.href ? { href: item.href } : {})}
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-2 animate-ticker",
              item.href && "hover:text-primary-light transition-colors",
            )}
          >
            <span className="shrink-0 text-primary-light grid place-items-center" aria-hidden>
              {item.icon}
            </span>
            <span className="truncate">{item.content}</span>
          </Wrapper>
        </div>

        {/* مؤشرات — للكمبيوتر */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0" role="group" aria-label={t.dots}>
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t.show(i + 1)}
              aria-current={i === index}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-5 bg-primary" : "w-1.5 bg-white/30 hover:bg-white/60",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
