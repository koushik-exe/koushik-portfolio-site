import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostForm } from "@/components/admin/post-form";
import { getAdminPost } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Edit post | Admin",
  robots: { index: false, follow: false },
};

type PageProps = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: PageProps) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const post = await getAdminPost(id);
  if (!post) notFound();

  return (
    <div className="mx-auto w-full max-w-content">
      <PostForm
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          description: post.description,
          publishedAt: post.publishedAt,
          tags: post.tags,
          source: post.source,
          published: post.published,
        }}
      />
    </div>
  );
}
