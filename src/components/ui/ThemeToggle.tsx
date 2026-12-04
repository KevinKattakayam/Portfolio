"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { setMotionPreference, useMotionPreference, useSiteReducedMotion } from "@/lib/site-motion";
import { cn } from "@/lib/utils";

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
] as const;

export function useThemeSwitch() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const reduced = useSiteReducedMotion();

  const switchTo = (next: string, origin: { x: number; y: number }) => {
    if (next === theme) return;
    if (!document.startViewTransition || reduced || next === resolvedTheme || next === "system") {
      setTheme(next);
      return;
    }

    const { x, y } = origin;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 450,
            easing: "cubic-bezier(.2,.75,.2,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // The theme still applies if the browser skips or interrupts the animation.
      });
  };

  return { theme, switchTo, setTheme };
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, switchTo } = useThemeSwitch();
  const reducedPreference = useMotionPreference();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (wrapper.current?.contains(document.activeElement)) trigger.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="appearance-wrapper"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-label="Appearance settings"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className={cn(
          "text-ink hover:bg-surface-2 grid size-10 place-items-center rounded-full transition-colors",
          className,
        )}
      >
        <Sun className="hidden size-[18px] dark:block" aria-hidden />
        <Moon className="size-[18px] dark:hidden" aria-hidden />
      </button>

      {open && (
        <div id={panelId} className="appearance-panel">
          <fieldset>
            <legend>Color theme</legend>
            <div className="appearance-choices">
              {themes.map(({ value, label, icon: Icon }) => (
                <label key={value}>
                  <input
                    className="sr-only"
                    type="radio"
                    name={panelId}
                    value={value}
                    checked={(theme ?? "system") === value}
                    onChange={(event) => {
                      const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
                      if (!bounds) return;
                      switchTo(value, {
                        x: bounds.left + bounds.width / 2,
                        y: bounds.top + bounds.height / 2,
                      });
                    }}
                  />
                  <span>
                    <Icon aria-hidden size={16} />
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="appearance-motion">
            <input
              type="checkbox"
              checked={reducedPreference}
              onChange={(event) => setMotionPreference(event.currentTarget.checked)}
            />
            Always reduce motion
          </label>
        </div>
      )}
    </div>
  );
}
