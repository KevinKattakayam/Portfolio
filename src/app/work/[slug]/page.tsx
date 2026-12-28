import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureFlow } from "@/components/work/ArchitectureFlow";
import { ProjectArt } from "@/components/work/ProjectArt";
import { CaseStudyKeys } from "@/components/work/CaseStudyKeys";
import { ShareButton } from "@/components/ui/ShareButton";
import { featuredProjects, getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { asset } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const path = `/work/${p.slug}/`;
  const image = (featuredProjects.includes(p) || p.slug === "routewise") ? `/sharing/${p.slug}.png` : "/og.png";
  const title = `${p.title} | ${site.name}`;
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: path },
    openGraph: {
      title,
      type: "article",
      description: p.summary,
      url: path,
      siteName: site.name,
      images: [{ url: image, width: 1200, height: 630, alt: `${p.title} by ${site.name}` }],
    },
    twitter: { card: "summary_large_image", title, description: p.summary, images: [image] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const links = [
    { label: p.githubLabel ?? "Source on GitHub", href: p.github },
    { label: p.demoLabel ?? "Public demo", href: p.live },
    { label: "Read the paper", href: p.paper },
  ];

  return (
    <article className="case-study">
      <CaseStudyKeys prev={prev.slug} next={next.slug} />
      <div className="container-grid">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/work/" className="editorial-link">← Project explorer</Link>
          <div className="flex flex-wrap items-center gap-3">
            <Link className="editorial-link" href={`/work/compare/?left=${p.slug}`}>Compare case study</Link>
            <ShareButton title={`${p.title} by ${site.name}`} />
          </div>
        </div>
        <header className={p.cover ? "case-hero mt-5" : "case-hero case-hero-illustrated mt-5"}>
          <div>
            <p className="editorial-label">{p.category} · {p.status ?? "Project"}</p>
            <h1 className="case-title display text-step-5 mt-4">{p.title}</h1>
            <p className="text-step-2 mt-5 max-w-[36ch]">{p.summary}</p>
            <p className="text-muted mt-4">{p.role}</p>
            <div className="mt-3 flex flex-wrap gap-x-6">
              {links.map(({ label, href }) => href && (
                <a key={href} href={href} className="editorial-link">{label} ↗</a>
              ))}
            </div>
          </div>
          {!p.cover && (
            <div className="case-hero-art" aria-hidden="true">
              <ProjectArt variant={p.art} seed={p.slug} className="case-hero-illustration" />
            </div>
          )}
        </header>
        <nav className="case-jump" aria-label="In this case study">
          <a href="#the-problem">Problem</a>
          {p.architecture && <a href="#architecture-title">Architecture</a>}
          <a href="#approach">Engineering decisions</a>
          <a href="#implementation">Implementation</a>
          <a href="#outcome">Evidence</a>
          {p.limitations && <a href="#scope">Limitations</a>}
        </nav>
        {p.cover && (
          <figure className="mt-6 max-w-[64rem]">
            <div className="case-cover">
              <Image
                src={asset(p.cover)}
                alt={p.coverAlt ?? `${p.title} screenshot`}
                fill
                sizes="(min-width: 1200px) 1024px, 94vw"
                className="object-contain"
              />
            </div>
            {p.coverCaption && <figcaption className="text-muted text-step--1 mt-2">{p.coverCaption}</figcaption>}
          </figure>
        )}
      </div>

      <div className="container-grid section space-y-14 md:space-y-20">
        <Block id="the-problem" title="The problem">
          <p className="text-step-1">{p.caseStudy.problem}</p>
        </Block>
        {p.architecture && (
          <Block id="architecture-title" title="System architecture">
            <ArchitectureFlow architecture={p.architecture} />
          </Block>
        )}
        <Block id="approach" title="Engineering decisions">
          <ol className="space-y-6">
            {p.caseStudy.process.map(({ title, body }) => (
              <li key={title} className="border-line border-t pt-4">
                <h3 className="heading text-step-1">{title}</h3>
                <p className="text-muted mt-2">{body}</p>
              </li>
            ))}
          </ol>
        </Block>
        <Block id="implementation" title="What I built">
          <ul className="list-disc space-y-3 pl-5">
            {p.caseStudy.solution.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </Block>
        <Block id="outcome" title="Results and evidence">
          {p.metrics.length > 0 && (
            <dl className="case-metrics mb-6">
              {p.metrics.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="heading text-step-2">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p>{p.caseStudy.result}</p>
          {p.evidence?.length ? (
            <ul className="case-evidence mt-5">
              {p.evidence.map(({ label, href }) => (
                <li key={href}><a href={href}>{label} ↗</a></li>
              ))}
            </ul>
          ) : null}
        </Block>
        {p.limitations && <Block id="scope" title="Scope and limitations"><p>{p.limitations}</p></Block>}
        <Block id="stack" title="Technology">
          <ul className="case-stack flex flex-wrap gap-x-5 gap-y-2">
            {p.tech.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </Block>
      </div>
      <nav aria-label="Next project" className="border-line border-t">
        <Link href={`/work/${next.slug}/`} className="container-grid block py-12">
          <span className="editorial-label">Next case study</span>
          <span className="heading text-step-3 mt-2 block">{next.title} ↗</span>
        </Link>
      </nav>
    </article>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid-12 gap-y-4">
      <h2 className="heading text-step-2 col-span-4 md:col-span-4">{title}</h2>
      <div className="col-span-4 max-w-[68ch] md:col-span-7 md:col-start-6">{children}</div>
    </section>
  );
}
