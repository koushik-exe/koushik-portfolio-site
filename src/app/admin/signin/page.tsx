import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  EyeOff,
  FileText,
  FolderKanban,
  LockKeyhole,
  Mail,
  Quote,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { SignInSubmit } from "@/components/admin/signin-submit";
import { ThemeToggle } from "@/components/theme-toggle";
import { auth } from "@/auth";
import { adminSignIn } from "@/lib/actions/auth";
import { isAdmin } from "@/lib/admin";

export const metadata = {
  title: "Sign in | Koushik C Admin",
  description: "Sign in to the Koushik C admin area with GitHub.",
  robots: { index: false, follow: false },
};

type PageProps = { searchParams: Promise<{ error?: string }> };

const modules: { label: string; detail: string; icon: LucideIcon }[] = [
  {
    label: "Projects",
    detail: "Case studies and published work",
    icon: FolderKanban,
  },
  {
    label: "Posts",
    detail: "Blog drafts and articles",
    icon: FileText,
  },
  {
    label: "Testimonials",
    detail: "Quotes and their publish state",
    icon: Quote,
  },
  {
    label: "Messages",
    detail: "Contact form inbox",
    icon: Mail,
  },
  {
    label: "Status",
    detail: "The home page status line",
    icon: Activity,
  },
];

export default async function SignInPage({ searchParams }: PageProps) {
  const session = await auth();
  if (isAdmin(session)) {
    redirect("/admin/projects");
  }

  const { error } = await searchParams;
  const message =
    error === "AccessDenied"
      ? "That GitHub account is not allowed to sign in. Use the account that owns this site."
      : error
        ? "Sign-in failed. Please try again."
        : null;

  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-10 lg:pt-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold tracking-tight text-primary-foreground transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            K
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Koushik C{" "}
            <span aria-hidden="true" className="mx-1.5 font-normal text-border">
              /
            </span>{" "}
            <span className="font-normal text-muted-foreground">Admin</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 sm:inline-flex">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-link motion-safe:animate-pulse"
            />
            <span className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
              Restricted access · Owner only
            </span>
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-32px_rgb(15_23_42/0.45)] lg:grid-cols-12">
          <section
            aria-labelledby="admin-console-title"
            className="admin-auth-panel relative order-2 overflow-hidden p-6 sm:p-8 md:p-10 lg:order-1 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="admin-auth-grid pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-link/20 blur-3xl"
            />

            <div className="relative flex h-full flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-white/5 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-link uppercase">
                    <ShieldCheck aria-hidden="true" className="size-3.5" />
                    Admin console
                  </span>
                  <span className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Owner only
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h2
                    id="admin-console-title"
                    className="font-heading text-xl leading-snug font-semibold tracking-tight text-balance text-foreground md:text-2xl"
                  >
                    The whole site, managed from one place.
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    Projects, posts, testimonials, messages and the home page
                    status line are managed from here.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                    What you manage
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {modules.map(({ label, detail, icon: Icon }) => (
                      <li
                        key={label}
                        className="flex items-center gap-3 rounded-lg border border-border bg-white/[0.03] px-3 py-2.5"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-white/5 text-link">
                          <Icon aria-hidden="true" className="size-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-foreground">
                            {label}
                          </span>
                          <span className="block text-xs leading-relaxed text-muted-foreground">
                            {detail}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border bg-white/[0.03] p-3">
                  <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Access
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-foreground">
                    <ShieldCheck
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-link"
                    />
                    GitHub only
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-white/[0.03] p-3">
                  <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Indexing
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-foreground">
                    <EyeOff
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-link"
                    />
                    Not indexed
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="order-1 flex flex-col gap-8 p-6 sm:p-8 md:p-10 lg:order-2 lg:col-span-6 lg:p-12">
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-7 flex items-center justify-between gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl border border-link/25 bg-link/10 text-link">
                  <LockKeyhole aria-hidden="true" className="size-5" />
                </span>
                <span className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                  OAuth 2.0
                </span>
              </div>

              <h1 className="font-heading text-[1.75rem] leading-tight font-semibold tracking-tight text-foreground sm:text-3xl">
                Sign in to the admin area
              </h1>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Sign in with GitHub. Only the account behind this site is
                allowed.
              </p>

              {message ? (
                <p
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm leading-relaxed text-destructive"
                >
                  <AlertCircle
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  <span>{message}</span>
                </p>
              ) : null}

              <form action={adminSignIn} className="mt-7">
                <SignInSubmit />
              </form>

              <div className="mt-7 flex items-start gap-2.5 border-t border-border pt-6">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  GitHub handles the credentials. Accounts that are not on the
                  allow-list are turned away before the dashboard loads.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
              <Link
                href="/"
                className="-ml-2.5 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted/50 hover:text-foreground"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back to portfolio
              </Link>
              <span className="font-mono text-[0.625rem] tracking-[0.1em] text-muted-foreground">
                @koushik-exe
              </span>
            </div>
          </section>
        </div>
      </main>

      <footer className="px-5 pb-6 text-center sm:px-8">
        <span className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
          Koushik C · Admin area
        </span>
      </footer>
    </div>
  );
}
