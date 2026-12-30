/**
 * Content for the n8n AI Career Platform explanation page.
 *
 * Every factual line restates `PROFILE.md`: a personal automation project that
 * scrapes LinkedIn listings, extracts resume data and scores each listing's
 * fit with a locally run model, in five stages (search parameters, job
 * parsing, deduplication, AI match scoring, Google Sheets logging).
 *
 * The owner-supplied design adds run counts, timings, a model version and a
 * cost figure. None of those are published facts, so they are removed. What
 * remains of the sample data (payloads, listing titles, fit scores, sheet
 * rows) is visibly labelled synthetic or illustrative on the page.
 */

export type N8nTone = "success" | "warning" | "link" | "muted";

export type N8nSpec = {
  label: string;
  value: string;
  note: string;
  tone: N8nTone;
  icon: "workflow" | "cpu" | "fingerprint" | "sheet";
};

export type N8nStage = {
  id: string;
  /** Mono kicker, e.g. "01 · n8n". */
  kicker: string;
  title: string;
  /** One-line role, shown inside the node card. */
  short: string;
  detail: string;
  /** File name shown in the terminal chrome. */
  filename: string;
  /** Badge next to the file name. */
  badge: string;
  /** Where the stage runs: n8n, Ollama or Google Sheets. */
  channel: string;
  /** What the stage hands to the next one. */
  output: string;
  code: string;
};

export type N8nFunnelCell = {
  label: string;
  caption: string;
  icon: "search" | "filter" | "cpu" | "check";
  tone: N8nTone;
};

export type N8nPipelineCell = {
  step: string;
  title: string;
  detail: string;
};

export type N8nSampleListing = {
  id: string;
  title: string;
  /** Synthetic demo score, never a measured result. */
  score: number;
  tone: "success" | "warning";
  matched: readonly string[];
  missing: readonly string[];
};

export type N8nDecision = {
  kicker: string;
  title: string;
  body: string;
  tone: N8nTone;
  icon: "shield" | "fingerprint" | "sheet";
};

export const n8nSpecs: readonly N8nSpec[] = [
  {
    label: "Orchestration",
    value: "n8n workflow",
    note: "Five connected stages",
    tone: "warning",
    icon: "workflow",
  },
  {
    label: "Local inference",
    value: "Ollama fit scoring",
    note: "Runs on your machine",
    tone: "success",
    icon: "cpu",
  },
  {
    label: "Deduplication",
    value: "Duplicate guard",
    note: "Skips roles already seen",
    tone: "link",
    icon: "fingerprint",
  },
  {
    label: "Destination",
    value: "Google Sheets log",
    note: "Scored rows to review",
    tone: "muted",
    icon: "sheet",
  },
];

export const n8nStages: readonly N8nStage[] = [
  {
    id: "search",
    kicker: "01 · n8n",
    title: "Search parameters",
    short: "Role, remote, location",
    detail:
      "Sets the titles, remote preference and locations that start a run.",
    filename: "stage_01_search_parameters.json",
    badge: "Stage 01 · n8n",
    channel: "n8n",
    output: "Query payload",
    code: `{
  "query": ["Data Analyst", "Business Analyst"],
  "remote": true,
  "locations": ["Chennai", "Bengaluru", "Coimbatore"]
}`,
  },
  {
    id: "parse",
    kicker: "02 · n8n",
    title: "Job parsing",
    short: "Title, company, stack",
    detail:
      "Pulls the title, company, tech stack and description out of each listing.",
    filename: "stage_02_job_parsing.json",
    badge: "Stage 02 · n8n",
    channel: "n8n",
    output: "Structured listing",
    code: `{
  "job_id": "sample_listing_01",
  "company": "Sample Company",
  "title": "Data Analyst",
  "stack": ["SQL", "Excel", "Python"]
}`,
  },
  {
    id: "dedupe",
    kicker: "03 · n8n",
    title: "Deduplication",
    short: "Skip roles already seen",
    detail:
      "A company + role key lets the pipeline skip a listing it has already handled.",
    filename: "stage_03_deduplication.json",
    badge: "Stage 03 · n8n",
    channel: "n8n",
    output: "Seen / new check",
    code: `{
  "key": "sha256(company::role)",
  "seen_before": false,
  "send_to_scoring": true
}`,
  },
  {
    id: "score",
    kicker: "04 · Ollama",
    title: "AI match scoring",
    short: "Local fit score",
    detail:
      "Ollama reads each listing against the resume skills locally and returns a fit score.",
    filename: "stage_04_ai_match_scoring.json",
    badge: "Stage 04 · Ollama",
    channel: "Ollama (local)",
    output: "Fit score + matched skills",
    code: `{
  "engine": "Ollama",
  "model": "local model",
  "resume_skills": ["SQL", "Python", "n8n"],
  "returns": ["fit_score", "matched_skills"]
}`,
  },
  {
    id: "log",
    kicker: "05 · Sheets",
    title: "Sheets logging",
    short: "Append scored rows",
    detail:
      "Appends the scored listing and its matched skills as a row to review.",
    filename: "stage_05_sheets_logging.json",
    badge: "Stage 05 · Sheets",
    channel: "Google Sheets",
    output: "Appended row",
    code: `{
  "destination": "Google Sheets",
  "action": "append scored row",
  "columns": ["date", "role", "fit score", "matched skills"]
}`,
  },
];

