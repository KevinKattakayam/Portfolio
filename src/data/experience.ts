export type TimelineEntry = {
  kind: "work" | "education";
  title: string;
  org: string;
  start: string; // display text
  end: string;
  current?: boolean;
  duration?: string;
  points: string[];
  tech?: string[];
};

/** Newest first. The timeline draws in this order. */
export const timeline: TimelineEntry[] = [
  {
    kind: "work",
    title: "Full Stack AI Developer Intern",
    duration: "2 months",
    org: "TheAiSignal",
    start: "May 2026",
    end: "Jul 2026",
    points: [
      "Contributed React screens and Python/FastAPI services to AI-enabled products, integrating them through REST APIs.",
      "Supported GitHub and Cloudflare release workflows.",
    ],
    tech: ["React", "Python", "FastAPI", "REST APIs", "Cloudflare"],
  },
  {
    kind: "work",
    title: "Generative AI Trainee",
    org: "Karunya Computer Technology Centre",
    start: "Dec 2024",
    end: "Present",
    current: true,
    points: [
      "Building LLM applications with a team across several generative AI projects using LangChain, ChromaDB and FAISS.",
      "Applying retrieval-augmented generation, prompt engineering and OCR extraction to document-processing workflows.",
    ],
    tech: ["LangChain", "ChromaDB", "FAISS", "OCR"],
  },
  {
    kind: "work",
    title: "Generative AI Intern",
    org: "YoungMinds Technology Solutions",
    start: "May 2025",
    end: "Jul 2025",
    points: [
      "Developed generative AI applications and automation tools in Python against LLM and REST APIs.",
    ],
    tech: ["Python", "LLM APIs"],
  },
  {
    kind: "work",
    title: "Generative AI Intern",
    org: "Karunya Innovation and Design Studio (KIDS)",
    start: "May 2025",
    end: "Jun 2025",
    points: [
      "Built PatentDoc Co-Pilot with five CrewAI agents for drafting and review, with PDF and DOCX export.",
    ],
    tech: ["CrewAI", "Streamlit"],
  },
  {
    kind: "work",
    title: "Web Development Intern",
    org: "Octanet Services",
    start: "May 2024",
    end: "Jun 2024",
    points: ["Built responsive web applications in HTML, CSS and JavaScript, mobile first."],
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    kind: "education",
    title: "B.Tech, Computer Science and Engineering (AI & ML)",
    org: "Karunya Institute of Technology and Sciences, Coimbatore",
    start: "2023",
    end: "2027",
    current: true,
    points: ["CGPA 8.39 / 10. Graduating 2027."],
  },
  {
    kind: "education",
    title: "Secondary and Higher Secondary (CBSE)",
    org: "Viswajyothi CMI Public School, Angamaly",
    start: "2021",
    end: "2023",
    points: ["Class 10: 92.2%. Class 12: 86%."],
  },
];
