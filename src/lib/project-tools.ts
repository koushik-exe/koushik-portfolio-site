/**
 * Presentation metadata for the tools named in the published project rows.
 * Every line below restates PROFILE.md; nothing here adds a claim or a metric.
 */

export type ProjectToolKey =
  | "python"
  | "n8n"
  | "ollama"
  | "sheets"
  | "html"
  | "tailwind";

export type ProjectToolMeta = {
  key: ProjectToolKey;
  /** Short label used in the filter dock and the project cards. */
  label: string;
  /** Where the tool appears in the build, in one plain sentence. */
  spec: string;
};

export const projectToolMeta: Record<ProjectToolKey, ProjectToolMeta> = {
  python: {
    key: "python",
    label: "Python",
    spec: "FileFlow: file handling, SHA-256 duplicate checks and EXIF reads.",
  },
  n8n: {
    key: "n8n",
    label: "n8n",
    spec: "Orchestrates stages 01–03: search parameters, job parsing, deduplication.",
  },
  ollama: {
    key: "ollama",
    label: "Ollama",
    spec: "Runs the local model that scores each listing against my resume.",
  },
  sheets: {
    key: "sheets",
    label: "Sheets",
    spec: "Stage 05 logs the deduplicated listing, fit score and link.",
  },
  html: {
    key: "html",
    label: "HTML",
    spec: "The earlier portfolio’s structure and scroll-based reveals.",
  },
  tailwind: {
    key: "tailwind",
    label: "Tailwind",
    spec: "Layout, interactive grid and cross-browser polish for the earlier site.",
  },
};

/** Normalises the names stored on `Project.tools` to the six marks we draw. */
export function toolKeyFor(tool: string): ProjectToolKey | null {
  const name = tool.trim().toLowerCase();

  if (name === "python") return "python";
  if (name === "n8n") return "n8n";
  if (name === "ollama") return "ollama";
  if (name === "google sheets" || name === "sheets") return "sheets";
  if (name === "html") return "html";
  if (name === "tailwind css" || name === "tailwind") return "tailwind";

  return null;
}

/** The plain serialisable shape the projects index needs from the database. */
export type ProjectCardData = {
  slug: string;
  title: string;
  summary: string;
  tools: string[];
  status: string;
  live: string | null;
  repository: string | null;
};
