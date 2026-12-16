import { NextResponse } from "next/server";
import { z } from "zod";

import { dayToDate, isoDay } from "@/lib/admin/post-analytics";
import { prisma } from "@/lib/db";

/**
 * DESIGN 17.6: the public post page fires this beacon once per browser
 * session. It stores one aggregate row per post per day, so no request data
 * about the reader (address, agent, referrer) is kept. Drafts and unknown
 * slugs are ignored, as are repeated calls.
 */

const slugSchema = z
  .string()
  .min(1)
  .max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const dynamic = "force-dynamic";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const parsed = slugSchema.safeParse(slug);

  if (!parsed.success) {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }

  const post = await prisma.post.findUnique({
    where: { slug: parsed.data },
    select: { id: true, published: true },
  });

  if (!post || !post.published) {
    return NextResponse.json({ status: "ignored" }, { status: 404 });
  }

  const day = dayToDate(isoDay(new Date()));

  try {
    await prisma.postView.upsert({
      where: { postId_day: { postId: post.id, day } },
      create: { postId: post.id, day, count: 1 },
      update: { count: { increment: 1 } },
    });
  } catch {
    // A missing table must never break the reader's page.
    return NextResponse.json({ status: "unavailable" }, { status: 503 });
  }

  return new NextResponse(null, { status: 204 });
}
