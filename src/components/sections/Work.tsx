import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { ArchitectureFlow } from "@/components/work/ArchitectureFlow";
import { ProjectCard } from "@/components/work/ProjectCard";

export function Work() {
  const [lead, ...remaining] = featuredProjects;

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-grid">
        <header data-reveal className="work-header">
          <h2 id="work-title" className="display text-step-5">Selected engineering work</h2>
          <div className="flex flex-wrap gap-x-5">
            <Link href="/work/compare/" className="editorial-link">Compare case studies</Link>
            <Link href="/work/" className="editorial-link">Project explorer <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </header>
        <article data-reveal className="pipeline-feature">
          <div className="pipeline-copy">
            <p className="project-category">{lead.category}</p>
            <h3 className="heading text-step-4 mt-3">{lead.title}</h3>
            <p className="mt-4 max-w-[44ch]">{lead.summary}</p>
            <Link href={`/work/${lead.slug}/`} className="pipeline-link">
              Read the case study <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
          {lead.architecture && <ArchitectureFlow architecture={lead.architecture} compact />}
        </article>
        <ul className="featured-projects">
          {remaining.map((project) => (
            <li key={project.slug}><ProjectCard project={project} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