export const n8nFunnel: readonly N8nFunnelCell[] = [
  {
    label: "Scrape",
    caption: "LinkedIn listings",
    icon: "search",
    tone: "warning",
  },
  {
    label: "Filter",
    caption: "Company + role key",
    icon: "filter",
    tone: "link",
  },
  {
    label: "Score",
    caption: "Local Ollama model",
    icon: "cpu",
    tone: "success",
  },
  {
    label: "Log",
    caption: "Scored shortlist",
    icon: "check",
    tone: "success",
  },
];

export const n8nPipeline: readonly N8nPipelineCell[] = [
  {
    step: "01–02",
    title: "Find and parse",
    detail: "Search terms turn into structured listings.",
  },
  {
    step: "03",
    title: "Skip repeats",
    detail: "A company + role key filters listings already seen.",
  },
  {
    step: "04",
    title: "Score fit",
    detail: "Ollama reads each listing against resume skills, locally.",
  },
  {
    step: "05",
    title: "Log the shortlist",
    detail: "Scored rows append to a sheet to review.",
  },
];

export const n8nSampleListings: readonly N8nSampleListing[] = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    score: 92,
    tone: "success",
    matched: ["SQL", "Excel", "Python"],
    missing: ["Power BI"],
  },
  {
    id: "mis-analyst",
    title: "MIS Analyst",
    score: 88,
    tone: "success",
    matched: ["SQL", "Google Sheets", "Excel"],
    missing: ["Tableau"],
  },
  {
    id: "reporting-analyst",
    title: "Reporting Analyst",
    score: 41,
    tone: "warning",
    matched: ["Excel"],
    missing: ["SAP", "VBA"],
  },
];

export const n8nSheetRows: readonly {
  role: string;
  score: string;
  matched: string;
  tone: "success" | "warning";
}[] = [
  { role: "Data Analyst", score: "92 / 100", matched: "3 matched", tone: "success" },
  { role: "MIS Analyst", score: "88 / 100", matched: "3 matched", tone: "success" },
  {
    role: "Reporting Analyst",
    score: "41 / 100",
    matched: "1 matched",
    tone: "warning",
  },
];

export const n8nDecisions: readonly N8nDecision[] = [
  {
    kicker: "Privacy",
    title: "Local model over cloud API",
    body: "Fit scoring runs through Ollama on the same machine, so resume and listing text stay local.",
    tone: "success",
    icon: "shield",
  },
  {
    kicker: "Idempotency",
    title: "Company + role dedupe",
    body: "A company + role key is checked before inference, so a listing that was already handled is skipped.",
    tone: "link",
    icon: "fingerprint",
  },
  {
    kicker: "Review surface",
    title: "Google Sheets as the UI",
    body: "Scored rows land in a sheet that can be sorted and filtered without a separate tracker frontend.",
    tone: "warning",
    icon: "sheet",
  },
];

