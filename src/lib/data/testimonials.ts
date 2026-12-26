import { prisma } from "@/lib/db";
import { readServerData, readServerDataOr } from "@/lib/server-errors";
import type { TestimonialModel } from "@/generated/prisma/models";

/**
 * Phase 6/7: public testimonials. Only rows that are published AND have the
 * person's consent are ever shown or counted.
 */
export async function getPublishedTestimonials(): Promise<TestimonialModel[]> {
  return readServerData("testimonials list", () =>
    prisma.testimonial.findMany({
      where: { published: true, consent: true },
      orderBy: { createdAt: "desc" },
    }),
  );
}

/**
 * Phase 7: true when the public testimonials page and nav entry should exist.
 * The link is optional, so a database outage hides it instead of taking down
 * every public layout; the failure is still logged with a safe signature.
 */
export async function hasPublishedTestimonials(): Promise<boolean> {
  return readServerDataOr(
    "testimonials availability",
    async () => {
      const count = await prisma.testimonial.count({
        where: { published: true, consent: true },
      });
      return count > 0;
    },
    false,
  );
}
