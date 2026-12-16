import {
  BarChart3,
  ExternalLink,
  Eye,
  Pencil,
  Table2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import type { AdminAnalytics } from "@/lib/data/analytics";
import {
  estimateReadMinutes,
  formatCount,
  longDay,
  peakDay,
  totalViews,
  viewsSeries,
} from "@/lib/admin/post-analytics";

export type PanelPost = {
  id: number;
  title: string;
  slug: string;
  tags: string[];
  published: boolean;
  publishedAt: string | null;
  /** Prose words in the stored MDX, for the reading estimate. */
  words: number;
};

const VIEW_WINDOW = 30;
const RECENT_ROWS = 5;

/**
 * DESIGN 17.6: the live replacement for the empty-state illustration. Every
 * figure is read from `Post.publishedAt` or a summed `PostView` row; the only
 * derived value is the reading estimate, which is labelled as one.
 */
export function PostAnalyticsPanel({
  posts,
  analytics,
  today,
}: {
  posts: PanelPost[];
  analytics: AdminAnalytics;
  today: string;
}) {
  const publishedPosts = posts.filter(
    (post) => post.published && post.publishedAt,
  );

  const viewsByPost = new Map(
    analytics.byPost.map((row) => [row.postId, row.count]),
  );
  const series = viewsSeries(analytics.byDay, VIEW_WINDOW, today);
  const windowTotal = totalViews(series);
  const peak = peakDay(series);

  const ranked = [...publishedPosts]
    .map((post) => ({ post, views: viewsByPost.get(post.id) ?? 0 }))
    .sort((a, b) => b.views - a.views || a.post.title.localeCompare(b.post.title))
    .slice(0, RECENT_ROWS);

  const recent = posts.slice(0, RECENT_ROWS);

  return (
    <section aria-labelledby="blog-analytics-heading" className="space-y-4">
      <h2 id="blog-analytics-heading" className="sr-only">
        Blog analytics
      </h2>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          icon={BarChart3}
          title="Views by post"
          description={`Each published post, ${analytics.viewsAvailable ? "all-time reader views" : "views unavailable"}`}
          meta={
            analytics.viewsAvailable ? (
              <span className="font-mono text-xs text-muted-foreground">
                {formatCount(analytics.total)} total
              </span>
            ) : null
          }
        >
          {!analytics.viewsAvailable ? (
            <ChartMessage
              title="The view counter has not started"
              body="It begins on the day this page is deployed with its database migration."
            />
          ) : publishedPosts.length === 0 ? (
            <ChartMessage
              title="No published posts yet"
              body="Publish one and its reader views appear here."
            />
          ) : analytics.total === 0 || ranked.length === 0 ? (
            <ChartMessage
              title="No views recorded yet"
              body="Open a published post and one view lands here."
            />
          ) : (
            <BarChart
              bars={ranked.map(({ post, views }) => ({
                key: String(post.id),
                label: post.title,
                value: views,
              }))}
              unit="views"
            />
          )}
        </ChartCard>

        <ChartCard
          icon={TrendingUp}
          title="Views per day"
          description={`Reader visits over the last ${VIEW_WINDOW} days`}
          meta={
            peak ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground">
                Peak {formatCount(peak.count)} · {longDay(peak.day)}
              </span>
            ) : null
          }
        >
          {!analytics.viewsAvailable ? (
            <ChartMessage
              title="The view counter has not started"
              body="It begins on the day this page is deployed with its database migration."
            />
          ) : windowTotal === 0 ? (
            <ChartMessage
              title={`Nothing in the last ${VIEW_WINDOW} days`}
              body="The line fills in as posts are read."
            />
          ) : (
            <LineChart points={series} total={windowTotal} />
          )}
        </ChartCard>
      </div>

      <PostsLedger
        posts={recent}
        total={posts.length}
        viewsByPost={viewsByPost}
        viewsAvailable={analytics.viewsAvailable}
      />
    </section>
  );
}

function ChartCard({
  icon: Icon,
  title,
  description,
  meta,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Icon aria-hidden="true" className="size-4 shrink-0 text-link" />
            <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
              {title}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        </div>
        {meta ? <div className="shrink-0 self-start">{meta}</div> : null}
      </div>
      <div className="pt-4">{children}</div>
    </section>
  );
}

function ChartMessage({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex h-44 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/20 px-4 text-center">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">{body}</p>
    </div>
  );
}

