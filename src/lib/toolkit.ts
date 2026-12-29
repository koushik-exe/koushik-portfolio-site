import {
  BarChart3,
  Brain,
  Cpu,
  Eraser,
  FileText,
  Languages,
  LineChart,
  MessageSquare,
  MessagesSquare,
  Palette,
  Presentation,
  Puzzle,
  RefreshCw,
  Search,
  Sheet,
  Sparkles,
  Table2,
  Timer,
  Users,
  Workflow,
  Wrench,
  ChartNoAxesCombined,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { coreStack } from "@/lib/home";

/** The four custom technical drawings under `tool-visual.tsx`. */
export type ToolGlyphName = "sql" | "excel" | "python" | "postgresql";

export type CoreToolVisual = {
  category: string;
  glyph: ToolGlyphName;
  /** A CSS colour token used only for decoration, never as small text. */
  accent: string;
};

/**
 * Presentational metadata for the four published core skills (PROFILE.md lines
 * 27-30). The glyph, accent and short category add no claim; the names and
 * details come from `coreStack`.
 */
const coreToolVisuals = {
  SQL: {
    category: "Query",
    glyph: "sql",
    accent: "var(--record-1)",
  },
  Excel: {
    category: "Spreadsheets",
    glyph: "excel",
    accent: "var(--record-3)",
  },
  Python: {
    category: "Programming",
    glyph: "python",
    accent: "var(--record-2)",
  },
  PostgreSQL: {
    category: "Database",
    glyph: "postgresql",
    accent: "var(--record-4)",
  },
} satisfies Record<(typeof coreStack)[number]["name"], CoreToolVisual>;

/** Core stack plus its visual treatment, in the published order. */
export const coreTools = coreStack.map((tool) => ({
  ...tool,
  ...coreToolVisuals[tool.name],
}));

/**
 * The four verbs from the section intro, each paired with the published tools
 * that serve it. A design grouping of PROFILE.md lines 27-31, not a new claim.
 */
export const workflowSteps: readonly {
  title: string;
  icon: LucideIcon;
  tools: string;
  accent: string;
}[] = [
  {
    title: "Query",
    icon: Search,
    tools: "SQL · PostgreSQL",
    accent: "var(--record-1)",
  },
  {
    title: "Clean",
    icon: Sparkles,
    tools: "Excel · Google Sheets · Python",
    accent: "var(--record-3)",
  },
  {
    title: "Automate",
    icon: Workflow,
    tools: "Python · n8n",
    accent: "var(--record-2)",
  },
  {
    title: "Explain",
    icon: MessageSquare,
    tools: "Excel · MS PowerPoint · Canva",
    accent: "var(--record-4)",
  },
];

/**
 * Home workflow card, adapted from the React Bits AgentRelay. The relay is an
 * illustration: the caption says so, and real analysis usually passes through
 * several steps rather than one.
 */
export const workflowRelay = {
  hubLabel: "Raw data",
  groupLabel: "Workflow stages",
  caption:
    "Illustration only: the signal cycles through the steps on its own or marks the step you pick. Real analysis usually passes through several of these steps.",
} as const;

/** Icons for the three inventory groups on the home page. */
export const groupIcons: Record<string, LucideIcon> = {
  "Data and spreadsheets": Table2,
  "Analytics and automation": ChartNoAxesCombined,
  Languages: Languages,
};

/** Icons for the individual inventory rows. */
export const itemIcons: Record<string, LucideIcon> = {
  "Google Sheets": Sheet,
  "Data cleaning": Eraser,
  "Data analysis": LineChart,
  "Business analytics": BarChart3,
  n8n: Workflow,
  Ollama: Cpu,
  English: MessageSquare,
  Tamil: Languages,
};

/** Icons for the Tools row. */
export const toolIcons: Record<string, LucideIcon> = {
  "MS Word": FileText,
  "MS PowerPoint": Presentation,
  Canva: Palette,
};

/** Icons for the Working style row. */
export const softSkillIcons: Record<string, LucideIcon> = {
  Communication: MessagesSquare,
  "Problem solving": Puzzle,
  "Critical thinking": Brain,
  Adaptability: RefreshCw,
  "Time management": Timer,
};

/** Fallbacks keep a future PROFILE.md addition from breaking the layout. */
export const fallbackGroupIcon = Sparkles;
export const fallbackItemIcon = Sparkles;
export const fallbackToolIcon = Wrench;
export const fallbackSoftSkillIcon = Users;
