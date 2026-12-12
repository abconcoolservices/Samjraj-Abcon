import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";

// Full logo (icon + name). light = white-text version for dark backgrounds.
// size: sm (mobile menu) | md (navbar, CTA) | lg (footer)
const heights = { sm: "h-12", md: "h-14 sm:h-16 xl:h-[4.5rem]", lg: "h-20 lg:h-[4.25rem] xl:h-20" };

export default function Logo({ light = false, size = "md", className = "" }) {
  const img = light ? images.logoLight : images.logo;
  return (
    <Link href="/" aria-label="Samraj Abcon AC Service home" className={`flex shrink-0 items-center ${className}`}>
      <span className={`relative block aspect-[900/262] ${heights[size]}`}>
        <Image src={img.src} alt={img.alt} fill sizes="340px" loading="eager" className="object-contain" />
      </span>
    </Link>
  );
}
