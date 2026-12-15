import { LogOut } from "lucide-react";
import Link from "next/link";
import type { Session } from "next-auth";

import { ThemeToggle } from "@/components/theme-toggle";
import { adminSignOut } from "@/lib/actions/auth";

export function AdminHeader({ session }: { session: Session | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/admin/projects"
            className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-md"
          >
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold tracking-tight text-primary-foreground"
            >
              K
            </span>
            <span className="truncate font-heading text-lg font-semibold tracking-tight text-foreground">
              Koushik C
            </span>
          </Link>
          <span aria-hidden="true" className="hidden text-border sm:inline">
            /
          </span>
          <span className="hidden rounded-md border border-border bg-muted/60 px-2.5 py-0.5 text-[0.6875rem] font-medium text-muted-foreground sm:inline">
            Admin
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="hidden max-w-48 items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wider text-muted-foreground uppercase sm:inline-flex">
            <span aria-hidden="true" className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            <span className="truncate">{session?.user?.name ?? "Admin"}</span>
          </span>
          <ThemeToggle />
          <form action={adminSignOut}>
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut aria-hidden="true" className="size-4" />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
