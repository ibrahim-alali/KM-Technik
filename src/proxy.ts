import { NextResponse, type NextRequest } from "next/server";

/**
 * توجيه اللغات:
 * - العربية (الأساسية) تبقى على "/" بدون بادئة، وتُخدم داخلياً من /ar
 * - الإنجليزية على "/en"
 * - أي رابط يبدأ بـ /ar يُحوَّل إلى النسخة بدون بادئة
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/ar${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // تجاهل ملفات Next.js الداخلية والملفات الثابتة (صور، خطوط…) وملفات الـ SEO
  matcher: ["/((?!_next|api|images|favicon|icon|apple-icon|sitemap\\.xml|robots\\.txt|.*\\.[\\w]+$).*)"],
};
