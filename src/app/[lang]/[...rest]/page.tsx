import { notFound } from "next/navigation";

/** أي رابط غير موجود داخل اللغة يعرض صفحة 404 المخصصة */
export default function CatchAll() {
  notFound();
}
