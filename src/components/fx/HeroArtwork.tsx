"use client";

import { useEffect, useRef } from "react";
import { useSiteReducedMotion } from "@/lib/site-motion";

export function HeroArtwork() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useSiteReducedMotion();

  useEffect(() => {
    const surface = root.current;
    if (!surface || reduced) return;
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      surface.style.removeProperty("--art-x");
      surface.style.removeProperty("--art-y");
    };

    const move = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = surface.getBoundingClientRect();
        surface.style.setProperty(
          "--art-x",
          `${((clientX - bounds.left) / bounds.width - 0.5) * 14}px`,
        );
        surface.style.setProperty(
          "--art-y",
          `${((clientY - bounds.top) / bounds.height - 0.5) * 10}px`,
        );
      });
    };

    surface.addEventListener("pointermove", move);
    surface.addEventListener("pointerleave", reset);
    return () => {
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [reduced]);

  return (
    <div ref={root} className="identity-art" aria-hidden="true">
      <svg viewBox="0 0 620 530" className="identity-orbit" focusable="false">
        <defs>
          <linearGradient
            id="identity-line"
            x1="118"
            x2="516"
            y1="435"
            y2="102"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--accent)" stopOpacity=".12" />
            <stop offset=".55" stopColor="var(--accent)" stopOpacity=".76" />
            <stop offset="1" stopColor="var(--orbit-highlight)" stopOpacity=".94" />
          </linearGradient>
          <linearGradient
            id="identity-letter"
            x1="224"
            x2="440"
            y1="160"
            y2="368"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--ink)" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
          <radialGradient id="identity-glow">
            <stop stopColor="var(--accent)" stopOpacity=".16" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="310" cy="265" r="234" fill="url(#identity-glow)" />
        <g fill="none" stroke="var(--orbit-grid)">
          <path d="M72 265H548M310 34V496" strokeDasharray="3 8" />
          <circle cx="310" cy="265" r="213" strokeDasharray="1 6" />
          <circle cx="310" cy="265" r="184" />
          <circle cx="310" cy="265" r="148" strokeDasharray="3 7" />
          <circle cx="310" cy="265" r="103" />
          <ellipse cx="310" cy="265" rx="247" ry="98" transform="rotate(29 310 265)" />
        </g>

        <ellipse
          cx="310"
          cy="265"
          rx="249"
          ry="86"
          transform="rotate(-34 310 265)"
          fill="none"
          stroke="url(#identity-line)"
          strokeWidth="1.6"
        />
        <path
          d="M111 342 C155 404 277 360 381 292 C488 223 551 139 510 114"
          fill="none"
          stroke="url(#identity-line)"
          strokeWidth="2"
        />

        <g className="identity-ring-markers" fill="var(--accent)">
          <circle cx="310" cy="81" r="4.8" />
          <circle cx="310" cy="449" r="2.6" opacity=".65" />
        </g>
        <g className="identity-inner-marker" fill="var(--orbit-highlight)">
          <circle cx="458" cy="265" r="4.2" />
        </g>

        <path
          className="identity-letter"
          d="M252 171H290V245L369 171H418L322 263L426 359H374L290 280V359H252Z"
          fill="url(#identity-letter)"
        />
        <path d="M226 171V359" fill="none" stroke="url(#identity-line)" strokeWidth="2" />
        <g fill="var(--orbit-highlight)">
          <circle cx="510" cy="114" r="4.5" />
          <circle cx="111" cy="342" r="3" opacity=".7" />
        </g>
      </svg>
    </div>
  );
}
