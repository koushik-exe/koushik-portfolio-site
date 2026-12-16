import type { Metadata } from "next";

import { PostForm } from "@/components/admin/post-form";
import { postStarter } from "@/lib/admin/post-starters";

export const metadata: Metadata = {
  title: "New post | Admin",
  robots: { index: false, follow: false },
};

export default async function NewPostPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const template = Array.isArray(params.template)
    ? params.template[0]
    : params.template;
  const starter = postStarter(template);

  return (
    <div className="mx-auto w-full max-w-content">
      <PostForm starter={starter} />
    </div>
  );
}
