"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShareButton } from "@/components/ui/ShareButton";
import { buttonVariants } from "@/components/ui/button";
import type { Project } from "@/data/projects";

export type ComparableProject = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "category"
  | "status"
  | "role"
  | "metrics"
  | "tech"
  | "limitations"
  | "evidence"
  | "github"
>;

export function ProjectComparison({ projects }: { projects: readonly ComparableProject[] }) {
  const params = useSearchParams();
  const lookup = (slug: string | null) => projects.find((project) => project.slug === slug);
  const left = lookup(params.get("left")) ?? projects[0];
  const right = lookup(params.get("right"));
  const pair = [
    left,
    right && right.slug !== left.slug
      ? right
      : projects.find((project) => project.slug !== left.slug)!,
  ] as const;

  const update = (changed: "left" | "right", slug: string) => {
    const next = new URL(window.location.href);
    next.searchParams.set("left", changed === "left" ? slug : pair[0].slug);
    next.searchParams.set("right", changed === "right" ? slug : pair[1].slug);
    window.history.pushState(null, "", next);
  };

  return (
    <>
      <div className="comparison-controls">
        {(["left", "right"] as const).map((position, i) => (
          <label key={position}>
            {i === 0 ? "First project" : "Second project"}
            <select value={pair[i].slug} onChange={(e) => update(position, e.target.value)}>
              {projects.map((project) => (
                <option
                  value={project.slug}
                  key={project.slug}
                  disabled={project.slug === pair[1 - i].slug}
                >
                  {project.title}
                </option>
              ))}
            </select>
          </label>
        ))}
        <ShareButton title={`${pair[0].title} and ${pair[1].title} · Kevin Kattakayam`} />
      </div>
      <ComparisonCards pair={pair} />
    </>
  );
}

export function ComparisonCards({
  pair,
}: {
  pair: readonly [ComparableProject, ComparableProject];
}) {
  return (
    <div className="comparison-grid">
      {pair.map((project) => (
        <article key={project.slug} className="comparison-card">
          <header>
            <p>
              {project.category}
              {project.status ? ` · ${project.status}` : ""}
            </p>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
          </header>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Recorded outcomes</dt>
              <dd>
                <ul>
                  {project.metrics.map((metric) => (
                    <li key={metric.label}>
                      <strong>{metric.value}</strong> {metric.label}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.tech.join(" · ")}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>
                {project.limitations ?? (
                  <Link href={`/work/${project.slug}/`} className="link-underline">
                    See case study
                  </Link>
                )}
              </dd>
            </div>
          </dl>
          <div className="comparison-links">
            <Link
              href={`/work/${project.slug}/`}
              className={buttonVariants({ variant: "ink", size: "sm" })}
            >
              Read case study
            </Link>
            {(project.evidence?.[0] || project.github) && (
              <a href={project.evidence?.[0]?.href ?? project.github} className="link-underline">
                {project.evidence?.[0]?.label ?? "GitHub"}
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
