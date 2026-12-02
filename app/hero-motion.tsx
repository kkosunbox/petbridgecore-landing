"use client";

import { useEffect } from "react";

export function HeroMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const height = hero.offsetHeight;
      const shift = Math.min(Math.max(window.scrollY, 0), height);
      hero.style.setProperty("--hero-shift", String(shift));
      hero.style.setProperty("--hero-fade", String(Math.max(1 - shift / (height * 0.75), 0)));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return null;
}
