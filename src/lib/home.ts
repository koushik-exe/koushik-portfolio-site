import { experience } from "@/lib/profile";
import { skillGroups } from "@/lib/skills";
import { siteConfig } from "@/lib/site";

/**
 * Home-only copy and layout data. Every fact below traces to PROFILE.md.
 *
 * The derived lines are marked. The role, employer, dates and duties come from
 * `profile.ts`; the skill inventory comes from `skills.ts`; the links come from
 * `site.ts`, so the home page cannot drift from the inner pages.
 */

/** PROFILE.md lines 8–12 and 18–24. */
export const homeIdentity = {
  statement: "I turn raw data into clear business insight.",
  /** The phrase inside `statement` that carries the signal colour. */
  statementAccent: "clear business insight.",
  /** PROFILE.md line 9, split for the cover line under the name. */
  coverLine: [
    "Data Analyst",
    "SQL · Excel · Python",
    "MBA, Business Analytics",
  ],
  summary:
    "Junior Analyst at ObjectWays, Karur, working on AI data annotation and quality for egocentric image and video and NLP text projects. MBA graduate specializing in Business Analytics, skilled in SQL, Python and Microsoft Excel for turning raw data into business insights.",
  targetRoles: ["Data Analyst", "Business Analyst", "MIS Analyst"],
  meta: [
    { label: "Based in", value: siteConfig.location },
    { label: "Open to relocate", value: "Chennai, Bengaluru, Coimbatore" },
  ],
} as const;

/** PROFILE.md lines 10, 36–42. The duties are condensed, not invented. */
export const homeCurrent = {
  label: "Currently",
  dateRange: experience[0].dateRange,
  title: experience[0].title,
  organization: experience[0].organization,
  duties: [
    "Annotate and review egocentric image and video data and NLP text for AI training projects.",
    "Run quality checks and keep accuracy and consistency high across assigned tasks.",
    "Work to daily quality and productivity targets with the team.",
  ],
  /** Derived from the three duties above. */
  loop: ["Annotate", "Review", "Correct", "Report"],
} as const;

/** PROFILE.md lines 46, 48, 60 and 70. Four real facts, no estimates. */
export const homeProof = [
  {
    value: "5",
    label: "stages in the n8n automation pipeline",
  },
  {
    value: "30–100+",
    label: "inbound calls a day at Airtel",
  },
  {
    value: "4",
    label: "service lines handled",
  },
  {
    value: "7.64",
    label: "MBA CGPA, Business Analytics",
  },
] as const;

export type HomeProjectConfig = {
  slug: string;
  index: string;
  /** Derived from the project phases; the n8n names are verbatim. */
  stages: readonly string[];
  stageLabel: string;
  detail: string;
  details?: readonly string[];
  /** One plain line per stage, restating the summary; never a new claim. */
  stageNotes?: readonly string[];
  orientation: "horizontal" | "vertical";
  layout: "wide" | "narrow";
};

/**
 * The two analyst-relevant projects. Copy comes from the published database
 * rows; this config only adds the real pipeline and the card framing.
 */
export const homeProjectConfigs: readonly HomeProjectConfig[] = [
  {
    slug: "fileflow",
    index: "01",
    stages: ["Scan", "Organize", "Verify", "Report"],
    stageLabel: "Two-phase workflow",
    detail: "Error handling · automated log and report",
    details: [
      "Organizes files by type and date",
      "Detects duplicates with SHA-256",
      "Reads EXIF metadata from images",
      "Writes its own log and report",
    ],
    stageNotes: [
      "Finds files in the folder",
      "Sorts by type and date",
      "Checks duplicates and EXIF",
      "Writes a log and report",
    ],
    orientation: "horizontal",
    layout: "wide",
  },
  {
    slug: "n8n-ai-career-platform",
    index: "02",
    stages: [
      "Search parameter generation",
      "Job parsing",
      "Deduplication",
      "AI match scoring",
      "Google Sheets logging",
    ],
    stageLabel: "Five-stage pipeline",
    detail: "Prompt engineering · code-level filtering",
    orientation: "vertical",
    layout: "narrow",
  },
];

/** PROFILE.md lines 27–30. These four names lead the toolkit. */
export const coreStack = [
  { name: "SQL", detail: "databases & querying" },
  { name: "Excel", detail: "advanced" },
  { name: "Python", detail: "scripting, automation, file handling" },
  { name: "PostgreSQL", detail: "databases & querying" },
] as const;

const coreNames = new Set(["SQL", "PostgreSQL", "Python", "Microsoft Excel"]);

/** The remaining skill groups, with the core stack removed to avoid repetition. */
export const toolkitGroups = skillGroups
  .filter((group) => group.home || group.label === "Languages")
  .map((group) => ({
    ...group,
    items: group.items.filter((item) => !coreNames.has(item.name)),
  }))
  .filter((group) => group.items.length > 0);

export const homeTools =
  skillGroups.find((group) => group.label === "Tools")?.items ?? [];

export const homeSoftSkills =
  skillGroups.find((group) => group.label === "Soft skills")?.items ?? [];

/** PROFILE.md line 11. */
export const relocationLine =
  "Open to entry-level Data Analyst, Business Analyst and MIS Analyst roles in Chennai, Bengaluru or Coimbatore. Based in Karur, Tamil Nadu.";
