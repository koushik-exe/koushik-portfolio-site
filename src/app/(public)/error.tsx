"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

/**
 * Public page error boundary. It renders inside the public root layout, keeps
 * the site header/footer usable, and shows only a neutral message: server
 * error messages and stack details are never rendered.
 */
export default function PublicError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Public page error", error);
  }, [error]);

  return (
    <section
      aria-labelledby="public-error-heading"
      className="border-t border-border"
    >
      <div className="mx-auto w-full max-w-content px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase lg:col-span-3 lg:pt-2">
            Error
          </p>
          <div className="lg:col-span-8 lg:col-start-5">
            <h1
              id="public-error-heading"
              className="font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-5xl"
            >
              This page could not be loaded
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
              Something went wrong while preparing this page. Try again, or
              return home to keep exploring.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button onClick={() => retry()}>Try again</Button>
              <Button asChild variant="outline">
                <Link href="/">Back to home</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
