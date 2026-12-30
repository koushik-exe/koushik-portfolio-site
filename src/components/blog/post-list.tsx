import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { AnimatedContent } from "@/components/motion/animated-content";

import type { PostModel } from "@/generated/prisma/models";
import { formatPostDate } from "@/lib/blog/format";
import { readingTimeLabel } from "@/lib/blog/reading-time";

const registerGrid =
  "grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 lg:grid-cols-[4rem_minmax(0,1fr)_8rem_6rem_9rem]";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/**
 * Column heads for the broadsheet register. The desktop five-column layout
 * collapses to entry and title below `lg`; the date, reading time and tags
 * move into each row's meta line so nothing is lost at 768 or 375.
 */
function RegisterHeads() {
  return (
    <div
      aria-hidden="true"
      className={`${registerGrid} border-b border-border py-2.5 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase`}
    >
      <span>Entry</span>
      <span>Title</span>
      <span className="hidden lg:block">Date</span>
      <span className="hidden lg:block">Read</span>
      <span className="hidden lg:block">Tags</span>
    </div>
  );
}

function PostRow({ post, index }: { post: PostModel; index: number }) {
  const date = post.publishedAt ? formatPostDate(post.publishedAt) : null;
  const read = readingTimeLabel(post.source);
  const tags = post.tags ?? [];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`${registerGrid} group border-b border-border py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
    >
      <span
        aria-hidden="true"
        className="font-mono text-[0.6875rem] leading-none text-link tabular-nums"
      >
        {pad(index)}
      </span>

      <div className="min-w-0">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-heading text-xl leading-snug font-semibold text-foreground transition-colors duration-150 group-hover:text-link sm:text-2xl">
            {post.title}
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-link transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
        <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">
          {post.description}
        </p>

        <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.6875rem] leading-relaxed text-muted-foreground lg:hidden">
          {date ? (
            <div className="flex gap-1.5">
              <dt className="uppercase">Date</dt>
              <dd className="tabular-nums">{date}</dd>
            </div>
          ) : null}
          <div className="flex gap-1.5">
            <dt className="uppercase">Read</dt>
            <dd>{read}</dd>
          </div>
          {tags.length > 0 ? (
            <div className="flex gap-1.5">
              <dt className="uppercase">Tags</dt>
              <dd>{tags.join(" · ")}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      {date && post.publishedAt ? (
        <time
          dateTime={post.publishedAt.toISOString()}
          className="hidden font-mono text-[0.6875rem] leading-relaxed text-muted-foreground tabular-nums lg:block"
        >
          <span className="sr-only">Published </span>
          {date}
        </time>
      ) : (
        <span className="hidden font-mono text-[0.6875rem] leading-relaxed text-muted-foreground lg:block">
          —
        </span>
      )}
      <span className="hidden font-mono text-[0.6875rem] leading-relaxed text-muted-foreground lg:block">
        <span className="sr-only">Reading time </span>
        {read}
      </span>
      <span className="hidden font-mono text-[0.6875rem] leading-relaxed text-muted-foreground uppercase lg:block">
        <span className="sr-only">Tags </span>
        {tags.length > 0 ? tags.join(" · ") : "—"}
      </span>
    </Link>
  );
}

function EmptyRegister({ count }: { count: number }) {
  return (
    <div>
      <div className="grid gap-6 border-b border-border py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-10 lg:py-12">
        <div className="border-l-2 border-link pl-5">
          <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-link uppercase">
            Awaiting first entry
          </p>
          <p className="mt-3 max-w-[58ch] text-[1.0625rem] leading-relaxed text-pretty text-foreground sm:text-lg">
            No posts published yet. The first write-up will appear here.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="hidden size-28 shrink-0 place-items-center rounded-full border border-dashed border-muted-foreground/50 text-center sm:grid"
        >
          <span className="px-3 font-mono text-[0.6875rem] leading-relaxed tracking-[0.1em] text-muted-foreground uppercase tabular-nums">
            {pad(count)} entries
          </span>
        </div>
      </div>

      <div aria-hidden="true">
        {Array.from({ length: 3 }, (_, row) => (
          <div
            key={row}
            className={`${registerGrid} border-b border-border py-7 font-mono text-[0.75rem] leading-none text-muted-foreground`}
          >
            <span>—</span>
            <span>—</span>
            <span className="hidden lg:block">—</span>
            <span className="hidden lg:block">—</span>
            <span className="hidden lg:block">—</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * DESIGN 15.1 ruled rows, rebuilt as the broadsheet register from the chosen
 * Ink Masthead Broadside direction. The count is always the real number of
 * published posts; the empty state renders only when there are none.
 */
export function PostList({ posts }: { posts: readonly PostModel[] }) {
  const count = posts.length;

  return (
    <section aria-labelledby="blog-register-heading">
      <div className="flex items-baseline justify-between gap-6 pb-2.5">
        <h2
          id="blog-register-heading"
          className="font-mono text-[0.6875rem] tracking-[0.16em] text-foreground uppercase"
        >
          Index
        </h2>
        <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
          Ledger // {pad(count)}
        </p>
      </div>

      <RegisterHeads />

      {count === 0 ? (
        <EmptyRegister count={count} />
      ) : (
        <ol>
          {posts.map((post, index) => (
            <AnimatedContent
              key={post.slug}
              as="li"
              distance={16}
              blur={6}
              duration={0.4}
            >
              <PostRow post={post} index={index + 1} />
            </AnimatedContent>
          ))}
        </ol>
      )}
    </section>
  );
}
