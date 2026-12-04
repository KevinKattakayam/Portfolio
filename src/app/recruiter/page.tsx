import type { Metadata } from "next";
import { Suspense } from "react";
import { AvailabilityBadge } from "@/components/sections/AvailabilityBadge";
import { RecruiterTracks, TrackSummary, type Track } from "@/components/work/RecruiterTracks";
import { publication, recruiterCredentials } from "@/data/credentials";
import { timeline } from "@/data/experience";
import { getProject } from "@/data/projects";
import { resumeFile, resumes, site } from "@/data/site";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Recruiter overview",
  description:
    `Kevin Kattakayam’s software engineering portfolio, résumé, and CV. B.Tech Computer Science and Engineering, expected graduation ${site.graduationYear}.`,
  alternates: { canonical: "/recruiter/" },
  openGraph: {
    title: "Recruiter overview | Kevin Kattakayam",
    description: "Selected engineering work, qualifications and resume downloads.",
    url: "/recruiter/",
  },
};

const tracks: Track[] = [
  {
    id: "software",
    label: "Software engineering",
    detail:
      "RouteWise handles journeys with timed connections, a Go/Rust pipeline demonstrates crash recovery, and Research Paper Navigator links search results to exact PDF passages.",
    slugs: ["routewise", "observability-pipeline", "research-paper-navigator"],
  },
  {
    id: "backend",
    label: "Backend",
    detail: "See how the Kafka-to-ClickHouse pipeline recovers after a crash, how RouteWise checks journey constraints, and how DevSync preserves edit history.",
    slugs: ["observability-pipeline", "routewise", "devsync"],
  },
  {
    id: "fullstack",
    label: "Full stack",
    detail: "RouteWise connects web and Flutter clients to a journey API, and DevSync combines real-time editing with workspace permissions and durable history.",
    slugs: ["routewise", "devsync", "collegefind"],
  },
  {
    id: "ai",
    label: "Applied AI",
    detail: "Research Paper Navigator evaluates retrieval and links results to exact PDF passages. PharmaTrace combines label OCR with checks and an audit trail.",
    slugs: ["research-paper-navigator", "pharmatrace"],
  },
  {
    id: "research",
    label: "ML research",
    detail: "Machine vision, self-supervised video representations, and retrieval evaluation.",
    slugs: ["schamroth-detection", "vjepa-video", "research-paper-navigator"],
  },
].map(({ id, label, detail, slugs }) => ({
  id,
  label,
  detail,
  resume: resumeFile,
  projects: slugs.flatMap((slug) => {
    const project = getProject(slug);
    if (!project) return [];
    return [{ slug, title: project.title, summary: project.summary, metric: project.metrics[0] }];
  }),
}));

export default function RecruiterPage() {
  return (
    <article className="recruiter-page container-grid max-w-5xl space-y-10 pt-32 pb-20">
      <header className="recruiter-identity">
        <p className="text-accent font-medium">
          B.Tech CSE student · Expected graduation {site.graduationYear}
        </p>
        <h1 className="display text-step-5 mt-3">{site.name}</h1>
        <AvailabilityBadge className="mt-4" />
        <p className="text-muted text-step-1 mt-5 max-w-[62ch]">
          At TheAiSignal, I worked across React, FastAPI, and release workflows. Choose a hiring
          focus to see the relevant projects, recorded results, and résumé.
        </p>
        <ul className="mt-4 flex flex-wrap gap-4">
          <li>{site.location}</li>
          <li>
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          {site.socials.slice(0, 2).map((social) => (
            <li key={social.href}>
              <a className="underline" href={social.href}>
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </header>
      <section aria-labelledby="recruiter-projects">
        <h2 id="recruiter-projects" className="heading text-step-2 mb-4">
          Work by hiring focus
        </h2>
        <Suspense fallback={<TrackSummary track={tracks[0]} />}>
          <RecruiterTracks tracks={tracks} />
        </Suspense>
      </section>
      <section aria-labelledby="resume-downloads">
        <h2 id="resume-downloads" className="heading text-step-2">
          Résumé and CV
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {resumes.map((resume) => (
            <li key={resume.id}>
              <a
                className="border-line bg-surface inline-block rounded-lg border px-4 py-2 underline"
                href={asset(resume.file)}
                download
              >
                {resume.label} PDF
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="recruiter-experience">
        <h2 id="recruiter-experience" className="heading text-step-2">
          Experience and education
        </h2>
        <ul className="mt-4 space-y-3">
          {timeline
            .filter((entry) => entry.kind === "work" || entry.current)
            .map((entry) => (
              <li key={entry.org}>
                <span className="font-semibold">
                  {entry.title} · {entry.org}
                </span>
                <p className="text-muted">
                  {entry.start}–{entry.end}
                  {entry.duration ? ` · ${entry.duration}` : ""}
                </p>
                <p>{entry.points[0]}</p>
              </li>
            ))}
        </ul>
      </section>
      <section aria-labelledby="recruiter-research">
        <h2 id="recruiter-research" className="heading text-step-2">
          Research and credentials
        </h2>
        <ul className="mt-4 space-y-1">
          <li>
            Completed Amazon ML Summer School 2026
          </li>
          <li>
            Python Web Developer training · ICT Academy with Infosys
          </li>
        </ul>
        <p className="mt-4">
          First author and presenter, IEEE ICMSCI 2026.{" "}
          <a href={publication.href} className="underline">
            {publication.title}
          </a>
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {recruiterCredentials.map((credential) => (
            <li key={credential.title}>
              {credential.title}
              {credential.detail ? ` · ${credential.detail}` : ""}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
