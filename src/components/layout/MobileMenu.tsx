"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { nav, site } from "@/data/site";
import { SectionLink } from "./SectionLink";

/** Full-screen menu for small screens. Traps focus and closes on Escape. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const menu = panel.current;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const previouslyFocused = document.activeElement as HTMLElement | null;
    menu?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !menu) return;
      const focusable = menu.querySelectorAll<HTMLElement>("a, button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.__lenis?.start();
      if (
        !document.activeElement ||
        document.activeElement === document.body ||
        menu?.contains(document.activeElement)
      ) {
        previouslyFocused?.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  return (
    open && (
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="mobile-menu-panel bg-ink text-bg fixed inset-0 z-[75] flex flex-col overflow-y-auto"
      >
        <div className="container-grid flex h-[calc(var(--header-h)+0.75rem)] items-end justify-end pb-1">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="bg-bg text-ink mr-2 grid size-10 place-items-center rounded-full"
          >
            <X className="size-[18px]" aria-hidden />
          </button>
        </div>
        <nav
          aria-label="Mobile"
          className="container-grid flex flex-1 flex-col justify-center py-4"
        >
          <ul className="space-y-1">
            <li><Link href="/work/" onClick={onClose} className="display text-step-3 block py-1">Project explorer</Link></li>
            {nav.map((item) => (
              <li key={item.id}>
                <SectionLink
                  id={item.id}
                  onNavigate={onClose}
                  className="display text-step-3 hover:text-accent focus-visible:text-accent block py-1 transition-colors"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-grid flex flex-wrap items-center justify-between gap-4 pb-8">
          <a href={`mailto:${site.email}`} className="link-underline text-step-0">
            {site.email}
          </a>
          <Link
            href="/recruiter/"
            onClick={onClose}
            className="bg-bg text-ink rounded-full px-4 py-2"
          >
            Resume
          </Link>
        </div>
      </div>
    )
  );
}
