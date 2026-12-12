"use client";

import { useEffect } from "react";

// Animates every element marked with data-reveal="up | left | right | zoom | pop" as it scrolls into view.
// data-delay (ms) staggers neighbours. Without JavaScript, or with "reduce motion", everything just stays visible.
const from = {
  up: "translateY(48px)",
  left: "translateX(-56px)",
  right: "translateX(56px)",
  zoom: "scale(0.92)",
  pop: "scale(0.6)",
};

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // only hide what is still below the screen, so nothing visible flickers
    const hidden = [...document.querySelectorAll("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          target.style.opacity = "";
          target.animate(
            [
              { opacity: 0, transform: from[target.dataset.reveal] ?? from.up },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 750,
              delay: Number(target.dataset.delay ?? 0),
              easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
              fill: "backwards",
            },
          );
        });
      },
      { threshold: 0.12 },
    );

    hidden.forEach((el) => {
      el.style.opacity = "0";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      hidden.forEach((el) => (el.style.opacity = ""));
    };
  }, []);

  return null;
}
