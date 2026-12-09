import { siteConfig } from "@/lib/site";

/**
 * About-page copy and small data sets. Every fact below traces to PROFILE.md.
 * Illustrative code, diagrams and charts are labelled as such where they
 * render; no metric, employer, date or project result is invented.
 */

export const aboutHero = {
  eyebrow: "About",
  statement:
    "I check the data first, then build the analysis on top of it.",
  /** The phrase inside `statement` that carries the marker stroke. */
  statementAccent: "the analysis",
  lead: "Junior Analyst at ObjectWays in Karur, working on AI data annotation and quality across egocentric image, video and NLP projects. MBA in Business Analytics, with hands-on SQL, Excel and Python.",
} as const;

/** PROFILE.md lines 52–66. The three published projects, in file order. */
export type AboutProject = {
  index: string;
  kicker: string;
  title: string;
  slug: string;
  description: string;
  steps: readonly string[];
  stepLabel: string;
  accent: string;
  ink: boolean;
};

export const aboutProjects: readonly AboutProject[] = [
  {
    index: "01",
    kicker: "Python",
    title: "FileFlow",
    slug: "fileflow",
    description:
      "A Python tool that organizes files by type and date, detects duplicates with SHA-256 hashing, reads EXIF metadata for images and writes an automated log and report.",
    steps: ["Scan", "Sort", "Verify", "Report"],
    stepLabel: "Two-phase workflow",
    accent: "var(--record-1)",
    ink: true,
  },
  {
    index: "02",
    kicker: "n8n + Ollama",
    title: "AI Career Platform v2",
    slug: "n8n-ai-career-platform",
    description:
      "End-to-end job search automation: scrapes LinkedIn listings, extracts resume data and scores each listing’s fit with a locally run Ollama model, then logs matches to Google Sheets.",
    steps: ["Search", "Parse", "Dedupe", "Score", "Log"],
    stepLabel: "Five-stage pipeline",
    accent: "var(--record-3)",
    ink: false,
  },
  {
    index: "03",
    kicker: "HTML + Tailwind",
    title: "Developer portfolio",
    slug: "developer-portfolio-website",
    description:
      "A custom portfolio with an animated background, interactive grid, scroll-based reveals and cross-browser fixes. Live at koushik-exe.github.io/portfolio.",
    steps: ["Design", "Build", "Animate", "Ship"],
    stepLabel: "Built and shipped",
    accent: "var(--record-2)",
    ink: false,
  },
] as const;

export const aboutLinks = {
  location: siteConfig.location,
  github: siteConfig.social.github,
} as const;
