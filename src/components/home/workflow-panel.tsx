import { BentoCard, CardLabel } from "@/components/home/bento-card";
import AgentRelay from "@/components/motion/agent-relay/agent-relay";
import type { RelayOption } from "@/components/motion/agent-relay/agent-relay";
import { workflowRelay, workflowSteps } from "@/lib/toolkit";

const noteId = "workflow-relay-note";

/**
 * The four published workflow verbs as an interactive relay from raw data.
 * The signal cycles through the stages on its own and can be paused, played,
 * or overridden by picking a stage. It is an illustration (the caption says
 * so). Every tool line and stage name repeats `workflowSteps`, a grouping of
 * the published inventory.
 */
const agents: readonly RelayOption[] = workflowSteps.map((step) => {
  const Icon = step.icon;
  return {
    id: step.title.toLowerCase(),
    name: step.title,
    task: step.tools,
    color: step.accent,
    icon: <Icon aria-hidden="true" strokeWidth={1.8} />,
  };
});

export function WorkflowPanel() {
  return (
    <BentoCard className="gap-5">
      <CardLabel as="h3" index="04 steps">
        Workflow
      </CardLabel>

      <div className="flex flex-1 flex-col justify-center">
        <AgentRelay
          agents={agents}
          label={workflowRelay.hubLabel}
          groupLabel={workflowRelay.groupLabel}
          describedBy={noteId}
          autoPlay
        />
      </div>

      <p id={noteId} className="text-xs leading-relaxed text-muted-foreground">
        {workflowRelay.caption}
      </p>
    </BentoCard>
  );
}
