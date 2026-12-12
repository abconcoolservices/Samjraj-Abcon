import Image from "next/image";
import { ImageIcon } from "lucide-react";

// cutout: transparent image → shown whole with a soft drop shadow
// else:   normal photo → cropped to fill its box
// no src yet → soft blue placeholder so the layout still looks right
export default function SmartImage({ image, sizes, eager = false, unoptimized = false, className = "" }) {
  if (!image.src) {
    return (
      <div
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-100 via-brand-50 to-white text-brand-300 ${
          image.cutout ? "rounded-3xl" : ""
        } ${className}`}
      >
        <ImageIcon className="h-10 w-10" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      unoptimized={unoptimized}
      {...(eager ? { loading: "eager", fetchPriority: "high" } : {})}
      className={`${image.cutout ? "object-contain drop-shadow-[0_18px_22px_rgba(13,71,176,0.22)]" : "object-cover"} ${className}`}
    />
  );
}
