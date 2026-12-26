"use server";

import { revalidatePath } from "next/cache";
import { Resend } from "resend";
import type { ZodError } from "zod";

import { requireAdmin } from "@/lib/admin";
import { validateMdx } from "@/lib/blog/validate-mdx";
import { prisma } from "@/lib/db";
import { logServerError } from "@/lib/server-errors";
import {
  dateOrNull,
  emptyToUndefined,
  messageReplySchema,
  parseCommaList,
  postSchema,
  projectSchema,
  statusSchema,
  testimonialSchema,
} from "@/lib/schemas/admin";

/**
 * Phase 7 admin mutations. Every action re-checks the session with
 * `requireAdmin()` before touching data (proxy is only an optimistic gate),
 * validates with the shared Zod schema, and revalidates the affected public
 * pages.
 */

export type AdminActionResult =
  | { status: "saved"; message: string }
  | { status: "deleted"; message: string }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "error"; message: string };

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function check(formData: FormData, key: string): boolean {
  return formData.get(key) === "true";
}

function idFrom(formData: FormData): number | null {
  const raw = text(formData, "id");
  if (raw === "") return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function fieldErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key !== "" && errors[key] === undefined) {
      errors[key] = issue.message;
    }
  }
  return errors;
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2002"
  );
}

const GENERIC_ERROR = "Something went wrong. Please try again.";

/* Projects ---------------------------------------------------------------- */

function projectData(formData: FormData) {
  return {
    title: text(formData, "title"),
    slug: text(formData, "slug").toLowerCase(),
    type: text(formData, "type"),
    status: text(formData, "status"),
    tools: text(formData, "tools"),
    summary: text(formData, "summary"),
    problem: text(formData, "problem"),
    approach: text(formData, "approach"),
    result: text(formData, "result"),
    learned: text(formData, "learned"),
    repository: text(formData, "repository"),
    live: text(formData, "live"),
    sortOrder: Number(text(formData, "sortOrder") || "0"),
    published: check(formData, "published"),
    featured: check(formData, "featured"),
  };
}

function validateProject(formData: FormData) {
  return projectSchema.safeParse(projectData(formData));
}

