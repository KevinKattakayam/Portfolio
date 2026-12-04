import type { Metadata } from "next";
import { asset } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { ShareButton } from "@/components/ui/ShareButton";
import { ArchitectureFlow } from "@/components/work/ArchitectureFlow";
import { CaseStudyKeys } from "@/components/work/CaseStudyKeys";
import { ProjectArt } from "@/components/work/ProjectArt";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      title: `${p.title}, a case study by ${site.name}`,
      description: p.summary,
      url: `/work/${p.slug}/`,
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const links = [
    p.live && { label: p.demoLabel ?? "Public demo", href: p.live },
    p.github && { label: p.githubLabel ?? "Source on GitHub", href: p.github },
    p.paper && { label: "Read the paper", href: p.paper },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <article className="pt-32">
      <CaseStudyKeys prev={prev.slug} next={next.slug} />
      <div className="container-grid">
        <div className="flex items-center justify-between gap-4">
          <Link href="/work/" className="link-underline text-muted hover:text-ink">
            Project archive
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Link
              href={`/work/compare/?left=${p.slug}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Compare
            </Link>
            <ShareButton title={`${p.title}, a case study by ${site.name}`} />
          </div>
        </div>

        <header className="grid-12 mt-10 gap-y-8">
          <div className="col-span-4 md:col-span-9">
            <p className="text-muted">
              {p.category}
              {p.status ? ` · ${p.status}` : ""}
              {p.year ? ` · ${p.year}` : ""}
            </p>
            <h1 data-glitch className="display text-step-5 mt-3">
              {p.title}
            </h1>
            <p className="heading text-step-2 mt-6 max-w-[34ch]">{p.summary}</p>
          </div>
          <dl className="border-line col-span-4 grid grid-cols-2 gap-6 border-t pt-6 md:col-span-12 md:grid-cols-4">
            <div>
              <dt className="text-step--1 text-muted">Role</dt>
              <dd className="mt-1">{p.role}</dd>
            </div>
            <div>
              <dt className="text-step--1 text-muted">Type</dt>
              <dd className="mt-1">{p.category}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-step--1 text-muted">Links</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: i === 0 ? "ink" : "outline", size: "sm" })}
                  >
                    {l.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </header>
      </div>

      <div className="container-grid mt-8">
        <nav className="case-jump" aria-label="In this case study">
          {p.architecture && <a href="#architecture-title">Architecture</a>}
          <a href="#the-problem">Problem</a>
          <a href="#approach">Approach</a>
          <a href="#outcome">Results and evidence</a>
          {p.limitations && <a href="#scope">Scope</a>}
          <a href="#stack">Stack</a>
        </nav>
      </div>
      <div className="container-grid mt-8">
        <figure>
          <div className="border-line bg-surface relative aspect-[16/9] overflow-hidden rounded-[1.75rem] border md:aspect-[21/9]">
            {p.cover ? (
              <Image
                src={asset(p.cover)}
                alt={p.coverAlt ?? `${p.title} screenshot`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            ) : (
              <ProjectArt variant={p.art} seed={p.slug} className="absolute inset-0" />
            )}
          </div>

          {p.coverCaption && (
            <figcaption className="text-muted text-step--1 mt-2">{p.coverCaption}</figcaption>
          )}
        </figure>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.metrics.map((m) => (
            <div
              key={m.label}
              className="bg-surface flex flex-col-reverse rounded-[var(--radius-card)] p-6"
            >
              <dt className="text-muted mt-1">{m.label}</dt>
              <dd className="display text-step-3">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {p.architecture && (
        <section aria-labelledby="architecture-title" className="container-grid mt-24 md:mt-32">
          <h2 id="architecture-title" className="heading text-step-2 mb-8">
            How it fits together
          </h2>
          <ArchitectureFlow architecture={p.architecture} />
        </section>
      )}

      <div className="container-grid section space-y-24 md:space-y-32">
        <Block id="the-problem" title="The problem">
          <p className="text-step-1">{p.caseStudy.problem}</p>
        </Block>

        <Block id="approach" title="How I approached it">
          <ol className="space-y-8">
            {p.caseStudy.process.map((step) => (
              <li key={step.title} className="border-line border-t pt-6">
                <div>
                  <h3 className="heading text-step-2">{step.title}</h3>
                  <p className="text-muted mt-2">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="implementation" title="What I built">
          <ul className="space-y-4">
            {p.caseStudy.solution.map((s) => (
              <li key={s} className="border-line rounded-2xl border px-5 py-4">
                {s}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="outcome" title="The result">
          <p className="text-step-1">{p.caseStudy.result}</p>
          {p.evidence && (
            <ul className="mt-4 space-y-2">
              {p.evidence.map((item) => (
                <li key={item.href}>
                  <a className="text-accent underline" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Block>
        {p.limitations && (
          <Block id="scope" title="Scope and limitations">
            <p>{p.limitations}</p>
          </Block>
        )}

        <Block id="stack" title="Built with">
          <ul className="flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <li key={t} className="border-line rounded-full border px-4 py-2">
                {t}
              </li>
            ))}
          </ul>
        </Block>
      </div>

      <nav aria-label="Related project" className="border-line border-t">
        <Link
          href={`/work/${next.slug}/`}
          data-cursor-label="Next"
          className="group container-grid flex flex-col gap-3 py-16 md:py-24"
        >
          <span className="text-muted">More engineering work</span>
          <span className="display text-step-5 group-hover:text-accent transition-colors duration-300">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid-12 gap-y-6">
      <h2 className="heading text-step-2 col-span-4 md:col-span-4">{title}</h2>
      <div className="col-span-4 max-w-[64ch] md:col-span-7 md:col-start-6">{children}</div>
    </section>
  );
}
