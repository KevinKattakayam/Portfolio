export type Category = "AI systems" | "Backend & infra" | "Full stack" | "Research";

/** Which generated cover to draw. Swap for a real screenshot with `cover`. */
export type ArtVariant =
  "pipeline" | "agents" | "grid" | "scan" | "wave" | "layers" | "kernel" | "gauge" | "stages";

export const projectStatuses = [
  "Project",
  "Prototype",
  "Research",
  "Showcase",
  "Public demo",
  "Experiment",
  "Exercise",
  "Variant",
] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export type Project = {
  slug: string;
  title: string;
  /** One line shown on the card. */
  summary: string;
  category: Category;
  /** Optional. Leave out if unsure; the card simply omits it. */
  year?: string;
  role: string;
  status?: ProjectStatus;
  githubLabel?: string;
  coverAlt?: string;
  coverCaption?: string;
  coverFit?: "contain";
  demoLabel?: string;
  evidence?: { label: string; href: string }[];
  limitations?: string;
  tech: string[];
  github?: string;
  live?: string;
  paper?: string;
  art: ArtVariant;
  /** Optional screenshot in /public/images/projects. Shown instead of generated art. */
  cover?: string;
  /** Bento size on the home grid. */
  size: "large" | "wide" | "tall" | "small";
  metrics: { value: string; label: string }[];
  /**
   * Optional system diagram on the case-study page. Nodes are drawn left to
   * right (top to bottom on phones); edges[i] labels the arrow after nodes[i].
   */
  architecture?: {
    nodes: { title: string; detail: string }[];
    edges: string[];
  };
  caseStudy: {
    problem: string;
    process: { title: string; body: string }[];
    solution: string[];
    result: string;
  };
};

export const categories: Category[] = ["AI systems", "Backend & infra", "Full stack", "Research"];

import { additionalProjects } from "./additional-projects";
import { engineeringProjects } from "./engineering-projects";
import { assertPublicRepository } from "./public-repositories";

