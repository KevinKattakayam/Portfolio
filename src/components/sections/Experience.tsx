import Link from "next/link";
import { timeline } from "@/data/experience";

export function Experience() {
  const entries = timeline.filter(({ org, kind }) => org !== "Octanet Services" && (kind === "work" || org.startsWith("Karunya")));
  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-line border-y bg-surface">
      <div className="container-grid">
        <header className="editorial-section-heading">
          <h2 id="experience-title" className="display text-step-5">Experience &amp; education</h2>
          <Link href="/recruiter/" className="editorial-link">Résumé and full CV ↗</Link>
        </header>
        <ol className="experience-list">
          {entries.map((entry) => (
            <li key={entry.org}>
              <p className="editorial-label">{entry.start} – {entry.end}</p>
              <div>
                <h3 className="heading text-step-1">{entry.title}</h3>
                <p className="font-semibold">{entry.org}</p>
                <p className="text-muted mt-2">{entry.points[0]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
