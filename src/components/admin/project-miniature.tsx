import { ArrowRight } from "lucide-react";

/**
 * Decorative preview for an admin project card. It is a wireframe, not a
 * screenshot or a data reading: the two published case studies get the shape
 * that matches how they are built, and anything else gets a neutral page.
 */
export function ProjectMiniature({ slug }: { slug: string }) {
  if (slug === "fileflow") return <FileTree />;
  if (slug === "n8n-ai-career-platform") return <NodeGraph />;
  return <DocumentRows />;
}

function FileTree() {
  return (
    <div aria-hidden="true" className="relative z-10 flex items-center gap-2.5">
      <div className="w-20 space-y-1.5 rounded-lg border border-border bg-card p-2 shadow-sm sm:w-24">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-link" />
          <span className="h-1.5 w-12 rounded-full bg-foreground/20" />
        </div>
        <div className="ml-1 space-y-1 border-l border-border pl-2.5">
          <span className="block h-1.5 w-10 rounded-full bg-link/40" />
          <span className="block h-1.5 w-8 rounded-full bg-foreground/15" />
        </div>
      </div>
      <ArrowRight className="size-4 shrink-0 text-muted-foreground/60" />
      <div className="w-24 space-y-1.5 rounded-lg border border-border bg-card p-2 shadow-sm sm:w-28">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-10 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-success" />
        </div>
        <span className="block h-1.5 w-full rounded-full bg-muted" />
        <span className="block h-1.5 w-3/4 rounded-full bg-accent" />
      </div>
    </div>
  );
}

function NodeGraph() {
  return (
    <div aria-hidden="true" className="relative z-10 flex items-center gap-2">
      <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 shadow-sm">
        <span className="size-2 rounded-full bg-link" />
        <span className="h-1.5 w-8 rounded-full bg-foreground/20" />
      </div>
      <span className="h-px w-3 bg-border sm:w-4" />
      <div className="flex items-center gap-1.5 rounded-lg border border-link/30 bg-accent px-2.5 py-1.5 shadow-sm">
        <span className="size-2 rounded-full bg-link" />
        <span className="h-1.5 w-8 rounded-full bg-link/40 sm:w-10" />
      </div>
      <span className="hidden h-px w-4 bg-border lg:block" />
      <div className="hidden items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 shadow-sm lg:flex">
        <span className="size-2 rounded-full bg-success" />
        <span className="h-1.5 w-8 rounded-full bg-foreground/20" />
      </div>
    </div>
  );
}

function DocumentRows() {
  return (
    <div aria-hidden="true" className="relative z-10 w-36 space-y-2 rounded-lg border border-border bg-card p-2.5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="h-1.5 w-14 rounded-full bg-foreground/25" />
        <span className="size-2 rounded-full bg-link" />
      </div>
      <span className="block h-1.5 w-full rounded-full bg-muted" />
      <span className="block h-1.5 w-4/5 rounded-full bg-muted" />
      <span className="block h-1.5 w-2/3 rounded-full bg-accent" />
      <span className="block h-1 w-1/2 rounded-full bg-foreground/10" />
    </div>
  );
}
