import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArchitectureFlow } from "@/components/work/ArchitectureFlow";
import { featuredProjects } from "@/data/projects";
import { asset } from "@/lib/utils";

export function Work() {
  const [lead, ...remaining] = featuredProjects;

  return (
    <section id="work" aria-labelledby="work-title" className="section selected-work">
      <div className="container-grid">
        <header className="editorial-section-heading">
          <h2 id="work-title" className="display text-step-5">Selected engineering work</h2>
          <Link href="/work/" className="editorial-link">Project explorer <ArrowUpRight size={16} aria-hidden /></Link>
        </header>
        <article className="work-lead">
          <div className="work-lead-copy">
            <p className="editorial-label">{lead.category}</p>
            <h3><Link href={`/work/${lead.slug}/`}>{lead.title}</Link></h3>
            <p>{lead.summary}</p>
            <Link className="editorial-link" href={`/work/${lead.slug}/`}>Read the case study <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
          {lead.architecture && <ArchitectureFlow architecture={lead.architecture} compact />}
        </article>
        <ul className="work-list">
          {remaining.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}/`} className="work-row">
                <div className="work-row-title">
                  <p className="editorial-label">{project.category} <span>·</span> {project.status}</p>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.summary}</p>
                {project.cover && <div className="work-thumb">
                  <Image src={asset(project.cover)} alt="" fill sizes="160px" className="object-cover object-top" />
                </div>}
                <ArrowUpRight className="work-arrow" size={22} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
