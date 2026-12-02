"use client";

import LocomotiveScroll from "locomotive-scroll";
import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: LocomotiveScroll | undefined;

    function syncScroll() {
      scroll?.destroy();
      scroll = reducedMotion.matches ? undefined : new LocomotiveScroll();
    }

    syncScroll();
    reducedMotion.addEventListener("change", syncScroll);

    return () => {
      reducedMotion.removeEventListener("change", syncScroll);
      scroll?.destroy();
    };
  }, []);

  return null;
}
