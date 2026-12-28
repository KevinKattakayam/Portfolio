import Link from "next/link";

const capabilities = [
  { title: "Backend and systems", description: "Stream ingestion, durable delivery and process recovery across Go, Rust, Kafka and ClickHouse.", project: "Observability pipeline", slug: "observability-pipeline" },
  { title: "Frontend and product", description: "Collaborative editing, workspace roles and an interface that recovers edits after a restart.", project: "DevSync", slug: "devsync" },
  { title: "Applied AI and retrieval", description: "Workspace-scoped evidence retrieval with text and table citations that lead back to the PDF.", project: "Research Paper Navigator", slug: "research-paper-navigator" },
  { title: "Data and infrastructure", description: "Transactional capacity accounting and reconciliation when gate and service state disagree.", project: "YatraSeal", slug: "yatraseal" },
  { title: "Reliability and security", description: "Revision-bound approvals, bounded verification and replay that can substantiate a policy violation.", project: "LogicGuard", slug: "logicguard" },
];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section container-grid">
      <header className="editorial-section-heading">
        <h2 id="skills-title" className="display text-step-5">Engineering capabilities</h2>
      </header>
      <dl className="capability-list">
        {capabilities.map(({ title, description, project, slug }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{description} <Link href={`/work/${slug}/`}>{project}</Link></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
