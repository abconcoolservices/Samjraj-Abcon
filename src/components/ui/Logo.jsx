import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";

// Round badge logo (transparent corners, dark inside), so it needs no background box.
// size: sm (mobile menu) | md (navbar, CTA) | lg (footer)
const sizes = { sm: "h-14 w-14", md: "h-14 w-14 sm:h-16 sm:w-16 lg:h-[4.75rem] lg:w-[4.75rem]", lg: "h-28 w-28 sm:h-32 sm:w-32" };

export default function Logo({ size = "md", className = "" }) {
  const img = images.logo;
  return (
    <Link href="/" aria-label="Samraj AC Service home" className={`flex shrink-0 items-center ${className}`}>
      <span className={`relative block ${sizes[size]}`}>
        <Image src={img.src} alt={img.alt} fill sizes="144px" loading="eager" className="object-contain" />
      </span>
    </Link>
  );
}
