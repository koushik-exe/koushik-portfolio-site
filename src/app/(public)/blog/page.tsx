import { BlogClose } from "@/components/blog/blog-close";
import { BlogTopics } from "@/components/blog/blog-topics";
import { PostList } from "@/components/blog/post-list";
import { Reveal } from "@/components/motion/reveal";
import { getPublishedPosts } from "@/lib/data/posts";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Blog",
  description: "Notes by Koushik C on SQL, Excel, Python and data analysis.",
  path: "/blog",
});

export const revalidate = 300;

/**
 * The blog index as an ink masthead broadside: a navy masthead carries the
 * label, heading, intro and the real entry count; the paper field below holds
 * the topics ledger, the empty (or populated) register and the exit row.
 * Nothing here invents a post: the register renders only what the database
 * returns, and the empty state is the honest resting state.
 */
export default async function Blog() {
  const posts = await getPublishedPosts();
  const entryCount = String(posts.length).padStart(2, "0");

  return (
    <section aria-labelledby="blog-heading" id="blog">
      <header className="relative w-full overflow-hidden bg-[var(--navy-900)] text-[var(--paper-50)] dark:bg-[var(--night-700)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 140% at 18% -20%, color-mix(in oklab, var(--paper-50) 9%, transparent), transparent 58%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-content px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12 lg:pt-12 lg:pb-20">
          <div className="flex items-center justify-between gap-6 font-mono text-[0.6875rem] tracking-[0.16em] uppercase">
            <p
              style={{
                color:
                  "color-mix(in oklab, var(--paper-50) 72%, transparent)",
              }}
            >
              <span className="text-[var(--paper-50)]">01</span>
              <span aria-hidden="true"> / </span>
              Blog
            </p>
            <p className="tabular-nums">
              {entryCount} {posts.length === 1 ? "entry" : "entries"}
            </p>
          </div>

          <h1
            id="blog-heading"
            className="mt-8 font-heading text-[3.25rem] leading-[0.95] font-semibold tracking-[-0.025em] text-balance sm:mt-10 sm:text-[4.5rem] lg:text-[5.75rem]"
          >
            Blog
          </h1>
          <p
            className="mt-4 max-w-[46ch] text-base leading-relaxed text-pretty sm:text-lg"
            style={{
              color: "color-mix(in oklab, var(--paper-50) 82%, transparent)",
            }}
          >
            Notes on SQL, Excel, Python and data analysis.
          </p>
        </div>

        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            backgroundColor:
              "color-mix(in oklab, var(--paper-50) 18%, transparent)",
          }}
        />
      </header>

      <div className="mx-auto w-full max-w-content px-5 pt-8 pb-20 sm:px-8 sm:pt-10 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="lg:grid lg:grid-cols-[2.5rem_minmax(0,1fr)] lg:gap-10">
          <Spine />

          <div className="min-w-0">
            <Reveal>
              <div className="space-y-12 sm:space-y-14">
                <BlogTopics />
                <PostList posts={posts} />
                <BlogClose />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Decorative margin rail: registration crosses, ruler ticks and spine labels. */
function Spine() {
  return (
    <div aria-hidden="true" className="relative hidden lg:block">
      <span className="absolute inset-y-0 left-0 w-px bg-border" />
      <span className="absolute top-2 left-0 -translate-x-1/2 font-mono text-xs leading-none text-muted-foreground">
        +
      </span>
      <span className="absolute bottom-2 left-0 -translate-x-1/2 font-mono text-xs leading-none text-muted-foreground">
        +
      </span>
      <span
        className="absolute top-24 left-0 h-24 w-1.5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px 8px)",
        }}
      />
      <span className="absolute top-1/3 left-3 font-mono text-[0.6875rem] tracking-[0.18em] text-muted-foreground uppercase [writing-mode:vertical-rl] rotate-180">
        Field notes // 01
      </span>
      <span className="absolute bottom-24 left-3 font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase [writing-mode:vertical-rl] rotate-180">
        Reg. 01
      </span>
    </div>
  );
}
