import Link from "next/link";
import { site } from "@/data/site";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className="group flex shrink-0 items-center gap-2.5"
    >
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          rx="8"
          className="fill-accent-soft stroke-line"
        />
        <path
          d="M11 8v16m11-16-9 8 9 8"
          fill="none"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-accent group-hover:stroke-ink transition-colors"
        />
      </svg>
      <span className="text-base font-semibold tracking-tight">{site.shortName}</span>
    </Link>
  );
}
