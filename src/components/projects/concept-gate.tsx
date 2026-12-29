import { ShieldCheck } from "lucide-react";

import AgentGate from "@/components/motion/agent-gate/agent-gate";
import type { AgentGateLabels } from "@/components/motion/agent-gate/agent-gate";

export type ConceptGateProps = {
  /** Section id, e.g. "n8n-permission". Also prefixes the heading id. */
  id: string;
  heading: string;
  body: string;
  title: string;
  description: string;
  labels?: AgentGateLabels;
  note: string;
};

/**
 * Shared band for project-page concept permission prompts. The left column
 * states the published fact and the concept framing; the right column holds
 * the interactive AgentGate client leaf and a caption that repeats that the
 * prompt is an illustration. Copy comes from the page's lib file.
 */
export function ConceptGate({
  id,
  heading,
  body,
  title,
  description,
  labels,
  note,
}: ConceptGateProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid items-center gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-12"
    >
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          Illustration · concept permission prompt
        </span>
        <h2
          id={headingId}
          className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
        >
          {heading}
        </h2>
        <p className="max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground">
          {body}
        </p>
      </div>

      <div className="flex min-w-0 flex-col items-center gap-3 lg:col-span-5">
        <div className="agent-gate-slot">
          <AgentGate
            className="agent-gate-scope"
            title={title}
            description={description}
            labels={labels}
            defaultScope="once"
            showScope={true}
            reversible={true}
            surfaceColor="var(--muted)"
            color="var(--foreground)"
            folderColor="var(--warning)"
            duration={320}
            width={348}
            radius={22}
          />
        </div>
        <p className="w-full max-w-[348px] text-xs leading-relaxed text-muted-foreground">
          {note}
        </p>
      </div>
    </section>
  );
}
