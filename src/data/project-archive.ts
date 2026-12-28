import type { Category, ProjectStatus } from "./projects";
import { assertPublicRepository } from "./public-repositories";

export type ArchiveItem = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: Category;
  status: ProjectStatus;
  href: string;
  live?: string;
};

const collection: ArchiveItem[] = [
  {
    id: "queue",
    title: "Queue Abandonment Analytics",
    description:
      "Computer vision tracks queue visits, service and abandonment in prerecorded clips. The saved strict replay uses clip-specific tuning.",
    category: "Research",
    status: "Experiment",
    tech: ["Python", "OpenCV", "YOLO"],
    href: "https://github.com/KevinKattakayam/queue",
  },
  {
    id: "amex",
    title: "AI Governance Console",
    description:
      "React interface exploring policy, oversight and audit in agent-assisted payments.",
    category: "Full stack",
    status: "Prototype",
    tech: ["React", "Vite", "TypeScript"],
    href: "https://github.com/KevinKattakayam/amex",
  },
  {
    id: "templatedesign",
    title: "OneAtlas UI Templates",
    description: "Static workspace dashboard concepts with two HTML variants.",
    category: "Full stack",
    status: "Exercise",
    tech: ["HTML", "CSS"],
    href: "https://github.com/KevinKattakayam/templatedesign",
  },
  {
    id: "tempdemo",
    title: "AI Workflow UI Demo",
    description: "Workflow and support screens backed by an Express fixture API.",
    category: "Full stack",
    status: "Prototype",
    tech: ["Express", "HTML", "JavaScript"],
    href: "https://github.com/KevinKattakayam/tempdemo",
  },
  {
    id: "bill_excel",
    title: "Invoice OCR to Excel",
    description: "PaddleOCR table extraction and invoice export to Excel and JSON.",
    category: "AI systems",
    status: "Project",
    tech: ["Python", "PaddleOCR", "OpenPyXL"],
    href: "https://github.com/KevinKattakayam/bill_excel",
  },
  {
    id: "college_finder",
    title: "College Finder Prototype",
    description: "Separate Next.js and Prisma college search implementation.",
    category: "Full stack",
    status: "Variant",
    tech: ["Next.js", "TypeScript", "Prisma"],
    href: "https://github.com/KevinKattakayam/college_finder",
  },
  {
    id: "sentiment_analysis",
    title: "Social Media Sentiment Analysis",
    description:
      "Social-media sentiment classification with saved model and visualization artifacts.",
    category: "Research",
    status: "Experiment",
    tech: ["Python", "scikit-learn", "Streamlit"],
    href: "https://github.com/KevinKattakayam/sentiment_analysis",
  },
  {
    id: "financereport",
    title: "Financial Report QA",
    description:
      "Financial document question answering with vector retrieval, graph queries and reranking.",
    category: "AI systems",
    status: "Prototype",
    tech: ["Python", "RAG"],
    href: "https://github.com/KevinKattakayam/financereport",
  },
  {
    id: "energy",
    title: "Energy Prediction Dashboard",
    description: "Energy dashboard with trained-model artifacts and a Vertex AI integration path.",
    category: "Research",
    status: "Experiment",
    tech: ["Python", "Streamlit", "Vertex AI"],
    href: "https://github.com/KevinKattakayam/energy",
  },
  {
    id: "dv_adidas_graph",
    title: "Adidas Sales Dashboard",
    description: "Interactive Adidas sales analysis in Dash and Plotly.",
    category: "Research",
    status: "Exercise",
    tech: ["Python", "Dash", "Plotly", "pandas"],
    href: "https://github.com/KevinKattakayam/dv_adidas_graph",
  },
  {
    id: "copy-paste",
    title: "QuickClip",
    description: "Browser text and file sharing interface using WebRTC.",
    category: "Full stack",
    status: "Prototype",
    tech: ["WebRTC", "PeerJS", "JavaScript"],
    href: "https://github.com/KevinKattakayam/copy-paste",
    live: "https://quickclip1.netlify.app/",
  },
  {
    id: "pdf-ocr",
    title: "PDF OCR and Structure Extraction",
    description: "Input checks, OCR fallbacks, table normalization and batch structured output.",
    category: "AI systems",
    status: "Project",
    tech: ["Python", "Pydantic", "pytest", "OCR"],
    href: "https://github.com/KevinKattakayam/pdf-ocr",
  },
  {
    id: "fingerprint_enhancement",
    title: "Fingerprint Image Enhancement",
    description:
      "Spatial and Fourier-domain processing to enhance ridge detail in fingerprint images.",
    category: "Research",
    status: "Exercise",
    tech: ["Python", "OpenCV", "NumPy"],
    href: "https://github.com/KevinKattakayam/fingerprint_enhancement",
  },
  {
    id: "ghost_worker",
    title: "GhostWorker",
    description:
      "LangGraph workflow for reviewing evidence and drafting appeal text for human review.",
    category: "AI systems",
    status: "Prototype",
    tech: ["FastAPI", "LangGraph", "Next.js"],
    href: "https://github.com/KevinKattakayam/ghost_worker",
  },
  {
    id: "copy_extension",
    title: "Smart Copy History",
    description: "Manifest V3 browser extension with a local clipboard-history interface.",
    category: "Full stack",
    status: "Project",
    tech: ["JavaScript", "Chrome extension"],
    href: "https://github.com/KevinKattakayam/copy_extension",
  },
  {
    id: "research_mentor",
    title: "METIS Research Mentor",
    description:
      "Research paper helper with literature search, writing guidance, and project-reported single-turn evaluation. Kevin contributed to a small part of the project.",
    category: "AI systems",
    status: "Project",
    tech: ["Python", "FastAPI", "LLMs"],
    href: "https://github.com/KevinKattakayam/research_mentor",
  },
  {
    id: "co_research_scientist",
    title: "AI Research Co-Scientist",
    description: "Team project for literature ingestion and research-gap analysis.",
    category: "AI systems",
    status: "Prototype",
    tech: ["Python", "LangChain", "ChromaDB"],
    href: "https://github.com/KevinKattakayam/co_research_scientist",
  },
  {
    id: "patentdoc",
    title: "PatentDoc Prototype",
    description: "Separate Streamlit patent-generation workflow with document export.",
    category: "AI systems",
    status: "Variant",
    tech: ["Python", "Streamlit", "FAISS"],
    href: "https://github.com/KevinKattakayam/patentdoc",
  },
  {
    id: "OCTANET_JUNE-TASK2",
    title: "Octanet Task App",
    description: "Mobile-first task app created in an internship exercise.",
    category: "Full stack",
    status: "Exercise",
    tech: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/KevinKattakayam/OCTANET_JUNE-TASK2",
  },
  {
    id: "OCTANET_JUNE",
    title: "Octanet Bakery Page",
    description: "Static bakery page created in an internship exercise.",
    category: "Full stack",
    status: "Exercise",
    tech: ["HTML", "CSS"],
    href: "https://github.com/KevinKattakayam/OCTANET_JUNE",
  },
];

export const archive = collection.filter(({ status }) => status !== "Exercise" && status !== "Variant");
for (const project of archive) assertPublicRepository(project.href);
