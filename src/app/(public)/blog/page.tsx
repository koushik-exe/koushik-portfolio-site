import { BlogClose } from "@/components/blog/blog-close";
import { BlogTopics } from "@/components/blog/blog-topics";
import { PostList } from "@/components/blog/post-list";
import { AnimatedContent } from "@/components/motion/animated-content";
import { getPublishedPosts } from "@/lib/data/posts";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Blog",
  description: "Notes by Koushik C on SQL, Excel, Python and data analysis.",
  path: "/blog",
});

export const revalidate = 300;

/**
 * The blog index as an ink masthead broadside: the masthead is an inset card
 * using the same surface contract as the closing contact band (navy on paper in
 * light mode, paper on night in dark mode), so it never bleeds to the viewport
 * edges. It carries the label, heading, intro and the real entry count; the
 * paper field below holds the topics ledger, the empty (or populated) register
 * and the exit row. Nothing here invents a post: the register renders only what
 * the database returns, and the empty state is the honest resting state.
 */
export default async function Blog() {
  const posts = await getPublishedPosts();
  const entryCount = String(posts.length).padStart(2, "0");

  return (
    <section aria-labelledby="blog-heading" id="blog">
      <div className="mx-auto w-full max-w-content px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12 lg:pt-10">
        <header className="relative overflow-hidden rounded-2xl bg-primary px-5 py-7 text-primary-foreground sm:px-7 sm:py-9 lg:px-9 lg:py-10">
          <div className="flex items-center justify-between gap-6 font-mono text-[0.6875rem] tracking-[0.16em] uppercase">
            <p className="text-primary-foreground/70">
              <span className="text-primary-foreground">01</span>
              <span aria-hidden="true"> / </span>
              Blog
            </p>
            <p className="tabular-nums">
              {entryCount} {posts.length === 1 ? "entry" : "entries"}
            </p>
          </div>

          <h1
            id="blog-heading"
            className="mt-5 font-heading text-[2.5rem] leading-[0.98] font-semibold tracking-[-0.025em] text-balance sm:mt-6 sm:text-[3.25rem] lg:text-[4rem]"
          >
            Blog
          </h1>
          <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-pretty text-primary-foreground/80 sm:text-lg">
            Notes on SQL, Excel, Python and data analysis.
          </p>
        </header>
      </div>

      <div className="mx-auto w-full max-w-content px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24 lg:px-12 lg:pt-14 lg:pb-28">
        <div className="lg:grid lg:grid-cols-[2.5rem_minmax(0,1fr)] lg:gap-10">
          <Spine />

          <div className="min-w-0">
            <div className="space-y-12 sm:space-y-14">
              <AnimatedContent distance={16} blur={6} duration={0.4}>
                <BlogTopics />
              </AnimatedContent>
              <PostList posts={posts} />
              <AnimatedContent distance={16} blur={6} duration={0.4}>
                <BlogClose />
              </AnimatedContent>
            </div>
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
