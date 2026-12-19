import { site } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-white text-[13px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-center gap-2 text-center">
        <span className="inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary animate-pulse-soft" />
        <span className="truncate">
          مركز <strong className="font-bold">{site.name}</strong> في{" "}
          <strong className="font-bold">{site.location}</strong> — ميكانيك ديزل وبنزين، دوزان ميزان، غيار
          زيت، غسيل وتلميع، وزينة سيارات
        </span>
      </div>
    </div>
  );
}
