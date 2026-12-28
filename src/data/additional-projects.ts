import type { Project } from "./projects";

export const additionalProjects: Project[] = [
  {
    slug: "research-paper-navigator",
    title: "Research Paper Navigator",
    summary:
      "A research workspace that links evidence search results to the exact passage in a PDF.",
    category: "AI systems",
    status: "Prototype",
    year: "2026",
    role: "Personal project · ingestion, retrieval and citation review",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "Supabase",
      "PDFium",
      "BM25",
      "pytest",
      "Playwright",
    ],
    github: "https://github.com/KevinKattakayam/Research-Paper-Navigator",
    live: "https://research-paper-navigator-jj1u.onrender.com/",
    demoLabel: "Public landing page",
    cover: "/images/projects/paper-navigator.webp",
    coverAlt:
      "Research Paper Navigator showing the paper library, PDF reader and an exact citation highlight",
    coverCaption: "Local Chromium walkthrough using an authored example paper.",
    art: "layers",
    size: "small",
    metrics: [
      { value: "93.6%", label: "Recall@10, SciFact development split with 188 labeled claims" },
      { value: "277", label: "local V2.1 tests reported passed, with two intentional OCR skips" },
    ],
    architecture: {
      nodes: [
        { title: "Research workspace", detail: "Paper library, reader and evidence search" },
        { title: "FastAPI", detail: "Workspace access and durable ingestion jobs" },
        {
          title: "PDF extraction and indexing",
          detail: "Confined PDFium worker and PostgreSQL lexical index on staging",
        },
        { title: "Citation review", detail: "Exact quotation, PDF page and source coordinates" },
      ],
      edges: ["Import", "Extract and index", "Resolve evidence"],
    },
    evidence: [
      {
        label: "V2.1 source and deployment matrix",
        href: "https://github.com/KevinKattakayam/Research-Paper-Navigator/blob/6612c39024/README.md#release-status",
      },
      {
        label: "Result comparability evaluation",
        href: "https://github.com/KevinKattakayam/Research-Paper-Navigator/blob/6612c39024/docs/RESULT_COMPARABILITY_EVALUATION.md",
      },
      {
        label: "Retrieval evaluation",
        href: "https://github.com/KevinKattakayam/Research-Paper-Navigator/blob/2a52ba5fbf06/docs/REAL_DATA_EVALUATION.md",
      },
    ],
    limitations:
      "The published V2.1 source adds table-result provenance. The older production landing and account entry are separate from the signed-in V2 staging workspace. Hosted V2.1 acceptance and the shared database migrations remain open.",
    caseStudy: {
      problem:
        "A generated literature summary is difficult to verify without the underlying quote, page and exact reader location.",
      process: [
        {
          title: "Preserve source context",
          body: "Fingerprint inputs, keep extracted text tied to its page geometry and attach citations to document regions.",
        },
        {
          title: "Scope retrieval",
          body: "The local workspace indexes passages in SQLite FTS5. The hosted staging path uses PostgreSQL lexical search within the signed-in workspace.",
        },
        {
          title: "Measure retrieval",
          body: "Evaluate retrieval with labeled title and abstract evidence, then review citation resolution and deterministic result-comparison verdicts on selected licensed papers.",
        },
      ],
      solution: [
        "A three-panel workspace for navigating sources, reading PDFs and inspecting evidence.",
        "Link table scores to numeric glyphs, row and column context, and caption evidence. Represent missing fields explicitly and return an insufficient-evidence verdict where needed.",
      ],
      result:
        "The earlier SciFact run recorded 93.6% Recall@10 on 188 labeled development claims across 5,183 abstracts. The V2.1 record reports 277 passing local regression tests and two intentional OCR skips. A separate, selector-assisted evaluation covered ten comparison pairs across three licensed papers.",
    },
  },
  {
    slug: "routewise",
    title: "RouteWise",
    summary:
      "Plan door-to-door journeys in India around boarding deadlines and required stops, with route, fare, and schedule evidence for each leg.",
    category: "Full stack",
    status: "Showcase",
    year: "2026",
    role: "Personal project · public documentation",
    tech: ["Next.js", "TypeScript", "Flutter", "NestJS", "MapLibre", "Valhalla", "OpenTripPlanner"],
    github: "https://github.com/KevinKattakayam/RouteWise",
    githubLabel: "Public showcase on GitHub",
    cover: "/images/projects/routewise.webp",
    coverFit: "contain",
    coverAlt: "A journey diagram connecting first-mile access, a scheduled departure and last-mile travel",
    coverCaption: "Illustrated journey stages based on the public RouteWise documentation.",
    art: "stages",
    size: "small",
    metrics: [
      { value: "10 / 10", label: "documented local road probes in Hyderabad and Coimbatore" },
      { value: "4", label: "road modes in those probes" },
      { value: "30 / 30", label: "browser fixtures passed at an earlier recorded checkpoint" },
    ],
    architecture: {
      nodes: [
        { title: "Web and Flutter", detail: "Departure, required visits and traveler constraints" },
        { title: "Journey API", detail: "Compare itineraries and manage saved trips" },
        {
          title: "Routing and schedules",
          detail: "Regional road graphs and eligible dated services",
        },
        { title: "Journey options", detail: "Timing, costs and evidence attached to legs" },
      ],
      edges: ["Build request", "Resolve supported stages", "Return options"],
    },
    evidence: [
      {
        label: "Public engineering evidence",
        href: "https://github.com/KevinKattakayam/RouteWise/blob/0f857e1bd0/README.md#engineering-evidence",
      },
    ],
    limitations:
      "Architecture and results come from the public engineering showcase. Routes, fares and schedules depend on region, mode and data freshness. The public repository contains documentation.",
    caseStudy: {
      problem:
        "A short route can still miss a boarding cutoff or leave part of a trip without a known fare.",
      process: [
        {
          title: "Plan around constraints",
          body: "The showcase describes first- and last-mile stages around dated service commitments, timed stops and boarding checks.",
        },
        {
          title: "Keep evidence visible",
          body: "Compare duration, walking and group cost while labeling modeled estimates and missing fare details.",
        },
        {
          title: "Verify by region",
          body: "The documented road probes use regional networks in Hyderabad and Coimbatore for walking, cycling, car and scooter.",
        },
      ],
      solution: [
        "Documented Next.js and Flutter clients backed by a NestJS journey API.",
        "Regional routing supported by Valhalla. Transit verification is documented separately with OpenTripPlanner.",
        "Compare transfers, walking, and group costs while checking boarding cutoffs and fare coverage.",
        "The showcase describes ticket-preserving disruption recovery and saved stages that can record traveler-confirmed timing. Optional device checks report straight-line proximity.",
      ],
      result:
        "The public showcase reports 10 passing local road probes across Hyderabad and Coimbatore. Broader route and timetable availability varies by mode and region.",
    },
  },
];
