import { AnimatedContent } from "@/components/motion/animated-content";
import { fileFlowGate } from "@/lib/fileflow";

import { ConceptGate } from "../concept-gate";
import { ProjectNav } from "../project-nav";
import { EngineeringBento } from "./engineering-bento";
import { FileFlowHero, type FileFlowFacts } from "./fileflow-hero";
import { FlowDiagram } from "./flow-diagram";
import { StageInspector } from "./stage-inspector";

/**
 * `/projects/fileflow`, rebuilt from the owner-supplied explanation design.
 * The site header, breadcrumb and footer stay; the mock's own header, theme
 * toggle and footer are not duplicated.
 */
export function FileFlowCaseStudy({
  project,
  titleId,
  nextProject,
}: {
  project: FileFlowFacts;
  titleId: string;
  nextProject: { slug: string; title: string } | null;
}) {
  return (
    <div className="flex flex-col gap-10 pt-8">
      <FileFlowHero project={project} titleId={titleId} />
      <AnimatedContent distance={16} blur={6} duration={0.4}>
        <FlowDiagram />
      </AnimatedContent>
      <AnimatedContent distance={16} blur={6} duration={0.4}>
        <StageInspector />
      </AnimatedContent>
      <AnimatedContent distance={16} blur={6} duration={0.4}>
        <EngineeringBento />
      </AnimatedContent>
      <AnimatedContent distance={16} blur={6} duration={0.4}>
        <ConceptGate {...fileFlowGate} />
      </AnimatedContent>
      <AnimatedContent distance={16} blur={6} duration={0.4}>
        <ProjectNav
          headingId="fileflow-nav"
          previousProject={null}
          nextProject={nextProject}
        />
      </AnimatedContent>
    </div>
  );
}
