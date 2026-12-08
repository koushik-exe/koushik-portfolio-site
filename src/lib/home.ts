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

/**
 * PROFILE.md lines 11 and 33. The location facts that close the hero and keep
 * the recruiter's practical questions answered in one scan.
 */
export const homeMeta = [
  { label: "Based in", value: siteConfig.location },
  { label: "Open to relocate", value: "Chennai, Bengaluru, Coimbatore" },
  { label: "Languages", value: "English, Tamil" },
] as const;

/**
 * PROFILE.md lines 10, 36–42. The duties are condensed, not invented.
 *
 * `start` and `end` split the shared date range for the tenure rail on the
 * home card; the full range stays available for the accessible label.
 */
const [currentStart = experience[0].dateRange, currentEnd = ""] =
  experience[0].dateRange.split(" – ");

export const homeCurrent = {
  label: "Currently",
  dateRange: experience[0].dateRange,
  start: currentStart,
  end: currentEnd,
  title: experience[0].title,
  organization: experience[0].organization,
  duties: [
    "Annotate and review egocentric image and video data and NLP text for AI training projects.",
    "Run quality checks and keep accuracy and consistency high across assigned tasks.",
    "Work to daily quality and productivity targets with the team.",
  ],
  /** Derived category labels for the three duties above. */
  dutyLabels: ["Annotation", "Quality control", "Daily targets"],
  /** Derived from the three duties above. */
  loop: ["Annotate", "Review", "Correct", "Report"],
} as const;

/**
 * One small evidence rail per fact. It restates the fact it sits under:
 * a pipeline of nodes, a range, a set of service lines or a degree span.
 * It is a diagram, not a chart: no axes, no series, no trend.
 */
export type HomeProofRail =
  | {
      kind: "pipeline";
      count: number;
      start: string;
      end: string;
      /** Short forms of the published five stages, in flow order. */
      steps: readonly string[];
    }
  | { kind: "range"; start: string; end: string }
  | { kind: "services"; items: readonly string[] }
  | { kind: "span"; start: string; end: string };

/**
 * PROFILE.md lines 46, 48, 60 and 70. Four real facts, no estimates.
 *
 * `category` is a derived one-word classification. The rail labels are the
 * real stage, service and degree names from the same lines; `Search` and
 * `Log` are short forms of the first and last n8n stage.
 */
export type HomeProof = {
  index: string;
  category: string;
  value: string;
  label: string;
  rail: HomeProofRail;
};

export const homeProof = [
  {
    index: "01",
    category: "Pipeline",
    value: "5",
    label: "stages in the n8n automation pipeline",
    rail: {
      kind: "pipeline",
      count: 5,
      start: "Search",
      end: "Log",
      steps: ["Search", "Parse", "Dedupe", "Match", "Log"],
    },
  },
  {
    index: "02",
    category: "Volume",
    value: "30–100+",
    label: "inbound calls a day at Airtel Black",
    rail: { kind: "range", start: "30", end: "100+" },
  },
  {
    index: "03",
    category: "Scope",
    value: "4",
    label: "service lines handled",
    rail: {
      kind: "services",
      items: ["Postpaid", "Prepaid", "DTH", "Wi-Fi"],
    },
  },
  {
    index: "04",
    category: "Academic",
    value: "7.64",
    label: "MBA CGPA, Business Analytics",
    rail: { kind: "span", start: "2023", end: "2025" },
  },
] as const satisfies readonly HomeProof[];

export type HomeProjectPhase = {
  /** Derived from the published two-phase summary. */
  label: string;
  /** How many of the ordered stages belong to this phase. */
  stageCount: number;
};

export type HomeProjectSpec = {
  /** A derived one-word label for the mechanic. */
  label: string;
  /** The real technique or output, kept short for the spec rail. */
  value: string;
};

/** The real endpoints the pipeline moves between, in flow order. */
export type HomeProjectPathNode = {
  /** Derived role, such as Source or Output; never a new claim. */
  role: string;
  /** The tool or data source named in the published row. */
  label: string;
};

export type HomeProjectConfig = {
  slug: string;
  index: string;
  /** Derived from the project phases; the n8n names are verbatim. */
  stages: readonly string[];
  stageLabel: string;
  detail: string;
  /** One plain line per stage, restating the summary; never a new claim. */
  stageNotes?: readonly string[];
  /** Entry point, processor and destination, used on the n8n card. */
  path?: readonly HomeProjectPathNode[];
  /** Grouping for a multi-phase flow. Only FileFlow uses this today. */
  phases?: readonly HomeProjectPhase[];
  /** Short restatements of the mechanics, used on the FileFlow card. */
  specs?: readonly HomeProjectSpec[];
  layout: "wide" | "narrow";
};

/**
 * The two analyst-relevant projects. Copy comes from the published database
 * rows; this config only adds the real pipeline, the n8n data path, the phase
 * grouping and the short spec labels for the FileFlow card.
 */
export const homeProjectConfigs: readonly HomeProjectConfig[] = [
  {
    slug: "fileflow",
    index: "01",
    stages: ["Scan", "Organize", "Verify", "Report"],
    stageLabel: "Two-phase workflow",
    detail: "Error handling · automated log and report",
    stageNotes: [
      "Finds files in the folder",
      "Sorts by type and date",
      "Checks duplicates and EXIF",
      "Writes a log and report",
    ],
    phases: [
      { label: "Organize pass", stageCount: 2 },
      { label: "Verify pass", stageCount: 2 },
    ],
    specs: [
      { label: "Sort", value: "Type + date" },
      { label: "Duplicates", value: "SHA-256" },
      { label: "Metadata", value: "EXIF" },
      { label: "Output", value: "Log + report" },
    ],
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
    path: [
      { role: "Source", label: "LinkedIn" },
      { role: "Model", label: "Ollama" },
      { role: "Output", label: "Google Sheets" },
    ],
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
