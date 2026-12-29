"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { EVENTS } from "@/lib/events";

const Palette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), {
  ssr: false,
});

/**
 * Loads and mounts the command menu on its first keyboard or pointer invocation.
 */
export function LazyCommandPalette() {
  const [mounted, setMounted] = useState(false);
  const [openOnMount, setOpenOnMount] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const arm = () => {
      setOpenOnMount(true);
      setMounted(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        arm();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENTS.openPalette, arm);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENTS.openPalette, arm);
    };
  }, [mounted]);

  return mounted ? <Palette initialOpen={openOnMount} /> : null;
}
