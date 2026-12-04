"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { asset } from "@/lib/utils";

export type Track = {
  id: string;
  label: string;
  detail: string;
  resume: string;
  projects: readonly {
    slug: string;
    title: string;
    summary: string;
    metric?: { value: string; label: string };
  }[];
};

export function RecruiterTracks({ tracks }: { tracks: readonly Track[] }) {
  const params = useSearchParams();
  const active = tracks.find((track) => track.id === params.get("role")) ?? tracks[0];

  return (
    <div>
      <div role="group" aria-label="Hiring focus" className="track-controls">
        {tracks.map((track) => (
          <button
            key={track.id}
            type="button"
            aria-pressed={active.id === track.id}
            aria-controls="role-evidence"
            onClick={() => {
              const next = new URL(window.location.href);
              if (track.id === tracks[0].id) next.searchParams.delete("role");
              else next.searchParams.set("role", track.id);
              window.history.pushState(null, "", next);
            }}
          >
            {track.label}
          </button>
        ))}
      </div>
      <TrackSummary track={active} />
    </div>
  );
}

export function TrackSummary({ track }: { track: Track }) {
  return (
    <div id="role-evidence" className="track-panel">
      <div className="track-summary">
        <div aria-live="polite">
          <h3>{track.label}</h3>
          <p>{track.detail}</p>
        </div>
        <a
          href={asset(track.resume)}
          download
          className={buttonVariants({ variant: "ink", size: "sm" })}
        >
          Download résumé
        </a>
      </div>
      <ul className="track-projects" aria-label={`${track.label} projects`}>
        {track.projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}/`} className="link-underline">
              {project.title}
            </Link>
            <p>{project.summary}</p>
            {project.metric && (
              <p className="track-metric">
                <strong>{project.metric.value}</strong> {project.metric.label}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
