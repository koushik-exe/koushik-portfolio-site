import { n8nGate } from "@/lib/n8n-platform";

import { ConceptGate } from "../concept-gate";
import { ProjectNav } from "../project-nav";
import { EngineeringNotes } from "./engineering-notes";
import { FitScoreRibbon } from "./fit-score-ribbon";
import { ListingScorer } from "./listing-scorer";
import { N8nHero, type N8nFacts } from "./n8n-hero";
import { PipelineBento } from "./pipeline-bento";
import { SheetsPreview } from "./sheets-preview";
import { StageWorkspace } from "./stage-workspace";

type NavProject = { slug: string; title: string };

/**
 * `/projects/n8n-ai-career-platform`, rebuilt from the owner-supplied
 * explanation page. The site header, breadcrumb and footer stay; the mock's
 * own header, nav, theme toggle and footer are not duplicated.
 */
export function N8nCaseStudy({
  project,
  titleId,
  previousProject,
  nextProject,
}: {
  project: N8nFacts;
  titleId: string;
  previousProject: NavProject | null;
  nextProject: NavProject | null;
}) {
  return (
    <div className="flex flex-col gap-10 pt-8">
      <N8nHero project={project} titleId={titleId} />
      <PipelineBento />
      <StageWorkspace />
      <section
        aria-label="Scoring and Sheets output"
        className="grid items-stretch gap-6 lg:grid-cols-12"
      >
        <ListingScorer />
        <SheetsPreview />
      </section>
      <FitScoreRibbon />
      <EngineeringNotes />
      <ConceptGate {...n8nGate} />
      <ProjectNav
        headingId="n8n-nav"
        previousProject={previousProject}
        nextProject={nextProject}
      />
    </div>
  );
}
