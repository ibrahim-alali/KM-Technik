import { ArrowUp, CheckCircle2, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

const offered = [
  "ميكانيك سيارات ديزل وبنزين",
  "سمكرة وبويا ودهان",
  "قطع غيار لجميع الأنواع",
  "دوزان ميزان وصيانة",
  "غيار زيت",
  "غسيل وتلميع وزينة سيارات",
];

export function Location() {
  return (
    <section id="location" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <Reveal className="lg:col-span-7 rounded-3xl bg-ink text-white p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-primary/25 blur-2xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-white/10 text-primary-light text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" aria-hidden />
                {site.location}
              </span>
              <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold leading-snug">مركز {site.name} للسيارات</h3>
              <p className="mt-3 text-white/75 leading-7 max-w-xl">
                نرحب بكم في مركز {site.name} في <strong className="text-white">{site.location}</strong> لجميع خدمات
                ميكانيك سيارات الديزل والبنزين، السمكرة والدهان، قطع الغيار، دوزان الميزان، الصيانة، غيار الزيت، والغسيل
                والتلميع والزينة — لجميع أنواع السيارات.
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-[14px]">
                {offered.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 bg-white/5 rounded-xl px-4 py-3 border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 rounded-3xl bg-primary-wash border border-primary-light p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <Logo size={64} className="rounded-2xl border-primary-light" />
              <h3 className="mt-5 text-2xl font-extrabold text-ink">العنوان الثابت</h3>
              <p className="mt-2 text-lg font-extrabold text-primary-darker">{site.location}</p>
              <p className="mt-3 text-sm text-ink-soft leading-7">
                يمكنك الاطلاع على تفاصيل كل خدمة عبر الضغط على زر «عرض المزيد من المعلومات» في بطاقة الخدمة أعلاه.
              </p>
            </div>

            <a
              href="#services"
              className="mt-8 w-full h-12 px-6 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <span>العودة إلى الخدمات</span>
              <ArrowUp className="w-4 h-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
