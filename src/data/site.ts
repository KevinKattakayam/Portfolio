/**
 * Everything personal lives in /src/data. Edit these files, not components.
 */

export const site = {
  name: "Kevin Kattakayam",
  shortName: "Kevin",
  initials: "KK",
  // Used for canonical URLs, Open Graph, sitemap and JSON-LD. Update after deploying.
  url: "https://kevinkattakayam.dev",
  role: "Software engineering",
  graduationYear: "2027",
  focus: "Software Engineering · Backend, Full Stack & Applied AI",
  intro:
    "I’m a B.Tech Computer Science and Engineering student specializing in AI and ML at Karunya Institute of Technology and Sciences. I built RouteWise for planning trips across transport modes, Research Paper Navigator for searching PDFs and citing exact passages, and a Go and Rust metrics pipeline that I tested for crash recovery.",
  tagline: "Backend systems, collaborative web apps, and AI tools with source citations.",
  description:
    "Kevin Kattakayam is a B.Tech Computer Science and Engineering student at Karunya Institute of Technology and Sciences, graduating in 2027. His work spans backend engineering, full-stack development, and applied AI.",
  location: "Coimbatore, India",
  timeZone: "Asia/Kolkata",
  email: "kevinbastin369@gmail.com",
  availability: {
    open: true,
    label: "Open to full-time software engineering roles · Available to start immediately",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/KevinKattakayam" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kevin-kattakayam-6805a3290" },
    { label: "IEEE paper", href: "https://ieeexplore.ieee.org/document/11469562" },
  ],
  photo: "/images/kevin.jpg",
} as const;

/**
 * Contact form delivery.
 * Leave FORM_ENDPOINT empty and the form opens the visitor's email app (mailto).
 * To receive messages in your inbox instead, create a free form at
 * https://formspree.io (or https://web3forms.com) and paste the endpoint here.
 *   Formspree:  "https://formspree.io/f/abcdwxyz"
 *   Web3Forms:  "https://api.web3forms.com/submit" plus FORM_ACCESS_KEY below
 */
export const FORM_ENDPOINT = "";
export const FORM_ACCESS_KEY = ""; // Web3Forms only. This key is public by design.

/**
 * Optional analytics. Left off on purpose. If you want privacy-friendly free
 * analytics later, Netlify / Vercel / Cloudflare Web Analytics can be enabled
 * from the host's dashboard with no code change.
 */
export const ANALYTICS_ENABLED = false;

export const resumeFile = "/resume/Kevin_Kattakayam_Software_Engineer_Resume_2027.pdf";

export const resumes = [
  {
    id: "resume",
    label: "Résumé",
    detail: "One-page software engineering résumé",
    file: resumeFile,
  },
  {
    id: "cv",
    label: "Full CV",
    detail: "Expanded projects, experience and credentials",
    file: "/resume/Kevin_Kattakayam_Full_CV_2027.pdf",
  },
] as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
  { id: "about", label: "About" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
] as const;
