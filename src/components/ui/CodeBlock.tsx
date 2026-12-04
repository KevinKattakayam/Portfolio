"use client";

import { useRef, useState, type ComponentProps } from "react";
import { copyText } from "@/lib/events";

export function CodeBlock(props: ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");

  return (
    <div className="code-block">
      <button
        type="button"
        onClick={async () => {
          const source = pre.current?.textContent;
          setStatus(source && (await copyText(source)) ? "Copied" : "Copy failed");
        }}
        className="text-accent text-step--1 px-3 py-2 underline"
      >
        Copy code
      </button>
      <span role="status" className="text-step--1 text-muted">
        {status}
      </span>
      <pre tabIndex={0} {...props} ref={pre} />
    </div>
  );
}
