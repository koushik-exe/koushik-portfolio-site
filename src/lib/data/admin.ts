import type {
  MessageModel,
  PostModel,
  ProjectModel,
  TestimonialModel,
} from "@/generated/prisma/models";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { readServerData } from "@/lib/server-errors";
import { normalizeStatus, type SiteStatusValue } from "@/lib/status";

/**
 * Phase 7: server-only admin reads. Every function calls `requireAdmin()`
 * itself — proxy route protection is never the only gate. Database failures
 * become a generic server error for the admin boundary instead of exposing
 * provider details.
 */

export async function getAdminProjects(): Promise<ProjectModel[]> {
  await requireAdmin();
  return readServerData("admin projects", () =>
    prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
  );
}

export async function getAdminProject(id: number): Promise<ProjectModel | null> {
  await requireAdmin();
  return readServerData("admin project", () =>
    prisma.project.findUnique({ where: { id } }),
  );
}

export async function getAdminPosts(): Promise<PostModel[]> {
  await requireAdmin();
  return readServerData("admin posts", () =>
    prisma.post.findMany({ orderBy: { createdAt: "desc" } }),
  );
}

export async function getAdminPost(id: number): Promise<PostModel | null> {
  await requireAdmin();
  return readServerData("admin post", () =>
    prisma.post.findUnique({ where: { id } }),
  );
}

export async function getAdminTestimonials(): Promise<TestimonialModel[]> {
  await requireAdmin();
  return readServerData("admin testimonials", () =>
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
  );
}

export async function getAdminTestimonial(
  id: number,
): Promise<TestimonialModel | null> {
  await requireAdmin();
  return readServerData("admin testimonial", () =>
    prisma.testimonial.findUnique({ where: { id } }),
  );
}

export async function getAdminMessages(): Promise<MessageModel[]> {
  await requireAdmin();
  return readServerData("admin messages", () =>
    prisma.message.findMany({ orderBy: { createdAt: "desc" } }),
  );
}

/** Count of unread messages for the admin navigation badge. */
export async function getUnreadMessageCount(): Promise<number> {
  await requireAdmin();
  return readServerData("admin unread count", () =>
    prisma.message.count({ where: { read: false } }),
  );
}

/** The singleton availability row, with the same fallback as the public card. */
export async function getAdminStatus(): Promise<SiteStatusValue> {
  await requireAdmin();
  return readServerData("admin status", async () => {
    const row = await prisma.siteStatus.findUnique({ where: { id: 1 } });
    return normalizeStatus(row);
  });
}