export async function saveProject(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const parsed = validateProject(formData);
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error) };
  }
  const values = parsed.data;
  const id = idFrom(formData);

  const record = {
    title: values.title,
    slug: values.slug,
    type: emptyToUndefined(values.type) ?? null,
    status: values.status,
    tools: parseCommaList(values.tools),
    summary: values.summary,
    problem: emptyToUndefined(values.problem) ?? null,
    approach: emptyToUndefined(values.approach) ?? null,
    result: values.result,
    learned: emptyToUndefined(values.learned) ?? null,
    repository: emptyToUndefined(values.repository) ?? null,
    live: emptyToUndefined(values.live) ?? null,
    sortOrder: values.sortOrder,
    published: values.published,
    featured: values.featured,
  };

  try {
    if (id === null) {
      await prisma.project.create({ data: record });
    } else {
      const previous = await prisma.project.findUnique({ where: { id } });
      await prisma.project.update({ where: { id }, data: record });
      if (previous && previous.slug !== record.slug) {
        revalidatePath(`/projects/${previous.slug}`);
      }
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return {
        status: "invalid",
        errors: { slug: "That slug is already used by another project." },
      };
    }
    logServerError("admin save project", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${record.slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/projects");
  return { status: "saved", message: "Project saved." };
}

export async function deleteProject(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Project not found." };
  }
  try {
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return { status: "error", message: "Project not found." };
    }
    await prisma.project.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${project.slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/projects");
    return { status: "deleted", message: "Project deleted." };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/** Revalidation shared by the inline list controls. */
function revalidateProjectSurfaces(slug: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/projects");
}

/** Publish or unpublish from the admin projects list. */
export async function setProjectPublished(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Project not found." };
  }
  const published = check(formData, "published");
  try {
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return { status: "error", message: "Project not found." };
    }
    await prisma.project.update({ where: { id }, data: { published } });
    revalidateProjectSurfaces(project.slug);
    return {
      status: "saved",
      message: published
        ? `"${project.title}" is live.`
        : `"${project.title}" moved to drafts.`,
    };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/** Feature or unfeature from the admin projects list. */
export async function setProjectFeatured(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Project not found." };
  }
  const featured = check(formData, "featured");
  try {
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return { status: "error", message: "Project not found." };
    }
    await prisma.project.update({ where: { id }, data: { featured } });
    revalidateProjectSurfaces(project.slug);
    return {
      status: "saved",
      message: featured
        ? `"${project.title}" is featured.`
        : `"${project.title}" removed from featured.`,
    };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/**
 * Move one project one place earlier or later. The list is renumbered from
 * zero in a single transaction, so equal seed values cannot stall a move.
 */
export async function moveProject(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Project not found." };
  }
  const direction = text(formData, "direction");
  if (direction !== "up" && direction !== "down") {
    return { status: "error", message: "Unknown move direction." };
  }

  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) {
      return { status: "error", message: "Project not found." };
    }
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= projects.length) {
      return {
        status: "error",
        message:
          direction === "up"
            ? "This project is already first."
            : "This project is already last.",
      };
    }

    const reordered = [...projects];
    [reordered[index], reordered[target]] = [
      reordered[target],
      reordered[index],
    ];
    await prisma.$transaction(
      reordered.map((project, position) =>
        prisma.project.update({
          where: { id: project.id },
          data: { sortOrder: position },
        }),
      ),
    );

    revalidateProjectSurfaces(projects[index].slug);
    return { status: "saved", message: "Order updated." };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/* Posts ------------------------------------------------------------------- */

function postData(formData: FormData) {
  return {
    title: text(formData, "title"),
    slug: text(formData, "slug").toLowerCase(),
    description: text(formData, "description"),
    publishedAt: text(formData, "publishedAt"),
    tags: text(formData, "tags"),
    source: text(formData, "source"),
    published: check(formData, "published"),
  };
}

function validatePost(formData: FormData) {
  return postSchema.safeParse(postData(formData));
}

export async function savePost(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const parsed = validatePost(formData);
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error) };
  }
  const values = parsed.data;

  try {
    await validateMdx(values.source);
  } catch (error) {
    const detail =
      error instanceof Error && error.message.trim() !== ""
        ? error.message.split("\n")[0].trim()
        : "The MDX could not be rendered.";
    return {
      status: "invalid",
      errors: {
        source:
          detail.length > 300 ? `${detail.slice(0, 297)}...` : detail,
      },
    };
  }

  const id = idFrom(formData);
  const publishedAt = dateOrNull(values.publishedAt);

  const record = {
    title: values.title,
    slug: values.slug,
    description: values.description,
    publishedAt: values.published ? (publishedAt ?? new Date()) : publishedAt,
    tags: parseCommaList(values.tags),
    source: values.source,
    published: values.published,
  };

  try {
    if (id === null) {
      await prisma.post.create({ data: record });
    } else {
      const previous = await prisma.post.findUnique({ where: { id } });
      await prisma.post.update({ where: { id }, data: record });
      if (previous && previous.slug !== record.slug) {
        revalidatePath(`/blog/${previous.slug}`);
      }
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return {
        status: "invalid",
        errors: { slug: "That slug is already used by another post." },
      };
    }
    logServerError("admin save post", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${record.slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/posts");
  return { status: "saved", message: "Post saved." };
}

export async function deletePost(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Post not found." };
  }
  try {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) {
      return { status: "error", message: "Post not found." };
    }
    await prisma.post.delete({ where: { id } });
    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/posts");
    return { status: "deleted", message: "Post deleted." };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/** Publish or unpublish from the admin posts workspace. */
export async function setPostPublished(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Post not found." };
  }
  const published = check(formData, "published");
  try {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) {
      return { status: "error", message: "Post not found." };
    }
    // The first publish stamps the date; later unpublishes keep it so the
    // post can return without claiming a new publication day.
    await prisma.post.update({
      where: { id },
      data: {
        published,
        publishedAt: published ? (post.publishedAt ?? new Date()) : post.publishedAt,
      },
    });
    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/posts");
    return {
      status: "saved",
      message: published
        ? `"${post.title}" is live on /blog.`
        : `"${post.title}" moved to drafts.`,
    };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/* Testimonials ------------------------------------------------------------ */

function testimonialData(formData: FormData) {
  return {
    quote: text(formData, "quote"),
    name: text(formData, "name"),
    consent: check(formData, "consent"),
    published: check(formData, "published"),
  };
}

/** Revalidation shared by the testimonial form and inline controls. */
function revalidateTestimonialSurfaces() {
  revalidatePath("/testimonials");
  revalidatePath("/admin/testimonials");
  revalidatePath("/sitemap.xml");
  // The public layout checks whether the testimonials nav entry should show.
  revalidatePath("/", "layout");
}

export async function saveTestimonial(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const parsed = testimonialSchema.safeParse(testimonialData(formData));
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error) };
  }
  const id = idFrom(formData);

  try {
    if (id === null) {
      await prisma.testimonial.create({ data: parsed.data });
    } else {
      await prisma.testimonial.update({ where: { id }, data: parsed.data });
    }
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  revalidateTestimonialSurfaces();
  return { status: "saved", message: "Testimonial saved." };
}

