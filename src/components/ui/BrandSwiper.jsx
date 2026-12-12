"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SPEED = 0.04; // px per millisecond (40px a second)

// Endless brand strip for phones and tablets: moves on its own, can be swiped by hand,
// and wraps around because the list is rendered twice.
export default function BrandSwiper({ brands }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const autoPlay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    let last;
    let resumeAt = 0;
    let touching = false;
    let position = 0;

    const tick = (now) => {
      const step = last ? Math.min(now - last, 50) : 0;
      last = now;
      const half = el.scrollWidth / 2; // width of one copy (0 while hidden on desktop)

      if (half > 0) {
        if (autoPlay && !touching && now >= resumeAt) {
          position = (position + step * SPEED) % half;
          el.scrollLeft = position;
        } else {
          // swiping: wrap at both ends so it never stops
          if (el.scrollLeft >= half) el.scrollLeft -= half;
          else if (el.scrollLeft <= 0) el.scrollLeft += half;
          position = el.scrollLeft;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const hold = () => (touching = true);
    const release = () => {
      touching = false;
      resumeAt = performance.now() + 1500; // let the swipe settle before moving again
    };

    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", release);
    el.addEventListener("touchcancel", release);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", release);
      el.removeEventListener("touchcancel", release);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="flex overflow-x-auto py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {[0, 1].map((copy) => (
        // margin (not gap) on each tile keeps both copies exactly the same width
        <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {brands.map(({ name, file, h }) => (
            <li
              key={name}
              className="mr-3 flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl bg-white px-4 shadow-[0_10px_20px_-14px_rgb(10_42_107/0.55)] ring-1 ring-brand-100"
            >
              <span className={`relative block w-full ${h}`}>
                <Image src={`/images/brands/${file}.webp`} alt={`${name} AC`} fill sizes="144px" loading="eager" className="object-contain" />
              </span>
            </li>
          ))}
          <li className="mr-3 flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 px-3 text-center">
            <span className="font-heading text-sm font-extrabold leading-tight text-white">
              &amp; All
              <br />
              Major Brands
            </span>
          </li>
        </ul>
      ))}
    </div>
  );
}
