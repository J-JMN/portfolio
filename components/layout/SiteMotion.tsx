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

    const observer = new IntersectionObserver(
      (entries) => {
        const groupOffsets = new Map<Element, number>();

        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;

          const group = target.parentElement;
          if (group?.dataset.reveal === "sequence") {
            const offset = groupOffsets.get(group) ?? 0;
            target.style.setProperty("--reveal-delay", `${offset * 110}ms`);
            groupOffsets.set(group, offset + 1);
          }

          target.setAttribute("data-in-view", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -13% 0px", threshold: 0.06 },
    );

    function syncMotion() {
      observer.disconnect();
      if (motionPreference.matches) return;
      main
        ?.querySelectorAll(
          '[data-reveal]:not([data-reveal="sequence"], [data-in-view]), [data-reveal="sequence"] > :not([data-in-view])',
        )
        .forEach((element) => observer.observe(element));
    }

    syncMotion();
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, [pathname]);

  return null;
}
