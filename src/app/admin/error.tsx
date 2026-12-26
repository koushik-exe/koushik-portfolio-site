"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

/**
 * Admin workspace error boundary. It sits inside the admin layout (when signed
 * in) and keeps navigation available while hiding all server error details.
 */
export default function AdminError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Admin page error", error);
  }, [error]);

  return (
    <section
      aria-labelledby="admin-error-heading"
      className="mx-auto w-full max-w-3xl py-10"
    >
      <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
        Admin
      </p>
      <h1
        id="admin-error-heading"
        className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance text-foreground"
      >
        Something went wrong in the admin workspace
      </h1>
      <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
        This screen could not be loaded. Try again, or return to the projects
        list. Nothing on this screen was changed.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <Button asChild variant="outline">
          <Link href="/admin/projects">Back to projects</Link>
        </Button>
      </div>
    </section>
  );
}
