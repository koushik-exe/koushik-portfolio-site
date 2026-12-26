import { dayToDate } from "@/lib/admin/post-analytics";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { logServerError, ServerDataError } from "@/lib/server-errors";

/**
 * DESIGN 17.6: aggregate view reads for the admin panel. `PostView` stores one
 * row per post per day, so every number here is a sum of stored counts.
 * Nothing about a reader is recorded.
 */

export type PostViewTotal = { postId: number; count: number };
export type PostViewDay = { day: string; count: number };

export type AdminAnalytics = {
  /** False when the `PostView` table has not been created yet. */
  viewsAvailable: boolean;
  /** All-time views across every post. */
  total: number;
  /** All-time views per post id. */
  byPost: PostViewTotal[];
  /** Views per day inside the requested window, oldest first. */
  byDay: PostViewDay[];
};

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/**
 * The table is created by `prisma/migrations/20261216120000_add_post_views`.
 * A database that has not run it yet reports P2021; the panel then says the
 * counter has not started instead of the whole page failing.
 */
function isMissingTable(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2021"
  );
}

export async function getAdminAnalytics(
  today: string,
  windowDays = 30,
): Promise<AdminAnalytics> {
  await requireAdmin();

  const start = new Date(dayToDate(today));
  start.setUTCDate(start.getUTCDate() - (windowDays - 1));

  try {
    const [totals, daily] = await Promise.all([
      prisma.postView.groupBy({ by: ["postId"], _sum: { count: true } }),
      prisma.postView.groupBy({
        by: ["day"],
        where: { day: { gte: start } },
        _sum: { count: true },
        orderBy: { day: "asc" },
      }),
    ]);

    const byPost = totals.map((row) => ({
      postId: row.postId,
      count: row._sum.count ?? 0,
    }));

    return {
      viewsAvailable: true,
      total: byPost.reduce((sum, row) => sum + row.count, 0),
      byPost,
      byDay: daily.map((row) => ({
        day: isoDay(row.day),
        count: row._sum.count ?? 0,
      })),
    };
  } catch (error) {
    if (isMissingTable(error)) {
      return { viewsAvailable: false, total: 0, byPost: [], byDay: [] };
    }
    logServerError("admin analytics", error);
    throw new ServerDataError();
  }
}
