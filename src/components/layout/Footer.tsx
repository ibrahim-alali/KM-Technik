import { MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/site";
import { toArabicDigits } from "@/lib/utils";

const footerLinks = [
  { href: "#services", label: "الخدمات" },
  { href: "#how", label: "آلية العمل" },
  { href: "#impact", label: "نظرة على المركز" },
  { href: "#location", label: "الموقع والتواصل" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3">
              <Logo className="border-white/15" />
              <span className="text-[19px] font-extrabold text-white">{site.name}</span>
            </a>
            <p className="mt-4 leading-7 max-w-md text-sm">
              مركز متكامل لخدمات ميكانيك سيارات الديزل والبنزين، دوزان الميزان، صيانة السيارات، غيار الزيت،
              الغسيل والتلميع، والزينة في {site.location}.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold text-white">أقسام الموقع</p>
            <ul className="mt-4 space-y-3 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-primary transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-extrabold text-white">الموقع</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2 text-white font-bold">
                <MapPin className="w-4 h-4 text-primary" aria-hidden />
                <span>{site.location}</span>
              </li>
              <li>ميكانيك ديزل وبنزين</li>
              <li>دوزان ميزان · صيانة · غيار زيت</li>
              <li>غسيل وتلميع · زينة سيارات</li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>
            © <span className="num">{toArabicDigits(site.copyrightYear)}</span> {site.name} — {site.location}. جميع
            الحقوق محفوظة.
          </p>
          <p className="text-white/60">{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
