import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/work/ProjectCard";

export function Work() {
  const [lead, ...remaining] = featuredProjects;
  const secondary = remaining.filter((project) => project.cover);
  const others = remaining.filter((project) => !project.cover);

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-grid">
        <div data-reveal className="work-header">
          <h2 id="work-title" className="display text-step-5">
            Selected work
          </h2>
          <div className="text-accent flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/work/compare/" className="link-underline">
              Compare projects
            </Link>
            <Link href="/work/" className="link-underline">
              Browse all projects
            </Link>
          </div>
        </div>
        <ProjectCard project={lead} lead />
        <ul className="project-pair">
          {secondary.map((project) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <ul className="project-index" aria-label="More selected work">
          {others.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}/`} className="project-index-link">
                <div>
                  <p className="project-category">
                    {project.status === "Showcase" ? "Public showcase" : project.category}
                  </p>
                  <h3>{project.title}</h3>
                </div>
                <p className="project-index-summary">{project.summary}</p>
                <span className="project-case-label">Read case study</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
