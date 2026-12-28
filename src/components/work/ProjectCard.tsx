import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { asset, cn } from "@/lib/utils";
import type { Project } from "@/data/projects";
import { ProjectArt } from "./ProjectArt";

export function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  const metric = project.metrics[0];

  return (
    <article data-reveal>
      <Link
        href={`/work/${project.slug}/`}
        className={cn("project-feature group", lead && "project-feature-lead")}
      >
        <div
          className={cn("project-media", project.cover && "project-media-screenshot")}
          aria-hidden="true"
        >
          {project.cover ? (
            <div className="project-screenshot">
              <Image
                src={asset(project.cover)}
                alt=""
                fill
                sizes={lead ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 768px) 47vw, 100vw"}
                className={
                  project.coverFit === "contain" ? "bg-[#101d34] object-contain" : "object-cover object-top"
                }
              />
            </div>
          ) : (
            <ProjectArt
              variant={project.art}
              seed={project.slug}
              className="project-illustration"
            />
          )}
        </div>
        <div className="project-details">
          <p className="project-category">{project.category} · {project.status ?? "Project"}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          {metric && (
            <p className="project-metric">
              <strong>{metric.value}</strong> <span>{metric.label}</span>
            </p>
          )}
          <span className="project-case-label inline-flex items-center gap-2">Read case study <ArrowUpRight size={15} aria-hidden /></span>
        </div>
      </Link>
    </article>
  );
}
