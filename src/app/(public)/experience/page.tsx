import { EducationSection } from "@/components/experience/education-section";
import { ExperienceClosing } from "@/components/experience/experience-closing";
import { ExperienceHero } from "@/components/experience/experience-hero";
import { ExperienceRoles } from "@/components/experience/experience-roles";
import { SkillsSection } from "@/components/experience/skills-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Experience",
  description:
    "Experience of Koushik C - Junior Analyst at ObjectWays, Aug 2026 - Present, and Business Associate at Altruist Technologies, Aug 2025 - Jan 2026.",
  path: "/experience",
});

/**
 * `/experience` rebuilt as a career record: a cover block, the two roles,
 * education, the full skill inventory and a contact close. All copy comes
 * from `PROFILE.md` through `src/lib/profile.ts` and `src/lib/skills.ts`.
 */
export default function Experience() {
  return (
    <>
      <ExperienceHero />
      <ExperienceRoles />
      <EducationSection />
      <SkillsSection />
      <ExperienceClosing />
    </>
  );
}
