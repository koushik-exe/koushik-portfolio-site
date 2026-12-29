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
      <FlowDiagram />
      <StageInspector />
      <EngineeringBento />
      <ConceptGate {...fileFlowGate} />
      <ProjectNav
        headingId="fileflow-nav"
        previousProject={null}
        nextProject={nextProject}
      />
    </div>
  );
}
