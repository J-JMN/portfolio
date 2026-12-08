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
    const illustrations = main.querySelectorAll("[data-illustration-loop]");
    const observer = new IntersectionObserver((entries) => {
      for (const { intersectionRatio, isIntersecting, target } of entries) {
        const illustration = target.getAttribute("data-illustration-loop");
        if (illustration !== null) {
          const minimumVisible = illustration === "half-visible" ? 0.5 : 0;
          target.toggleAttribute(
            "data-motion-offscreen",
            !isIntersecting || intersectionRatio < minimumVisible,
          );
          continue;
        }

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
    }, { threshold: [0, 0.5] });

    function reset() {
      observer.disconnect();
      for (const target of pending) target.removeAttribute("data-reveal-ready");
      for (const illustration of illustrations) {
        illustration.removeAttribute("data-motion-offscreen");
      }
      pending.clear();
    }

    const syncMotion = () => {
      reset();
      if (motionPreference.matches) return;

      for (const illustration of illustrations) observer.observe(illustration);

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