function BarChart({
  bars,
  unit,
}: {
  bars: { key: string; label: string; value: number }[];
  unit: string;
}) {
  const max = Math.max(...bars.map((bar) => bar.value), 1);
  const top = max;
  const mid = Math.round(max / 2);
  const summary = bars
    .map((bar) => `${bar.label}: ${bar.value} ${unit}`)
    .join("; ");

  return (
    <figure
      role="img"
      aria-label={`Bar chart of reader views per post. ${summary}.`}
      className="m-0"
    >
      <div className="grid grid-cols-[2.5rem_1fr] gap-2">
        <div
          aria-hidden="true"
          className="flex h-44 flex-col justify-between text-right font-mono text-[0.625rem] text-muted-foreground"
        >
          <span>{formatCount(top)}</span>
          <span>{formatCount(mid)}</span>
          <span>0</span>
        </div>

        <div className="min-w-0">
          <div className="relative h-44">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col justify-between"
            >
              <div className="border-t border-dashed border-border" />
              <div className="border-t border-dashed border-border" />
              <div className="border-t border-border" />
            </div>

            <div
              className="relative grid h-full items-end gap-2 sm:gap-3"
              style={{
                gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))`,
              }}
            >
              {bars.map((bar) => (
                <div
                  key={bar.key}
                  className="flex h-full min-w-0 items-end justify-center"
                  title={`${bar.label}: ${bar.value} ${unit}`}
                >
                  <div
                    className="w-full max-w-12 rounded-t bg-link motion-safe:transition-[height] motion-safe:duration-300"
                    style={{
                      height: `${Math.max(2, Math.round((bar.value / max) * 100))}%`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-2 grid gap-2 border-t border-transparent sm:gap-3"
            style={{
              gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))`,
            }}
          >
            {bars.map((bar) => (
              <div
                key={bar.key}
                className="min-w-0 truncate text-center font-mono text-[0.625rem] text-muted-foreground"
              >
                {bar.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

function LineChart({
  points,
  total,
}: {
  points: { day: string; label: string; count: number }[];
  total: number;
}) {
  const width = 320;
  const height = 120;
  const max = Math.max(...points.map((point) => point.count), 1) * 1.12;
  const step = width / Math.max(points.length - 1, 1);

  const coords = points.map((point, index) => ({
    x: index * step,
    y: height - (point.count / max) * height,
  }));

  const line = coords
    .map((coord, index) => `${index === 0 ? "M" : "L"}${coord.x.toFixed(1)} ${coord.y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${width} ${height} L0 ${height} Z`;

  const first = points[0];
  const last = points[points.length - 1];
  const summary = `${total} views over ${points.length} days, from ${longDay(first.day)} to ${longDay(last.day)}.`;

  return (
    <figure role="img" aria-label={`Line chart: ${summary}`} className="m-0">
      <div className="relative h-44 px-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-1"
        >
          <div className="border-t border-dashed border-border" />
          <div className="border-t border-dashed border-border" />
          <div className="border-t border-border" />
        </div>

        <svg
          aria-hidden="true"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="relative h-full w-full text-link"
        >
          <defs>
            <linearGradient id="views-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#views-area)" />
          <path
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="mt-2 flex items-center justify-between font-mono text-[0.625rem] text-muted-foreground"
      >
        <span>{longDay(first.day)}</span>
        <span>{longDay(last.day)}</span>
      </div>
    </figure>
  );
}

function PostsLedger({
  posts,
  total,
  viewsByPost,
  viewsAvailable,
}: {
  posts: PanelPost[];
  total: number;
  viewsByPost: Map<number, number>;
  viewsAvailable: boolean;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-col gap-1 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Table2 aria-hidden="true" className="size-4 shrink-0 text-link" />
          <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
            Recent posts
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">
          Showing {posts.length} of {total} {total === 1 ? "post" : "posts"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Recent posts with publication status, views and estimated reading
            time.
          </caption>
          <thead>
            <tr className="border-b border-border bg-muted/40 font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
              <th scope="col" className="min-w-56 px-5 py-3 font-medium">
                Post
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium whitespace-nowrap lg:table-cell"
              >
                Tags
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Views
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium whitespace-nowrap sm:table-cell"
              >
                Est. read
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium whitespace-nowrap lg:table-cell"
              >
                Published
              </th>
              <th scope="col" className="px-5 py-3 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {posts.map((post) => {
              const views = viewsByPost.get(post.id) ?? 0;
              const minutes = estimateReadMinutes(post.words);
              return (
                <tr
                  key={post.id}
                  className="transition-colors hover:bg-muted/30 motion-reduce:transition-none"
                >
                  <td className="w-full min-w-56 px-5 py-3.5">
                    <div className="text-sm font-medium text-foreground">
                      {post.title}
                    </div>
                    <div className="font-mono text-[0.6875rem] break-words text-muted-foreground">
                      /blog/{post.slug}
                    </div>
                  </td>

                  <td className="hidden px-4 py-3.5 lg:table-cell">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 2 ? (
                        <span className="font-mono text-[0.625rem] text-muted-foreground">
                          +{post.tags.length - 2}
                        </span>
                      ) : null}
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    {post.published ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-success">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-success"
                        />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 text-[0.6875rem] font-medium text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-muted-foreground/60"
                        />
                        Draft
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-foreground tabular-nums">
                    {viewsAvailable ? formatCount(views) : "—"}
                  </td>

                  <td className="hidden px-4 py-3.5 font-mono text-xs whitespace-nowrap text-muted-foreground sm:table-cell">
                    {minutes === 0 ? "—" : `${minutes} min`}
                  </td>

                  <td className="hidden px-4 py-3.5 font-mono text-xs whitespace-nowrap text-muted-foreground lg:table-cell">
                    {post.publishedAt ? longDay(post.publishedAt) : "—"}
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        aria-label={`Edit ${post.title}`}
                        title="Edit post"
                        className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-link/40 hover:text-link"
                      >
                        <Pencil aria-hidden="true" className="size-3.5" />
                      </Link>
                      {post.published ? (
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${post.title} on the public blog`}
                          title="Open public post"
                          className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-link/40 hover:text-link"
                        >
                          <ExternalLink aria-hidden="true" className="size-3.5" />
                        </Link>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-flex size-7 items-center justify-center rounded-md border border-dashed border-border text-muted-foreground/40"
                        >
                          <ExternalLink className="size-3.5" />
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3">
        <p className="flex items-center gap-1.5 text-[0.6875rem] text-muted-foreground">
          <Eye aria-hidden="true" className="size-3.5" />
          Views are counted once per browser session. Est. read assumes 200
          words per minute.
        </p>
      </div>
    </section>
  );
}
