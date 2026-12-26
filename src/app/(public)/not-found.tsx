import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="mx-auto max-w-[62ch] text-center">
        <h1 className="font-heading text-5xl font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-6 text-base leading-relaxed text-pretty text-muted-foreground">
          That page does not exist.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-1">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-md px-2 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase underline underline-offset-2 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-md px-2 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase underline underline-offset-2 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
