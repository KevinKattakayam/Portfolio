import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ComparisonCards,
  ProjectComparison,
  type ComparableProject,
} from "@/components/work/ProjectComparison";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Compare projects",
  description:
    "Compare Kevin Kattakayam’s case studies by engineering role, technology, recorded outcomes and scope.",
  alternates: { canonical: "/work/compare/" },
};

const comparableProjects: ComparableProject[] = projects.map(
  ({
    slug,
    title,
    summary,
    category,
    status,
    role,
    metrics,
    tech,
    limitations,
    evidence,
    github,
  }) => ({
    slug,
    title,
    summary,
    category,
    status,
    role,
    metrics,
    tech,
    limitations,
    evidence,
    github,
  }),
);

export default function ComparePage() {
  return (
    <section className="container-grid showcase-page" aria-labelledby="comparison-title">
      <Link href="/work/" className="link-underline text-accent">
        Project archive
      </Link>
      <h1 id="comparison-title" className="display text-step-5 mt-5">
        Compare projects
      </h1>
      <p className="text-muted mt-4 max-w-[60ch]">
        View two case studies side by side. Each result includes the context and scope of its own
        evaluation.
      </p>
      <Suspense
        fallback={<ComparisonCards pair={[comparableProjects[0], comparableProjects[1]]} />}
      >
        <ProjectComparison projects={comparableProjects} />
      </Suspense>
    </section>
  );
}