const allProjects: Project[] = [
  ...engineeringProjects,
  ...additionalProjects,
  {
    slug: "observability-pipeline",
    status: "Project",
    evidence: [
      {
        label: "Benchmark reports and raw output",
        href: "https://github.com/KevinKattakayam/datadog/blob/8954c720da7a/bench/results/README.md",
      },
    ],
    limitations:
      "Measured on one 8-core laptop with Docker Compose. Raw reads use FINAL to collapse replayed rows. Materialized rollups can overcount on replay. Tenant isolation at query time requires a separate policy or application boundary. The Helm and EKS configurations are deployment blueprints.",
    title: "Distributed observability pipeline",
    summary: "A Kafka-to-ClickHouse metrics pipeline in Go and Rust with recorded crash recovery.",
    category: "Backend & infra",
    year: "2026",
    role: "Personal project",
    tech: [
      "Go",
      "Rust",
      "Kafka",
      "ClickHouse",
      "Prometheus",
      "Grafana",
      "Kubernetes",
      "Helm",
      "Terraform",
      "gRPC",
    ],
    github: "https://github.com/KevinKattakayam/datadog",
    art: "pipeline",
    size: "large",
    metrics: [
      { value: "20,000 / 20,000", label: "unique rows recovered in one processor crash trial" },
      { value: "7.6 ms", label: "p99 batch-ingest latency, 6,000/s offered rate" },
      { value: "3.2–3.5k/s", label: "estimated sustainable rows per second on one laptop" },
    ],
    architecture: {
      nodes: [
        { title: "Clients", detail: "Go SDK, HTTP POST /ingest, gRPC :50051" },
        {
          title: "Ingestor (Go)",
          detail: "Gin, rate limiting, multi-tenancy, Avro validation, Redis cache",
        },
        { title: "Kafka (KRaft)", detail: "Six raw-topic partitions, local single broker and a dead-letter topic" },
        {
          title: "Processor (Rust)",
          detail: "EWMA + Z-score anomalies, circuit breaker, batch writer",
        },
        {
          title: "Storage",
          detail: "ClickHouse raw rows keyed by Kafka coordinates, with separate materialized rollups",
        },
        {
          title: "Observe",
          detail: "Grafana, AlertManager, Tempo and Jaeger via the OTel Collector",
        },
      ],
      edges: ["HTTP / gRPC", "Publish Avro", "Consume", "Write before committing offsets", "Query and chart"],
    },
    caseStudy: {
      problem:
        "Metrics pipelines usually fail quietly. When the database slows down, consumers either drop data or stall ingestion for everyone. I wanted to build the whole path of a Datadog-style system myself and make each failure mode an explicit design decision.",
      process: [
        {
          title: "Ingest",
          body: "A Go service on Gin validates incoming metrics and publishes them to 6-partition Kafka topics, with a dead-letter queue for anything malformed. gRPC/protobuf definitions describe the same contract.",
        },
        {
          title: "Detect",
          body: "A Rust consumer on tokio runs EWMA and rolling Z-score anomaly detection on each series as it streams through.",
        },
        {
          title: "Store",
          body: "ClickHouse retains raw rows for 90 days and keeps hourly and daily rollups for 400 days.",
        },
        {
          title: "Operate",
          body: "Per-tenant token-bucket rate limiting, W3C Trace Context propagated to Tempo and Jaeger, and multi-window SLO burn-rate alerts modeled on the Google SRE workbook.",
        },
      ],
      solution: [
        "Kafka offsets are committed only after a successful ClickHouse write, giving at-least-once processing with a replay deduplication strategy.",
        "A circuit breaker opens after 5 consecutive failures and backs off exponentially to 60 seconds, so database failure backs off the consumer while Kafka retains uncommitted work.",
        "Helm packages the ingestor and processor and expects Kafka, ClickHouse and Prometheus to be supplied separately. The repository includes an EKS blueprint.",
      ],
      result:
        "The processor crash trial recovered all 20,000 unique rows. A separate 60-second load test at 6,000 metrics/s measured 7.6 ms median p99 HTTP ingest over three runs. Every acknowledged row eventually reached ClickHouse, with a 42–54 second drain.",
    },
  },
  {
    slug: "pharmatrace",
    status: "Prototype",
    evidence: [
      {
        label: "Earlier audit and verification report",
        href: "https://github.com/KevinKattakayam/pharma_trace/blob/b554d7625a88/docs/FINAL_REPORT.md",
      },
      {
        label: "V2.1 browser scope and evidence",
        href: "https://github.com/KevinKattakayam/pharma_trace/blob/522d482d0a/docs/v2/BROWSER_ACCEPTANCE.md",
      },
    ],
    limitations:
      "A registry match provides reference information. Authenticity and clinical safety require independent checks. Offline OCR can read a label, while registry lookups need a connection.",
    title: "PharmaTrace",
    summary:
      "A medicine-information prototype with six LangGraph stages, offline label OCR and a tamper-evident audit trail.",
    category: "AI systems",
    year: "2026",
    role: "Personal project",
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Pydantic",
      "Llama 3.3",
      "Whisper",
      "React",
      "PWA",
      "Supabase",
      "PostGIS",
      "Tesseract",
    ],
    github: "https://github.com/KevinKattakayam/pharma_trace",
    art: "agents",
    size: "tall",
    metrics: [
      { value: "6", label: "LangGraph stages" },
      { value: "40", label: "audit records verified across eight PostgreSQL connections" },
    ],
    architecture: {
      nodes: [
        {
          title: "React 19 PWA",
          detail: "Tesseract OCR, voice capture, IndexedDB outbox",
        },
        { title: "FastAPI", detail: "Strict Pydantic schemas and the jargon firewall" },
        {
          title: "LangGraph",
          detail: "Barcode, FDA lookup, recall, interaction, safety and report agents",
        },
        { title: "Registries", detail: "OpenFDA, RxNav / RxNorm, CDSCO, FAERS signals" },
        {
          title: "Report + audit",
          detail: "Severity-sorted warnings, SHA-256 hash-chained log in Supabase",
        },
      ],
      edges: ["scan or speak", "6-agent graph", "asyncio.gather", "validated output"],
    },
    caseStudy: {
      problem:
        "Medicine labels and data sources use different names and identifiers. The prototype gathers available records, shows where warnings came from and keeps a trace of the lookup.",
      process: [
        {
          title: "Split the job into agents",
          body: "A LangGraph pipeline with six agents (barcode, FDA lookup, recall, interaction, safety, report) over OpenFDA, RxNav and India's CDSCO registry. Independent lookups run in parallel with asyncio.gather to cut end-to-end latency.",
        },
        {
          title: "Replace counts with signal",
          body: "Naive adverse-event report counts were replaced with NLM RxNorm clinical mapping, FAERS signal strength and severity-sorted warnings.",
        },
        {
          title: "Constrain the model",
          body: "Pydantic validates response structure and a field filter checks patient-facing wording. Model output remains advisory.",
        },
        {
          title: "Work offline",
          body: "A React 19 PWA with in-browser Tesseract OCR for expiry dates, IndexedDB caching and a Background Sync outbox for poor connectivity.",
        },
      ],
      solution: [
        "Whisper-based voice input and multilingual interface features.",
        "Every verification is written to a SHA-256 hash-chained audit log, so tampering with history is detectable.",
        "Deployment configs for Railway (API) and Vercel (PWA).",
      ],
      result:
        "An earlier repository audit reports 188 backend tests and 19 frontend tests at its recorded checkpoint. A separate PostgreSQL concurrency test produced one valid 40-record audit chain across eight connections. V2.1 contains a newer evidence review interface and separately documented browser validation.",
    },
  },
  {
    slug: "collegefind",
    title: "CollegeFind",
    summary:
      "An Indian college discovery tool that distinguishes sample figures from sourced admission records.",
    category: "Full stack",
    status: "Public demo",
    year: "2026",
    role: "Personal project",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "NextAuth",
      "Prisma",
      "PostgreSQL",
      "Playwright",
      "Zod",
    ],
    github: "https://github.com/KevinKattakayam/collegefind",
    live: "https://college-discovery-zeta.vercel.app",
    art: "grid",
    size: "small",
    metrics: [
      { value: "2–3", label: "colleges per comparison" },
      { value: "JoSAA", label: "cutoff import with dry run and source metadata" },
    ],
    architecture: {
      nodes: [
        { title: "Browser", detail: "Search, compare, save and inspect sources" },
        { title: "Next.js on Vercel", detail: "App Router and API routes in one deployment" },
        {
          title: "PostgreSQL",
          detail: "Prisma models for institutions, source records and cutoffs",
        },
      ],
      edges: ["Read and compare", "Validated queries"],
    },
    evidence: [
      {
        label: "Source and review policy",
        href: "https://github.com/KevinKattakayam/collegefind/blob/2d3c6d5d6296/docs/DATA_SOURCES.md",
      },
    ],
    limitations:
      "The catalogue labels sample fees and placement figures as demo data. Historical cutoffs apply to their recorded year, round and seat criteria.",
    caseStudy: {
      problem:
        "A college comparison is hard to trust when the source of a fee, placement or cutoff figure is unclear.",
      process: [
        {
          title: "Model the evidence",
          body: "Keep source records and cutoffs separate from the college summary. An unknown value stays empty.",
        },
        {
          title: "Validate imports",
          body: "The JoSAA importer previews parsing and match failures in dry-run mode before writing. Reviewed records carry the year, round, quota, category, PwD flag and gender pool.",
        },
        {
          title: "Test the decisions",
          body: "Vitest and Playwright cover data rules and user flows. PostgreSQL integration tests exercise the application against its real data model.",
        },
      ],
      solution: [
        "Next.js pages and APIs on Vercel, with Prisma over PostgreSQL.",
        "Side-by-side comparison, source links, and authenticated saves.",
      ],
      result:
        "Search and comparisons are available in the public demo. The source-tracked ingestion path supports reviewed historical admission data.",
    },
  },
  {
    slug: "patentdoc-copilot",
    status: "Prototype",
    limitations:
      "Drafts, diagrams and prior-art suggestions require specialist review before any filing.",
    title: "PatentDoc Co-Pilot",
    summary:
      "A CrewAI and Streamlit prototype for patent drafting, review, diagrams and document export.",
    category: "AI systems",
    year: "2025",
    role: "Generative AI intern, KIDS (Karunya)",
    tech: ["Python", "CrewAI", "LLMs", "OpenRouter", "Streamlit", "Docker"],
    github: "https://github.com/KevinKattakayam/Patent_Doc_Copilot",
    art: "agents",
    size: "small",
    metrics: [
      { value: "5", label: "agents" },
      { value: "9", label: "IPO sections generated" },
      { value: "3", label: "filing forms exported" },
    ],
    caseStudy: {
      problem:
        "Drafting a patent for the Indian Patent Office takes nine strictly formatted sections, diagrams and several forms. Most of that is structure, which makes it a good fit for agents that check each other.",
      process: [
        {
          title: "Draft",
          body: "Agents write claims and drawing descriptions, and generate block, flow and sequence diagrams automatically.",
        },
        {
          title: "Verify",
          body: "Separate agents run prior-art search, format validation against IPO rules and a final quality review.",
        },
        {
          title: "Package",
          body: "Everything is exported as a filing package (Forms 1, 3 and 5) in PDF and DOCX.",
        },
      ],
      solution: ["A containerised Streamlit app wrapping a 5-agent CrewAI pipeline."],
      result:
        "The app generates nine draft sections, diagrams and exportable documents from one invention description.",
    },
  },
  {
    slug: "schamroth-detection",
    status: "Research",
    evidence: [
      {
        label: "Saved prototype evaluation",
        href: "https://github.com/KevinKattakayam/schamroth/blob/c66b4f7cf7f0/evaluation_report.txt",
      },
    ],
    limitations:
      "One saved repository run correctly classified 31 of 65 images and missed 34 of 35 positive examples. This is a research prototype. The saved repository run and the paper have separate reporting scopes.",
    title: "Schamroth window detection",
    summary:
      "A MediaPipe and OpenCV research prototype for detecting the finger gap in a Schamroth window image.",
    category: "Research",
    year: "2026",
    role: "Research project, published in IEEE",
    tech: ["Python", "MediaPipe", "OpenCV", "Streamlit"],
    github: "https://github.com/KevinKattakayam/schamroth",
    paper: "https://ieeexplore.ieee.org/document/11469562",
    art: "scan",
    size: "wide",
    metrics: [
      { value: "IEEE", label: "published 2026" },
      { value: "31 / 65", label: "correct classifications in the saved prototype run" },
      { value: "65", label: "image test set" },
    ],
    caseStudy: {
      problem:
        "Clubbed fingers can be an early sign of lung cancer and heart disease. Doctors check with the Schamroth window test: two fingers back to back, looking for a diamond-shaped gap of light. Image analysis can make that screening easier to access.",
      process: [
        {
          title: "Find the fingers",
          body: "MediaPipe hand landmarks locate the opposing index fingertips, with a centre-based fallback for close-up frames and image-quality gates before analysis.",
        },
        {
          title: "Measure the gap",
          body: "A gap-presence score built from bright/dark pixel ratios, contrast and left-right symmetry, after CLAHE enhancement.",
        },
        {
          title: "Evaluate honestly",
          body: "An evaluation harness reporting accuracy, sensitivity, specificity, F1 and a confusion matrix over 65 images of healthy, simulated and clinical cases.",
        },
      ],
      solution: [
        "A Streamlit app presents the image heuristic together with image-quality feedback.",
      ],
      result:
        "Published as 'Early Lung Cancer and Heart Disease Prediction from Clubbed Fingers Using Machine Vision' (IEEE, 2026).",
    },
  },
  {
    slug: "devsync",
    title: "DevSync",
    summary:
      "A developer workspace with collaborative editing, durable edit history and workspace permissions.",
    category: "Full stack",
    status: "Project",
    year: "2026",
    role: "Personal project",
    tech: [
      "TypeScript",
      "Node.js",
      "Express",
      "Next.js",
      "React",
      "PostgreSQL",
      "Prisma",
      "Socket.io",
      "Yjs",
      "Zod",
      "Jest",
    ],
    github: "https://github.com/KevinKattakayam/devsync",
    live: "https://devsync-ruby.vercel.app",
    demoLabel: "Public landing page",
    cover: "/images/projects/devsync.webp",
    coverAlt: "DevSync homepage from the project's browser fixture",
    coverCaption: "DevSync browser capture from the project repository.",
    art: "grid",
    size: "small",
    metrics: [
      { value: "372", label: "backend tests in recorded local verification" },
      { value: "145", label: "frontend component tests in the same checkpoint" },
    ],
    architecture: {
      nodes: [
        { title: "Next.js editor", detail: "Yjs replica and local IndexedDB persistence" },
        {
          title: "Express and realtime services",
          detail: "Workspace checks on API and editor connections",
        },
        { title: "PostgreSQL", detail: "Workspace policies and durable server-side journal" },
      ],
      edges: ["Edit and reconcile", "Persist and enforce access"],
    },
    evidence: [
      {
        label: "Recorded verification",
        href: "https://github.com/KevinKattakayam/devsync/blob/bea834835e02/docs/FINAL_REPORT.md",
      },
    ],
    limitations:
      "Recovery walkthroughs used fixture identities and controlled faults. Real sign-in and production-scale durability have a separate validation scope.",
    caseStudy: {
      problem:
        "Collaborative edits can arrive together, continue offline or encounter a change in membership. The editor needs to communicate which changes were saved and which still need reconciliation.",
      process: [
        {
          title: "Merge edits",
          body: "Yjs handles concurrent document updates. The browser persists snapshots with a dirty flag so a reload can distinguish pending local edits from acknowledged state.",
        },
        {
          title: "Enforce permissions",
          body: "Workspace membership determines access across REST and realtime transports. Recovery checks re-evaluate permissions when a client reconnects.",
        },
        {
          title: "Exercise failure scenarios",
          body: "The local browser fixtures cover concurrency, offline reload, quota failure, access revocation and recovery after controlled interruption.",
        },
      ],
      solution: [
        "A Next.js and TypeScript client over an Express API, with Kanban and shared documents.",
        "PostgreSQL persistence and reusable workspace permission rules.",
      ],
      result:
        "The repository records 372 backend and 145 frontend component tests at the documented offline-drafts checkpoint, including PostgreSQL integration coverage.",
    },
  },
  {
    slug: "vjepa-video",
    status: "Research",
    limitations:
      "The public repository contains evaluation preparation and probing tools. Classification results were unavailable for this portfolio review.",
    title: "V-JEPA video representations",
    summary:
      "Adapting Meta's self-supervised V-JEPA features to video classification on a small GPU.",
    category: "Research",
    year: "2025",
    role: "Personal research project",
    tech: ["PyTorch", "V-JEPA", "CUDA", "Python"],
    github: "https://github.com/KevinKattakayam/finetunevjpea",
    art: "wave",
    size: "small",
    metrics: [
      { value: "UCF101", label: "benchmark" },
      { value: "Probes", label: "attentive probing" },
      { value: "Low VRAM", label: "constrained GPU memory" },
    ],
    caseStudy: {
      problem:
        "Self-supervised video models learn strong features without labels, but adapting them to a new task usually assumes plenty of GPU memory.",
      process: [
        {
          title: "Probe, don't fine-tune",
          body: "Attentive probes on top of frozen pretrained V-JEPA representations for UCF101 classification.",
        },
        {
          title: "Experiment under limits",
          body: "Prepared temporal sampling and probe configuration for experiments with limited GPU memory.",
        },
      ],
      solution: [
        "A PyTorch setup for training attentive probes on V-JEPA features within a constrained GPU memory budget.",
      ],
      result:
        "Published scripts and configurations for setting up UCF101 evaluation with attentive probes.",
    },
  },
  {
    slug: "nexusbank",
    status: "Prototype",
    title: "NexusBank",
    summary:
      "An Express and MongoDB banking simulation with session-backed accounts and transfer checks.",
    category: "Backend & infra",
    year: "2025",
    role: "Personal project",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "bcrypt"],
    github: "https://github.com/KevinKattakayam/online_bank_simulation",
    art: "wave",
    size: "small",
    metrics: [
      { value: "0–100", label: "weighted fraud risk score" },
      { value: "4", label: "fraud rules" },
      { value: "bcrypt", label: "hashed PIN auth" },
    ],
    caseStudy: {
      problem:
        "A banking simulation is a good excuse to get the boring, important parts right: authentication, balance checks and spotting suspicious activity.",
      process: [
        {
          title: "Secure the basics",
          body: "bcrypt-hashed PIN authentication with MongoDB-backed sessions, balance-validated transfers and beneficiaries.",
        },
        {
          title: "Score risk",
          body: "Rule-based fraud detection on amount, velocity, odd hours and daily limits, combined into a weighted 0–100 risk score.",
        },
        {
          title: "Query efficiently",
          body: "Compound-indexed, paginated transaction history and aggregation-pipeline spending analytics.",
        },
      ],
      solution: ["An Express 5 API with a dark-mode dashboard showing live balance updates."],
      result: "A banking simulation for exploring account, transfer and transaction-history logic.",
    },
  },

  {
    slug: "razor-agent-payment-risk",
    status: "Prototype",
    evidence: [
      {
        label: "Synthetic evaluation methodology",
        href: "https://github.com/KevinKattakayam/razor/blob/c6f685992b46/README.md",
      },
    ],
    limitations:
      "Evaluation used simulated transactions. Production acceptance and live payment traffic remain separate.",
    title: "Razor: risk layer for AI-agent payments",
    summary:
      "A transaction-screening prototype for delegated AI payments, evaluated with synthetic scenarios.",
    category: "AI systems",
    role: "Personal project",
    tech: [
      "Python",
      "FastAPI",
      "Razorpay",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "Pydantic",
      "pytest",
    ],
    github: "https://github.com/KevinKattakayam/razor",
    art: "layers",
    size: "wide",
    metrics: [
      { value: "4", label: "layers: mandate, behaviour, intent, evidence" },
      { value: "0.87", label: "ROC-AUC, held-out synthetic data" },
      { value: "6", label: "attack classes simulated" },
    ],
    architecture: {
      nodes: [
        { title: "Agent session", detail: "Cart, delegated mandate and prior history" },
        {
          title: "L1 Mandate",
          detail: "Amount, category, time, lifecycle and identity checks with a JSON reason trail",
        },
        {
          title: "L2 Behaviour",
          detail: "Sequence, timing, token reuse and velocity, scored with a risk model",
        },
        {
          title: "L3 Intent",
          detail: "Purpose against cart, injection patterns, beneficiary novelty",
        },
        {
          title: "L4 Evidence",
          detail: "Liability call, evidence packet, grounded narrative, step-up or mandate pause",
        },
      ],
      edges: ["verify", "score", "check purpose", "escalate"],
    },
    caseStudy: {
      problem:
        "Agentic checkout protocols deliberately leave merchant fraud modelling out of scope. Legacy signals such as device, IP and clickstream describe the agent, not the person behind it, so honest automation can look like a bot while a hijacked agent can still make a purchase that sits inside its mandate. The new failure is indirect prompt injection: an agent reads attacker-controlled content and then buys something unrelated to its task.",
      process: [
        {
          title: "Was it authorised?",
          body: "L1 verifies the delegated mandate (amount, category, time window, lifecycle, identity) and returns pass or fail with a JSON reason trail. Razorpay has no first-class AI-agent object, so delegation is modelled as a mandate: a scoped, revocable, user-approved grant.",
        },
        {
          title: "Did the session behave normally?",
          body: "L2 scores sequence, timing, token reuse and velocity, and returns a risk score with the features that drove it.",
        },
        {
          title: "Did the outcome match the purpose?",
          body: "L3 looks for divergence between the stated purpose and the cart, injection structures, and beneficiary novelty combined with high value and timing escalation.",
        },
        {
          title: "What is the evidence?",
          body: "L4 makes a deterministic liability call and builds an evidence packet with a grounded narrative, then triggers a step-up, a mandate pause or the Razorpay dispute flow.",
        },
      ],
      solution: [
        "The headline demo (A6) is a valid, in-limit mandate on a normal-looking session whose cart (a crypto voucher, a luxury watch, a gaming console) no longer matches a grocery purpose. L1 and L2 pass, L3 flags it, and L4 escalates to the provider.",
        "A simulator with six attack classes, from A1 consent replay to A6 injected intent, and a browser console that shows each case layer by layer.",
      ],
      result:
        "On a frozen, mandate-disjoint held-out split, Layer 2 reaches ROC-AUC 0.867 and PR-AUC 0.611, and catches 100% of spoofed-identity, over-ceiling and slow-drain attacks. It deliberately scores injected intent (A6) at 0%, because those sessions look normal; Layer 3 handles that class at 100% precision and 65% recall. All figures are from a synthetic test set with disjoint mandates.",
    },
  },
  {
    slug: "flashgraph",
    status: "Prototype",
    evidence: [
      {
        label: "CPU reference and CUDA validation suite",
        href: "https://github.com/KevinKattakayam/flashgraph/tree/a03b837a7003/tests",
      },
    ],
    limitations:
      "The repository provides comparison and profiling tools. A reproducible GPU speedup against a named baseline remains unreported in the portfolio.",
    title: "FlashGraph",
    summary:
      "A C++/CUDA inference engine that fuses a transformer block's RMSNorm, MatMul and GELU into one INT8 GPU kernel.",
    category: "AI systems",
    role: "Personal project",
    tech: ["C++", "CUDA", "PyTorch", "Python", "CMake", "Nsight Compute", "pytest"],
    github: "https://github.com/KevinKattakayam/flashgraph",
    art: "kernel",
    size: "small",
    metrics: [
      { value: "1", label: "GPU launch for three ops" },
      { value: "INT8", label: "weights, FP16 compute" },
      { value: "0", label: "mallocs after init" },
    ],
    architecture: {
      nodes: [
        {
          title: "Python API",
          detail: "fused_inference(), quantize_weights(), cpu_inference() and benchmark()",
        },
        {
          title: "C++ binding",
          detail:
            "Validates inputs and hands PyTorch tensors to the kernel as raw pointers, zero-copy",
        },
        {
          title: "CUDA fused kernel",
          detail:
            "RMSNorm, then MatMul (INT8 to FP16), then GELU in one launch with shared-memory tiling",
        },
        {
          title: "Memory arena",
          detail: "64-byte aligned bump allocator: no malloc after initialisation",
        },
      ],
      edges: ["zero-copy", "launch", "allocate"],
    },
    caseStudy: {
      problem:
        "Run naively, a transformer block launches a separate GPU kernel for each operation and sends every intermediate result back through global memory. FlashGraph is an exercise in how far fusion, quantisation and careful memory management can go on a deliberately small block.",
      process: [
        {
          title: "Fuse",
          body: "RMSNorm, MatMul and GELU run in a single GPU launch with intermediates kept in on-chip memory, using shared-memory tiling (64x64x32) and FP32 accumulators.",
        },
        {
          title: "Quantise",
          body: "Symmetric per-tensor INT8 weights are stored in global memory and dequantised to FP16 on the fly. FP16 maths uses vectorised half2 operations, accumulating in FP32 so values do not overflow.",
        },
        {
          title: "Manage memory",
          body: "A 64-byte aligned bump-pointer arena (posix_memalign) means zero malloc after initialisation, which also gives a standalone C++ deployment path. Pinned host memory and non-blocking CUDA streams let transfers overlap compute.",
        },
        {
          title: "Validate and profile",
          body: "A CPU baseline checks the GPU output. Nsight Compute roofline and bandwidth commands are included for profiling the fused kernel.",
        },
      ],
      solution: [
        "A PyTorch extension (flashgraph) with a small Python API, plus a CPU-only build with Make or CMake so the C++ side can be built and tested without a GPU.",
        "A Colab notebook for building and running on a cloud GPU.",
      ],
      result:
        "A working C++/CUDA extension callable from PyTorch, with a CPU reference for correctness, four C++ arena unit tests and a Python validation suite.",
    },
  },
  {
    slug: "fact-verifier",
    status: "Prototype",
    limitations:
      "Evidence quality depends on the available source adapters. The score is a heuristic and general factual accuracy has yet to be measured.",
    title: "Fact-Verifier",
    summary:
      "A multi-agent pipeline that breaks a claim apart, checks it against five outside sources and returns a heuristic score with citations.",
    category: "AI systems",
    role: "Personal project",
    tech: [
      "Python",
      "FastAPI",
      "Multi-agent",
      "Wikipedia API",
      "WolframAlpha",
      "NewsAPI",
      "Google Knowledge Graph",
      "pytest",
    ],
    github: "https://github.com/KevinKattakayam/fact_verifier",
    art: "agents",
    size: "small",
    metrics: [
      { value: "5", label: "evidence sources" },
      { value: "0–100", label: "truth score" },
      { value: "CPU", label: "no GPU needed" },
    ],
    architecture: {
      nodes: [
        { title: "Claim", detail: "A sentence from the web UI or POST /api/verify" },
        { title: "Decompose", detail: "Splits the claim into parts that can be checked" },
        {
          title: "Retrieve",
          detail: "Wikipedia, WolframAlpha, NewsAPI, Google Knowledge Graph and the Fact Check API",
        },
        {
          title: "Analyse and compare",
          detail: "Weighs how well the evidence supports or contradicts each part",
        },
        {
          title: "Score and report",
          detail: "Verdict, truth score, confidence, reasoning steps and cited sources",
        },
      ],
      edges: ["", "query", "evidence", "score"],
    },
    caseStudy: {
      problem:
        "A claim is easy to state and hard to check. The aim was a system that shows its work: where each piece of evidence came from, how it was weighed and how confident the verdict is.",
      process: [
        {
          title: "Decompose",
          body: "A claim is split into parts that can each be checked against evidence.",
        },
        {
          title: "Retrieve",
          body: "Agents query Wikipedia, WolframAlpha, NewsAPI, Google Knowledge Graph and the Fact Check API. Keys are optional, so it still runs with fewer sources.",
        },
        {
          title: "Analyse and compare",
          body: "Evidence from different sources is compared for agreement and contradiction.",
        },
        {
          title: "Score",
          body: "The result is a 0 to 100 truth score, a verdict and a confidence value.",
        },
      ],
      solution: [
        "Transparent reports: full citations, reasoning steps and an evidence breakdown for every verdict.",
        "A FastAPI service with a dark, responsive web interface, running on CPU with an optional lightweight LLM.",
      ],
      result:
        "A service that returns a verdict, a truth score, a confidence value, evidence, reasoning steps and sources for a submitted claim when evidence is available.",
    },
  },
  {
    slug: "battery-guard",
    status: "Prototype",
    title: "Battery Guard",
    summary:
      "A Python battery monitor with threshold alerts, a dashboard and charge-limit controls for supported Linux hardware.",
    category: "Backend & infra",
    role: "Personal project",
    tech: ["Python", "psutil", "CustomTkinter", "pystray", "Webhooks", "Telegram", "ntfy"],
    github: "https://github.com/KevinKattakayam/battery_guard",
    art: "gauge",
    size: "small",
    metrics: [
      { value: "2", label: "operating systems" },
      { value: "7", label: "alert channels" },
      { value: "JSONL", label: "audit log, CSV export" },
    ],
    architecture: {
      nodes: [
        {
          title: "Sensors",
          detail: "psutil and /sys: health, cycles, voltage, capacity and ACPI thermals",
        },
        {
          title: "Controller",
          detail: "Dashboard, time-to-target predictor, charge limit and power-profile switching",
        },
        { title: "Alert dispatcher", detail: "Edge-triggered, with cooldowns and quiet hours" },
        {
          title: "Channels",
          detail: "Desktop, Slack, Teams, Discord, WhatsApp, Telegram and ntfy",
        },
      ],
      edges: ["poll", "events", "send"],
    },
    caseStudy: {
      problem:
        "Laptop batteries and UPS units wear out early from chronic overcharging and heat. Battery Guard enforces user-defined charge limits, automates power states and alerts you before it becomes a problem.",
      process: [
        {
          title: "Monitor",
          body: "Real-time health percentage, cycle count, voltage, design versus actual capacity in Wh, and ACPI motherboard and CPU thermal sensors.",
        },
        {
          title: "Limit",
          body: "On supported Linux kernels it writes the charge_control_end_threshold file to physically stop charging at the chosen limit.",
        },
        {
          title: "Predict",
          body: "A time-series estimator uses historical charge and discharge curves to show a time to target.",
        },
        {
          title: "Alert",
          body: "A notification pipeline sends desktop popups, webhooks (Slack, Teams, Discord), WhatsApp, Telegram and ntfy messages, with cooldown timers and quiet hours.",
        },
      ],
      solution: [
        "Automatic Linux power-profile switching (power-saver at low charge, balanced when charging) and sleep safeguards.",
        "A system-tray app plus a headless --daemon mode for servers and UPS monitoring, on Ubuntu and Windows.",
        "A JSON-lines audit log and one-click CSV reports for asset tracking.",
      ],
      result:
        "A background service with a dashboard, tray icon and logs. Charge-limit enforcement depends on hardware support.",
    },
  },
];

export const featuredSlugs = [
  "observability-pipeline",
  "logicguard",
  "devsync",
  "research-paper-navigator",
  "twiggy-genie",
  "yatraseal",
] as const;

export const projects = [...allProjects].sort((a, b) => {
  const rank = (slug: string) => {
    const i = featuredSlugs.findIndex((featured) => featured === slug);
    return i < 0 ? featuredSlugs.length : i;
  };
  return rank(a.slug) - rank(b.slug);
});

const slugs = new Set<string>();
for (const project of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
    throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
  }
  slugs.add(project.slug);
  if (project.github) assertPublicRepository(project.github);
  for (const evidence of project.evidence ?? []) {
    if (evidence.href.startsWith("https://github.com/KevinKattakayam/")) {
      assertPublicRepository(evidence.href);
    }
  }
  if (project.architecture && project.architecture.nodes.length !== project.architecture.edges.length + 1) {
    throw new Error(`Invalid architecture flow: ${project.slug}`);
  }
}

export const featuredProjects = featuredSlugs.map((slug) => {
  const project = getProject(slug);
  if (!project?.evidence?.length || !project.limitations || !project.status) {
    throw new Error(`Featured projects need evidence, status and limitations: ${slug}`);
  }
  return project;
});

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
