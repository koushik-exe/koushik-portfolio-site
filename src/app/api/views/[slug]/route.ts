import { NextResponse } from "next/server";
import { z } from "zod";

import { dayToDate, isoDay } from "@/lib/admin/post-analytics";
import { clientIpFromHeaders } from "@/lib/contact-ip";
import { prisma } from "@/lib/db";
import { isViewThrottled } from "@/lib/view-throttle";

/**
 * DESIGN 17.6: the public post page fires this beacon once per browser
 * session. It stores one aggregate row per post per day, so no request data
 * about the reader (address, agent, referrer) is kept. Drafts and unknown
 * slugs are ignored, as are repeated calls.
 *
 * Abuse resistance: requests are throttled per client + slug before any
 * database work, using only an HMAC key (never the raw IP). Every failure
 * returns a small JSON error without server details.
 */

const slugSchema = z
  .string()
  .min(1)
  .max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

type ErrorStatus = "invalid" | "ignored" | "throttled" | "unavailable";

function errorResponse(
  status: ErrorStatus,
  error: string,
  httpStatus: number,
  headers?: HeadersInit,
): NextResponse {
  return NextResponse.json(
    { status, error },
    {
      status: httpStatus,
      headers: { "Cache-Control": "no-store", ...headers },
    },
  );
}

function errorName(error: unknown): string {
  return error instanceof Error ? error.name : typeof error;
}

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const parsed = slugSchema.safeParse(slug);

  if (!parsed.success) {
    return errorResponse("invalid", "Invalid post slug.", 400);
  }

  const ip = clientIpFromHeaders(request.headers);
  let throttled = false;
  try {
    throttled = await isViewThrottled(ip, parsed.data);
  } catch (error) {
    // Throttling is best effort; a limiter failure must not stop counting.
    console.error(`view count: throttle check failed: ${errorName(error)}`);
  }
  if (throttled) {
    return errorResponse(
      "throttled",
      "Too many view requests. Please try again later.",
      429,
      { "Retry-After": "60" },
    );
  }

  let post: { id: number; published: boolean; publishedAt: Date | null } | null;
  try {
    post = await prisma.post.findUnique({
      where: { slug: parsed.data },
      select: { id: true, published: true, publishedAt: true },
    });
  } catch (error) {
    console.error(`view count: post lookup failed: ${errorName(error)}`);
    return errorResponse(
      "unavailable",
      "View counting is temporarily unavailable.",
      503,
    );
  }

  if (!post || !post.published || !post.publishedAt) {
    return errorResponse("ignored", "Post not found.", 404);
  }

  const day = dayToDate(isoDay(new Date()));

  try {
    await prisma.postView.upsert({
      where: { postId_day: { postId: post.id, day } },
      create: { postId: post.id, day, count: 1 },
      update: { count: { increment: 1 } },
    });
  } catch (error) {
    console.error(`view count: upsert failed: ${errorName(error)}`);
    return errorResponse(
      "unavailable",
      "View counting is temporarily unavailable.",
      503,
    );
  }

  return new NextResponse(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
}
