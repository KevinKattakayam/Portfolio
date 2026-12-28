import { ArrowDown } from "lucide-react";
import type { Project } from "@/data/projects";

export function ArchitectureFlow({
  architecture,
  compact = false,
}: {
  architecture: NonNullable<Project["architecture"]>;
  compact?: boolean;
}) {
  return (
    <ol className={compact ? "system-flow system-flow-compact" : "system-flow"} aria-label="System architecture">
      {architecture.nodes.map((node, index) => (
        <li key={node.title}>
          {index > 0 && (
            <p className="flow-connection"><ArrowDown size={14} aria-hidden />{architecture.edges[index - 1]}</p>
          )}
          <div className="flow-node">
            <strong>{node.title}</strong>
            {!compact && <p>{node.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
