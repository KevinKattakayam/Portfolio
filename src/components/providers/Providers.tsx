"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { useEffect, type ReactNode } from "react";
import { useSiteReducedMotion } from "@/lib/site-motion";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: ReactNode }) {
  const reduced = useSiteReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.siteMotion = reduced ? "reduced" : "full";
    return () => {
      delete document.documentElement.dataset.siteMotion;
    };
  }, [reduced]);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion={reduced ? "always" : "user"}>
        <SmoothScroll>{children}</SmoothScroll>
      </MotionConfig>
    </ThemeProvider>
  );
}