/** Visible once in the payload terminal. */
export const n8nSketchNote =
  "Illustrative sketch of the pipeline, not captured output.";

/** Visible under the sample funnel. */
export const n8nFunnelNote =
  "Illustrative funnel shape for one run. No counts are shown.";

/** Visible under the interactive scorer. */
export const n8nSampleNote =
  "Sample listings and scores are synthetic. No measured results are shown.";

/** Visible under the illustrative fit-score ribbon in the case study. */
export const n8nRibbonNote =
  "Illustration only: the scores reuse the same synthetic sample listings as the scorer above.";

/** Visible under the sheet preview. */
export const n8nSheetNote =
  "Illustrative sheet preview with synthetic rows.";

/** Concept permission prompt band on the n8n case study. */
export const n8nGate = {
  id: "n8n-permission",
  heading: "Let the local model read the resume?",
  body: "Ollama reads each listing against the resume on the same machine, so that text stays local. This concept prompt shows how a local AI tool can ask first: allow or deny the read, choose once or for the session, and undo the decision.",
  title: "Let Ollama read the resume?",
  description: "Ollama scores each listing against the resume on this machine.",
  labels: {
    scopeGroup: "Read duration",
    scopes: { once: "This run", session: "This session" },
    allow: "Allow locally",
    deny: "Deny",
    undo: "Undo decision",
    allowedTitle: "Local read allowed",
    deniedTitle: "Local read denied",
    allowedOnce: "For this run only",
    allowedSession: "Until this session ends",
    deniedDescription: "No resume data read",
  },
  note: "Illustration only: this permission prompt is a concept, not a screen from the n8n workflow. No resume data is read here.",
} as const;

/**
 * Concept context-budget band on the n8n case study. The basis is PROFILE.md:
 * "Ollama reads each listing against the resume skills locally". The token
 * counts below are a synthetic illustration budget, not the model's limit or
 * captured usage.
 */
export const n8nContextBudget = {
  id: "n8n-context-budget",
  eyebrow: "Illustration · concept context budget",
  heading: "How a resume and listing could share a context window",
  body: "In the scoring stage, Ollama reads each listing against the resume locally. This concept shows how a prompt, a resume extract, a job listing and scoring instructions could share one fixed token budget; the counts are synthetic and it is not a screen from the workflow.",
  title: "Illustration context window",
  limit: 10000,
  segments: 48,
  defaultOpen: true,
  showRemaining: true,
  duration: 360,
  width: 320,
  radius: 22,
  items: [
    { label: "Prompt rules", tokens: 1200, color: "var(--record-1)" },
    { label: "Resume extract", tokens: 2400, color: "var(--record-2)" },
    { label: "Job listing", tokens: 3100, color: "var(--record-3)" },
    { label: "Scoring instructions", tokens: 1100, color: "var(--record-4)" },
  ],
  note: "Synthetic token counts for a 10,000-token illustration budget. Not the model's limit or captured usage.",
} as const;

/** Visible under the before/after card. */
export const n8nBeforeAfterNote =
  "Illustrative comparison of the manual routine and the pipeline, not a measured time saving.";

/**
 * Concept keyword review band on the n8n case study. The basis is PROFILE.md:
 * "Prompt engineering and code-level filtering to make AI keyword extraction
 * more consistent." The sample keyword line below is synthetic and
 * illustrative, not real resume data or captured model output.
 */
export const n8nKeywordReview = {
  id: "n8n-keyword-review",
  eyebrow: "Illustration · concept keyword review",
  heading: "Reviewing extracted keywords",
  body: "The workflow uses prompt engineering and code-level filtering to make AI keyword extraction more consistent. This concept shows a reviewer accepting or rejecting a suggested keyword cleanup; it is not a screen from the workflow.",
  title: "Suggested keyword edit",
  original: "ms excel / advanced excel, sql",
  suggestion: "Microsoft Excel, SQL",
  note: "Synthetic keyword line, not resume data or captured model output. Illustration only.",
} as const;
