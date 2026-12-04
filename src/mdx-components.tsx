import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { articleHeadingId } from "@/lib/article-headings";

// Required by @next/mdx. Global element overrides for every MDX post.
const components: MDXComponents = {
  pre: CodeBlock,
  h2: ({ children, ...props }) => (
    <h2
      {...props}
      id={props.id ?? (typeof children === "string" ? articleHeadingId(children) : undefined)}
    >
      {children}
    </h2>
  ),
  a: ({ href = "", ...props }) => (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
