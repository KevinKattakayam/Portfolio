export const publication = {
  title: "Early Lung Cancer and Heart Disease Prediction from Clubbed Fingers Using Machine Vision",
  venue:
    "2026 Second International Conference on Multi-Agent Systems for Collaborative Intelligence (ICMSCI)",
  year: "2026",
  date: "2026-03-02",
  pages: "808–814",
  authors: ["Kevin Kattakayam", "Pramod Mathew Jacob"],
  doi: "10.1109/ICMSCI67830.2026.11469562",
  href: "https://ieeexplore.ieee.org/document/11469562",
  contribution:
    "First author and conference presenter. Built the related machine-vision prototype and its image evaluation workflow.",
  summary:
    "The research explores whether image processing can identify the Schamroth window between paired fingertips. The related prototype uses hand landmarks, contrast enhancement and gap scoring.",
  finding:
    "One saved prototype run correctly classified 31 of 65 images and missed 34 of 35 positive examples. The saved run has its own scope. Clinical validation remains open.",
};

export const research: { title: string; status: string; detail: string; href: string }[] = [];

export const credentialCategories = [
  "Certifications",
  "Training and courses",
  "Programs",
  "Leadership",
] as const;
type CredentialCategory = (typeof credentialCategories)[number];
export type Credential = {
  title: string;
  issuer: string;
  category: CredentialCategory;
  detail?: string;
  verification?: string;
  preview?: { src: string; alt: string };
};

export const credentials: Credential[] = [
  {
    title: "Microsoft Certified: Azure AI Engineer Associate (AI-102)",
    issuer: "Microsoft",
    category: "Certifications",
  },
  {
    title: "Microsoft Certified: SQL AI Developer Associate (DP-800)",
    issuer: "Microsoft",
    category: "Certifications",
  },
  {
    title: "Microsoft Certified: AI Agent Builder Associate (AB-620)",
    issuer: "Microsoft",
    category: "Certifications",
  },
  { title: "SnowPro Associate: Platform", issuer: "Snowflake", category: "Certifications" },
  {
    title: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    category: "Certifications",
  },
  { title: "MongoDB Associate Developer", issuer: "MongoDB", category: "Certifications" },
  { title: "Redis Associate Developer", issuer: "Redis", category: "Certifications" },
  {
    title: "Oracle Agentic AI Foundations Associate",
    issuer: "Oracle",
    category: "Certifications",
  },
  {
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    category: "Certifications",
  },
  { title: "DAG Authoring for Apache Airflow 3", issuer: "Astronomer", category: "Certifications" },
  { title: "Data 360", issuer: "Copado", category: "Certifications" },
  { title: "Agentia Advanced", issuer: "Copado", category: "Certifications" },
  {
    title: "Certified LLM Security Professional (CLLMSP)",
    issuer: "CLLMSP credential program",
    category: "Certifications",
  },
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    category: "Training and courses",
  },
  {
    title: "Python Web Developer",
    issuer: "ICT Academy with Infosys",
    category: "Training and courses",
  },
  { title: "Google AI Essentials", issuer: "Google", category: "Training and courses" },
  { title: "Python for Data Science", issuer: "IBM", category: "Training and courses" },
  { title: "Deep Learning Fundamentals", issuer: "Lightning AI", category: "Training and courses" },
  { title: "Data Science for Engineers", issuer: "NPTEL", category: "Training and courses" },
  {
    title: "Cloud Computing Foundations",
    issuer: "Google Cloud",
    category: "Training and courses",
  },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", category: "Training and courses" },
  { title: "Copado AI Certified", issuer: "Copado", category: "Training and courses" },
  {
    title: "Microsoft Applied Skills credentials",
    issuer: "Microsoft",
    category: "Training and courses",
  },
  { title: "Google Cloud Skill Badges", issuer: "Google Cloud", category: "Training and courses" },
  {
    title: "Amazon ML Summer School",
    issuer: "Amazon",
    category: "Programs",
    detail: "Completed in 2026 · Amazon Machine Learning program",
  },
  { title: "McKinsey Forward", issuer: "McKinsey & Company", category: "Programs" },
  {
    title: "Institution’s Innovation Council member",
    issuer: "Karunya Institute of Technology and Sciences",
    category: "Leadership",
    detail: "January 2026–present",
  },
];

export const certifications = credentials.filter((item) => item.category === "Certifications");
export const achievements = credentials.filter((item) => item.category === "Programs");
export const recruiterCredentials = credentials.filter((item) =>
  /AI-102|DP-800|SnowPro|MongoDB Associate|Redis Associate|Amazon ML Summer School|Python Web Developer/.test(
    item.title,
  ),
);