export async function deleteTestimonial(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Testimonial not found." };
  }
  try {
    await prisma.testimonial.delete({ where: { id } });
    revalidateTestimonialSurfaces();
    return { status: "deleted", message: "Testimonial deleted." };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/**
 * Publish or unpublish from the admin testimonials workspace. A row still
 * needs consent to appear publicly; the message says so when it does not.
 */
export async function setTestimonialPublished(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Testimonial not found." };
  }
  const published = check(formData, "published");
  try {
    const testimonial = await prisma.testimonial.findUnique({ where: { id } });
    if (!testimonial) {
      return { status: "error", message: "Testimonial not found." };
    }
    await prisma.testimonial.update({ where: { id }, data: { published } });
    revalidateTestimonialSurfaces();
    if (!published) {
      return {
        status: "saved",
        message: `"${testimonial.name}" moved to drafts.`,
      };
    }
    return {
      status: "saved",
      message: testimonial.consent
        ? `"${testimonial.name}" is live on /testimonials.`
        : `"${testimonial.name}" is marked published, but stays hidden until consent is recorded.`,
    };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/* Messages ---------------------------------------------------------------- */

export async function setMessageRead(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Message not found." };
  }
  const read = check(formData, "read");
  try {
    await prisma.message.update({ where: { id }, data: { read } });
    revalidatePath("/admin/messages");
    return { status: "saved", message: read ? "Marked as read." : "Marked as unread." };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/** Form wrapper so the messages page can pass a void Server Action directly. */
export async function toggleMessageRead(formData: FormData): Promise<void> {
  await setMessageRead(formData);
}

export async function deleteMessage(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Message not found." };
  }
  try {
    await prisma.message.delete({ where: { id } });
    revalidatePath("/admin/messages");
    return { status: "deleted", message: "Message deleted." };
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/**
 * Quick reply from the messages workspace. Sends a real email to the sender
 * through Resend with the same server-only environment as the contact form,
 * then archives the message as replied. The sender address is never exposed
 * to the client; only its validated body travels from the workspace.
 */
export async function sendMessageReply(
  formData: FormData,
): Promise<AdminActionResult> {
  await requireAdmin();
  const id = idFrom(formData);
  if (id === null) {
    return { status: "error", message: "Message not found." };
  }
  const parsed = messageReplySchema.safeParse({ body: text(formData, "body") });
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error) };
  }

  const contactEmail = process.env.CONTACT_EMAIL;
  const contactFrom = process.env.CONTACT_FROM;
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!contactEmail || !contactFrom || !resendApiKey) {
    return { status: "error", message: "Email is not configured yet." };
  }

  try {
    const message = await prisma.message.findUnique({ where: { id } });
    if (!message) {
      return { status: "error", message: "Message not found." };
    }
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      to: message.email,
      from: contactFrom,
      replyTo: contactEmail,
      subject: message.subject?.trim()
        ? `Re: ${message.subject.trim()}`
        : "Re: Your message",
      text: parsed.data.body,
    });
    if (error) {
      console.error(
        "admin reply: Resend send failed",
        error.name ?? "unknown",
      );
      return { status: "error", message: GENERIC_ERROR };
    }
    await prisma.message.update({ where: { id }, data: { read: true } });
    revalidatePath("/admin/messages");
    return { status: "saved", message: `Reply sent to ${message.name}.` };
  } catch (error) {
    logServerError("admin reply", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

/* Site status ------------------------------------------------------------- */

/**
 * Saves the singleton availability line shown in the home identity card.
 * The row is seeded by the migration; upsert also covers a fresh database.
 */
export async function saveStatus(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();
  const parsed = statusSchema.safeParse({
    label: text(formData, "label"),
    tone: text(formData, "tone"),
    visible: check(formData, "visible"),
  });
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error) };
  }

  try {
    await prisma.siteStatus.upsert({
      where: { id: 1 },
      create: { id: 1, ...parsed.data },
      update: parsed.data,
    });
  } catch (error) {
    logServerError("admin action", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  revalidatePath("/");
  revalidatePath("/admin/status");
  return { status: "saved", message: "Status saved." };
}
