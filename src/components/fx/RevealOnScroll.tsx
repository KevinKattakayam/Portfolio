"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSiteReducedMotion } from "@/lib/site-motion";

export function RevealOnScroll() {
  const pathname = usePathname();
  const reduced = useSiteReducedMotion();

  useEffect(() => {
    if (reduced || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -24px" },
    );

    document
      .querySelectorAll("[data-reveal]:not([data-revealed])")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname, reduced]);

  return null;
}
