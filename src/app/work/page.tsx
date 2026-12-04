import type { Metadata } from "next";
import Link from "next/link";
import { ProjectExplorer } from "@/components/work/ProjectExplorer";

export const metadata: Metadata = {
  title: "Project archive",
  description:
    "Search Kevin Kattakayam’s projects in distributed systems, product engineering, applied AI and research.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Project archive | Kevin Kattakayam",
    description: "Engineering case studies, research artifacts and public prototypes.",
    url: "/work/",
  },
};

export default function WorkPage() {
  return (
    <section className="container-grid pt-32 pb-24" aria-labelledby="archive-title">
      <div className="work-header !mb-0">
        <h1 id="archive-title" className="display text-step-5">
          Project archive
        </h1>
        <Link href="/work/compare/" className="link-underline">
          Compare case studies
        </Link>
      </div>
      <p className="text-muted text-step-1 mt-5 max-w-[46ch]">
        Explore case studies, research artifacts and prototypes by technology, category or status.
      </p>
      <ProjectExplorer />
    </section>
  );
}
