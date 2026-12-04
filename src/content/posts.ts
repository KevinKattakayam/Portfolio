/**
 * Blog registry. To add a post:
 *   1. Create src/content/blog/<slug>.mdx
 *   2. Add an entry here (newest first).
 * Kept separate from the MDX so lists and the command palette stay tiny.
 */
export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO
  readingMinutes: number;
  tags: string[];
  sections?: string[];
};

export const posts: PostMeta[] = [
  {
    slug: "at-least-once-without-losing-sleep",
    title: "At-least-once delivery without losing sleep",
    summary:
      "How my observability pipeline commits Kafka offsets, and why a circuit breaker turns a database outage into lag instead of loss.",
    date: "2026-08-14",
    readingMinutes: 5,
    tags: ["Kafka", "Rust", "Distributed systems"],
    sections: [
      "The shape of the pipeline",
      "Commit after the write, not before",
      "Don't hammer a struggling database",
      "Proving it",
    ],
  },
  {
    slug: "a-jargon-firewall-for-llm-outputs",
    title: "A jargon firewall for LLM outputs",
    summary:
      "Using Pydantic validators to constrain the vocabulary of generated patient-facing summaries.",
    date: "2026-06-02",
    readingMinutes: 4,
    tags: ["LLMs", "Pydantic", "LangGraph"],
    sections: [
      "Prompts are requests, not guarantees",
      "Validate the output like any other untrusted input",
      "Context makes warnings useful",
      "What I took from it",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
