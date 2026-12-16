import type { Metadata } from "next";

import { PostAnalyticsPanel } from "@/components/admin/post-analytics-panel";
import { PostsWorkspace } from "@/components/admin/posts-workspace";
import { proseWordCount } from "@/lib/admin/post-analytics";
import { getAdminAnalytics } from "@/lib/data/analytics";
import { getAdminPosts } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Posts | Admin",
  robots: { index: false, follow: false },
};

const isoDate = (date: Date | null) =>
  date ? date.toISOString().slice(0, 10) : null;

export default async function AdminPostsPage() {
  const today = isoDate(new Date()) ?? "";
  const [posts, analytics] = await Promise.all([
    getAdminPosts(),
    getAdminAnalytics(today),
  ]);

  return (
    <div className="mx-auto w-full max-w-content">
      <PostsWorkspace
        posts={posts.map((post) => ({
          id: post.id,
          title: post.title,
          slug: post.slug,
          description: post.description,
          tags: post.tags,
          published: post.published,
          publishedAt: isoDate(post.publishedAt),
          createdAt: isoDate(post.createdAt) ?? "",
        }))}
      >
        {posts.length > 0 ? (
          <PostAnalyticsPanel
            today={today}
            analytics={analytics}
            posts={posts.map((post) => ({
              id: post.id,
              title: post.title,
              slug: post.slug,
              tags: post.tags,
              published: post.published,
              publishedAt: isoDate(post.publishedAt),
              words: proseWordCount(post.source),
            }))}
          />
        ) : null}
      </PostsWorkspace>
    </div>
  );
}
