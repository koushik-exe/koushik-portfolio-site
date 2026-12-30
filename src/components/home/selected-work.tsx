import { MoreOnGithub } from "@/components/home/more-on-github";
import { ProjectCard } from "@/components/home/project-card";
import { SectionOpener } from "@/components/home/section-opener";
import { AnimatedContent } from "@/components/motion/animated-content";
import { getFeaturedProjects } from "@/lib/data/projects";
import { homeProjectConfigs } from "@/lib/home";
import { projectsIntro } from "@/lib/projects";

/**
 * Selected work. The cards render only for published featured rows, so a home
 * card never links to a route that would 404.
 */
export async function SelectedWork() {
  const featured = await getFeaturedProjects();
  const rows = homeProjectConfigs.flatMap((config) => {
    const project = featured.find((row) => row.slug === config.slug);
    return project ? [{ config, project }] : [];
  });

  return (
    <section
      aria-labelledby="work-heading"
      className="py-14 sm:py-16 lg:py-20"
    >
      <AnimatedContent distance={16} blur={6} duration={0.4}>
        <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
          <SectionOpener
            id="work-heading"
            index="01"
            label="Selected work"
            title="Selected projects"
            intro={projectsIntro}
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-6">
            {rows.map(({ config, project }) => (
              <div
                key={project.slug}
                className={
                  config.layout === "wide"
                    ? "md:col-span-1 lg:col-span-7"
                    : "md:col-span-1 lg:col-span-5"
                }
              >
                <ProjectCard project={project} config={config} />
              </div>
            ))}

            <div className="md:col-span-2 lg:col-span-12">
              <MoreOnGithub />
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
