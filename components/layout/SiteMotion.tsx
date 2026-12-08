"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const main = document.getElementById("main-content");
    if (!main) return;

    const pending = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (
          !isIntersecting ||
          !(target instanceof HTMLElement) ||
          !pending.delete(target)
        ) {
          continue;
        }

        target.setAttribute("data-in-view", "");
        observer.unobserve(target);
      }
    });

    function reset() {
      observer.disconnect();
      for (const target of pending) target.removeAttribute("data-reveal-ready");
      pending.clear();
    }

    const syncMotion = () => {
      reset();
      if (motionPreference.matches) return;

      const targets = main.querySelectorAll<HTMLElement>(
        '[data-reveal]:not([data-reveal="sequence"], [data-in-view]), [data-reveal="sequence"] > :not([data-in-view])',
      );
      const belowViewport = Array.from(targets).filter(
        (target) => target.getBoundingClientRect().top >= window.innerHeight,
      );
      for (const target of belowViewport) {
        target.setAttribute("data-reveal-ready", "");
        pending.add(target);
        observer.observe(target);
      }
    };

    syncMotion();
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      reset();
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, [pathname]);

  return null;
}
