import { AboutBackground } from "@/components/about/about-background";
import { AboutHero } from "@/components/about/about-hero";
import { AboutProjects } from "@/components/about/about-projects";
import { ExperienceDossier } from "@/components/about/experience-dossier";
import { SkillsMatrix } from "@/components/about/skills-matrix";
import { ClosingCta } from "@/components/closing-cta";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Entry-level data analyst in Karur, Tamil Nadu, with an MBA in Business Analytics and hands-on SQL, Excel and Python project work.",
  path: "/about",
});

/**
 * About is one profile record split into numbered parts. A statement-led cover
 * answers how the work is done and closes on the 01-04 index; the page then
 * runs experience, skills, education and selected work in that order.
 * The order is deliberately not the home page's, so About reads as the detail
 * record rather than a second visit to the summary. All facts trace to
 * PROFILE.md; illustrative surfaces are labelled.
 */
export default function About() {
  return (
    <>
      <AboutHero />
      <ExperienceDossier />
      <SkillsMatrix />
      <AboutBackground />
      <AboutProjects />
      <ClosingCta
        headingId="about-contact-heading"
        eyebrow="Contact"
        heading="Let's talk about the work."
        body="Projects, experience and education are all on this page. If you are hiring for an analyst role, the contact page is the fastest way to reach me."
      />
    </>
  );
}
