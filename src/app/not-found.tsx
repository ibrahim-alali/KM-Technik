import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";

export const metadata = { title: "الصفحة غير موجودة" };

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center bg-canvas px-4 text-center">
      <div>
        <span className="h-16 w-16 rounded-2xl bg-white border border-line text-ink-faint grid place-items-center mx-auto">
          <SearchX className="w-7 h-7" aria-hidden />
        </span>
        <p className="mt-5 text-5xl font-extrabold num text-primary">٤٠٤</p>
        <h1 className="mt-3 text-2xl font-extrabold">الصفحة غير موجودة</h1>
        <p className="mt-2 text-ink-mute">ربما تم نقل الصفحة أو أن الرابط غير صحيح.</p>
        <Link
          href="/"
          className="mt-6 h-12 px-6 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold inline-flex items-center gap-2 transition"
        >
          <ArrowRight className="w-4 h-4" aria-hidden />
          العودة للرئيسية
        </Link>
      </div>
    </main>
  );
}
