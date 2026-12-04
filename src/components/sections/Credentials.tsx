"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { credentialCategories, credentials, type Credential } from "@/data/credentials";
import { asset } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Credentials() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const visible = credentials.filter(
    (credential) =>
      (!category || category === credential.category) &&
      `${credential.title} ${credential.issuer} ${credential.detail ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="section">
      <div className="container-grid">
        <SectionHeader id="credentials" title="Credentials and achievements" />
        <div className="mb-6 grid max-w-2xl gap-4 sm:grid-cols-2">
          <label className="text-step--1">
            Search credentials
            <input
              className="border-line bg-surface min-h-11 w-full rounded-lg border px-3"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title or issuer"
            />
          </label>
          <label className="text-step--1">
            Credential category
            <select
              className="border-line bg-surface min-h-11 w-full rounded-lg border px-3"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">All categories</option>
              {credentialCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="sr-only" role="status">
          {visible.length} credentials and achievements found
        </p>
        {visible.length ? (
          <ul className="divide-line border-line grid divide-y border-y">
            {visible.map((item) => (
              <li
                key={item.title}
                className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] sm:gap-x-6"
              >
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-step--1 text-muted">
                    {item.issuer}
                    {item.detail ? ` · ${item.detail}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <span className="text-step--1 text-muted">{item.category}</span>
                  {item.verification && (
                    <a href={item.verification} className="text-accent underline">
                      Verify credential
                    </a>
                  )}
                  {item.preview && <CertificatePreview title={item.title} preview={item.preview} />}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No credentials match these filters.</p>
        )}
      </div>
    </section>
  );
}

function CertificatePreview({
  title,
  preview,
}: {
  title: string;
  preview: NonNullable<Credential["preview"]>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const src = asset(preview.src);

  return (
    <>
      <button className="text-accent underline" onClick={() => dialog.current?.showModal()}>
        View certificate
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setZoomed(false)}
        className="bg-surface text-ink border-line m-auto max-h-[92svh] w-[min(56rem,94vw)] rounded-xl border p-4 backdrop:bg-black/65"
      >
        <div className="flex flex-wrap items-center gap-4">
          <button onClick={() => dialog.current?.close()}>Close</button>
          <button onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}>
            Zoom
          </button>
          <a href={src} target="_blank" rel="noreferrer" className="text-accent underline">
            Open full size
          </a>
        </div>
        <div className="mt-4 max-h-[72svh] overflow-auto">
          <Image
            src={src}
            alt={preview.alt}
            width={1440}
            height={1000}
            unoptimized
            className={zoomed ? "h-auto w-[150%] max-w-none" : "h-auto w-full"}
          />
        </div>
      </dialog>
    </>
  );
}
