import Image from "next/image";
import Link from "next/link";
import { publication } from "@/data/credentials";
import { getProject } from "@/data/projects";
import { asset } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Research() {
  const routewise = getProject("routewise");
  const scholarlyArticle = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    name: publication.title,
    author: publication.authors.map((name) => ({ "@type": "Person", name })),
    datePublished: publication.date,
    identifier: publication.doi,
    url: publication.href,
    pageStart: "808",
    pageEnd: "814",
    publisher: { "@type": "Organization", name: "IEEE" },
    isPartOf: { "@type": "Book", name: publication.venue },
  };

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="section border-line bg-surface border-y"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(scholarlyArticle).replace(/</g, "\\u003c"),
        }}
      />
      <div className="container-grid">
        <SectionHeader id="research" title="Research" />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-[8%]">
          <article className="border-line border-t pt-7">
            <p className="text-accent text-step--1 font-semibold">IEEE proceedings · March 2026</p>
            <h3 className="heading text-step-3 mt-4 max-w-[24ch]">{publication.title}</h3>
            <p className="text-muted mt-3">{publication.authors.join(" and ")}</p>
            <p className="text-muted mt-1">
              {publication.venue}, pp. {publication.pages}
            </p>
            <p className="mt-5 max-w-[62ch]">{publication.summary}</p>
            <p className="mt-3 max-w-[62ch]">{publication.contribution}</p>
            <p className="text-muted mt-3 max-w-[62ch]">{publication.finding}</p>
            <ul className="text-accent mt-5 flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <a href={publication.href} className="underline">
                  IEEE Xplore
                </a>
              </li>
              <li>
                <a href={`https://doi.org/${publication.doi}`} className="underline">
                  DOI record
                </a>
              </li>
              <li>
                <a
                  href={asset("/research/schamroth-icmsci-2026.bib")}
                  className="underline"
                  download
                >
                  BibTeX
                </a>
              </li>
              <li>
                <Link className="underline" href="/work/schamroth-detection/">
                  Prototype
                </Link>
              </li>
            </ul>
          </article>
          {routewise && (
            <article data-reveal className="research-feature">
              <p className="editorial-label">Ongoing engineering research</p>
              <h3 className="heading text-step-3 mt-4">{routewise.title}</h3>
              <p className="text-muted mt-3">{routewise.summary}</p>
              <p className="mt-5">
                The public showcase documents regional routing probes in Hyderabad and Coimbatore,
                transfer checks, and how a disrupted journey can retain existing ticket commitments.
              </p>
              {routewise.cover && (
                <div className="research-cover">
                  <Image src={asset(routewise.cover)} alt={routewise.coverAlt ?? ""} fill sizes="(min-width: 1024px) 36vw, 90vw" className="object-contain" />
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-x-5">
                <Link className="editorial-link" href="/work/routewise/">Engineering showcase ↗</Link>
                <a className="editorial-link" href={routewise.github}>Public documentation ↗</a>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
