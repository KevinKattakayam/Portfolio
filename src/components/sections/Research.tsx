import Link from "next/link";
import { publication, research } from "@/data/credentials";
import { asset } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Research() {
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
          <ul className="border-line divide-line divide-y border-y">
            {research.map((entry) => (
              <li key={entry.title} className="py-7">
                <p className="text-muted text-step--1">{entry.status}</p>
                <h3 className="heading text-step-2 mt-2">
                  <a href={entry.href} className="link-underline hover:text-accent">
                    {entry.title}
                  </a>
                </h3>
                <p className="mt-3">{entry.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
