"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { archive } from "@/data/project-archive";
import { categories, featuredSlugs, projects, projectStatuses } from "@/data/projects";
import snapshot from "@/data/github-snapshot.json";
import { asset, formatDate } from "@/lib/utils";

const dates = new Map(
  snapshot.repositories.map((repo) => [repo.name.toLowerCase(), repo.pushedAt]),
);
const featured = new Set<string>(featuredSlugs);
const entries = [
  ...projects.map((project) => ({
    id: project.slug,
    title: project.title,
    description: project.summary,
    tech: project.tech,
    category: project.category,
    status: project.status ?? "Project",
    href: `/work/${project.slug}/`,
    updated: dates.get(project.github?.split("/").at(-1)?.toLowerCase() ?? ""),
    featured: featured.has(project.slug),
    repository: project.github?.split("/").at(-1),
    live: project.live,
    cover: project.cover,
  })),
  ...archive.map((project) => ({
    ...project,
    updated: dates.get(project.id.toLowerCase()),
    featured: false,
    repository: project.id,
    cover: undefined,
  })),
];

const techOptions = Array.from(new Set(entries.flatMap(({ tech }) => tech))).sort((a, b) =>
  a.localeCompare(b),
);

const control = "border-line bg-surface text-ink min-h-11 w-full rounded-lg border px-3 py-2";

export function ProjectExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [tech, setTech] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("curated");
  const [view, setView] = useState<"list" | "grid">("list");
  const words = query.toLowerCase().trim().split(/\s+/);

  const visible = entries.filter((entry) => {
    const searchable = [entry.title, entry.description, entry.repository, ...entry.tech]
      .join(" ")
      .toLowerCase();

    return (
      words.every((word) => searchable.includes(word)) &&
      (!category || category === entry.category) &&
      (!tech || entry.tech.includes(tech)) &&
      (!status || (status === "Featured" ? entry.featured : status === entry.status))
    );
  });

  if (sort === "recent") {
    visible.sort(
      (a, b) => (b.updated ?? "").localeCompare(a.updated ?? "") || a.title.localeCompare(b.title),
    );
  }

  return (
    <>
      <div className="border-line bg-surface/70 shadow-soft mt-10 grid gap-4 rounded-2xl border p-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="text-step--1">
          Search projects
          <input
            type="search"
            className={control}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or keyword"
          />
        </label>
        <Filter label="Category" value={category} onChange={setCategory} options={categories} />
        <Filter label="Technology" value={tech} onChange={setTech} options={techOptions} />
        <Filter
          label="Status"
          value={status}
          onChange={setStatus}
          options={["Featured", ...projectStatuses]}
        />
        <label className="text-step--1">
          Sort
          <select className={control} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="curated">Featured first</option>
            <option value="recent">Recently pushed</option>
          </select>
        </label>
      </div>
      <div className="my-5 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-muted">
          {visible.length} {visible.length === 1 ? "project" : "projects"} · GitHub checked{" "}
          {formatDate(snapshot.syncedAt)}
        </p>
        <div role="group" aria-label="View style" className="flex gap-2">
          {(["list", "grid"] as const).map((style) => (
            <button
              key={style}
              type="button"
              aria-pressed={view === style}
              onClick={() => setView(style)}
              className="border-line aria-pressed:bg-surface-2 min-h-11 rounded-lg border px-4 py-2 capitalize"
            >
              {style === "list" ? "List" : "Grid"}
            </button>
          ))}
        </div>
      </div>
      {visible.length ? (
        <ul
          className={
            view === "list"
              ? "divide-line border-line divide-y border-y"
              : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {visible.map((entry) => (
            <li
              key={entry.id}
              className={
                view === "list"
                  ? "grid gap-2 py-5 md:grid-cols-[1fr_2fr] md:gap-6"
                  : "border-line bg-surface rounded-2xl border p-5"
              }
            >
              <div className="min-w-0">
                {view === "grid" && entry.cover && (
                  <div className="relative mb-4 aspect-video overflow-hidden rounded-lg border border-line bg-surface-2">
                    <Image src={asset(entry.cover)} alt="" fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 86vw" className="object-contain" />
                  </div>
                )}
                <p className="text-step--1 text-muted">
                  {entry.category} · {entry.status}
                </p>
                <h2 className="heading text-step-1 mt-1">
                  {entry.href.startsWith("/") ? (
                    <Link href={entry.href} className="link-underline hover:text-accent">
                      {entry.title}
                    </Link>
                  ) : (
                    <a href={entry.href} className="link-underline hover:text-accent">
                      {entry.title}
                    </a>
                  )}
                </h2>
              </div>
              <div>
                <p>{entry.description}</p>
                {entry.live && (
                  <a className="text-accent underline" href={entry.live}>
                    Public demo
                  </a>
                )}
                <p className="text-step--1 text-muted mt-1">{entry.tech.join(" · ")}</p>
                {entry.updated && (
                  <p className="text-step--1 text-muted mt-1">
                    GitHub push <time dateTime={entry.updated}>{formatDate(entry.updated)}</time>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-line rounded-2xl border p-7">
          <p>No projects match these filters.</p>
          <button
            type="button"
            className="text-accent mt-3 underline"
            onClick={() => {
              setQuery("");
              setCategory("");
              setTech("");
              setStatus("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

function Filter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-step--1">
      {label}
      <select className={control} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Any {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
