import { ExperienceHero } from "@/components/experience/experience-hero";
import { ExperienceRoles } from "@/components/experience/experience-roles";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Experience",
  description:
    "Work experience of Koushik C - Junior Analyst at ObjectWays, Aug 2026 - Present, and Business Associate at Altruist Technologies, Aug 2025 - Jan 2026.",
  path: "/experience",
});

/**
 * `/experience` follows the owner-supplied Work Experience screen: a cover
 * card, the filter and summary bar, then the two role cards. Nothing else sits
 * on the page - education and skills live on `/about`, and contact is the
 * header action plus the closing card on the home and about pages.
 */
export default function Experience() {
  return (
    <>
      <ExperienceHero />
      <ExperienceRoles />
    </>
  );
}
