/**
 * MDX skeletons behind the empty-state template chips on `/admin/posts`.
 * Each one is a section outline with prompts, never a finished claim, so the
 * owner still has to write the facts. `Blank MDX Post` starts from a single
 * heading because the schema requires non-empty source.
 */

export type PostStarterKey = "sql" | "excel" | "pipeline" | "blank";

export type PostStarter = {
  label: string;
  tags: string;
  source: string;
};

export const POST_STARTERS: Record<PostStarterKey, PostStarter> = {
  sql: {
    label: "SQL Case Study",
    tags: "SQL",
    source: `## The question

What decision did this analysis support, and for whom?

## The data

Where the rows came from, what one row means, and any limits worth stating.

## The query

\`\`\`sql
-- paste the query
\`\`\`

## What I found

Only findings you can point to in the output.

## What I learned

What you would change next time.
`,
  },
  excel: {
    label: "Excel & Analytics",
    tags: "Excel",
    source: `## The question

What the workbook needed to answer.

## The workbook

The sheets, the formulas and how the data flows between them.

## What I found

The numbers the workbook produces, and how they were checked.

## What I learned

What you would simplify or automate next.
`,
  },
  pipeline: {
    label: "Data Pipeline",
    tags: "Python",
    source: `## The problem

The manual step this pipeline replaced.

## The pipeline

Sources, steps and where the output lands.

## What it does

The behaviour you can observe, including failure cases.

## What I learned

What you would change before relying on it daily.
`,
  },
  blank: {
    label: "Blank MDX Post",
    tags: "",
    source: `## Draft

Start writing here.
`,
  },
};

export function postStarter(key: string | undefined): PostStarter | undefined {
  if (key === undefined) return undefined;
  return POST_STARTERS[key as PostStarterKey];
}
