import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type LogoProps = { size?: number; className?: string };

export function Logo({ size = 44, className }: LogoProps) {
  return (
    <Image
      src={site.images.logo}
      alt={`شعار ${site.name}`}
      width={size}
      height={size}
      className={cn("rounded-xl object-cover border bg-ink shrink-0", className)}
      style={{ width: size, height: size }}
    />
  );
}
