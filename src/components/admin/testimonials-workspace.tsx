"use client";

import {
  AlertCircle,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Globe,
  Pencil,
  Plus,
  Quote,
  Search,
  SearchX,
  ShieldAlert,
  ShieldQuestion,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type ReactNode,
} from "react";

import { DeleteDialog } from "@/components/admin/delete-dialog";
import { Button } from "@/components/ui/button";
import {
  deleteTestimonial,
  setTestimonialPublished,
} from "@/lib/actions/admin";
import {
  emptyStateCopy,
  filterTestimonials,
  initialsFor,
  isTestimonialLive,
  sortTestimonials,
  summarizeTestimonials,
  type TestimonialFilter,
  type TestimonialSort,
} from "@/lib/admin/testimonial-list";

export type WorkspaceTestimonial = {
  id: number;
  quote: string;
  name: string;
  consent: boolean;
  published: boolean;
  /** ISO timestamp, used for newest/oldest sorting. */
  createdAt: string;
};

type Toast = { text: string; tone: "ok" | "error" };
type PreviewMode = "empty" | "sample";

const SORT_LABELS: Record<TestimonialSort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
  name: "Name A\u2013Z",
};

const kpiTones = {
  link: "border-link/25 bg-link/10 text-link",
  success: "border-success/25 bg-success/10 text-success",
  muted: "border-border bg-muted text-muted-foreground",
} as const;

/** Platform label for the search shortcut; static, so it never re-renders. */
const subscribeToNothing = () => () => {};
const isAppleClient = () =>
  /mac|iphone|ipad|ipod/i.test(window.navigator.userAgent);
const isAppleServer = () => false;

export function TestimonialsWorkspace({
  testimonials,
}: {
  testimonials: WorkspaceTestimonial[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<TestimonialFilter>("all");
  const [sort, setSort] = useState<TestimonialSort>("newest");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("empty");
  const [samplePublished, setSamplePublished] = useState(true);
  const [toast, setToast] = useState<Toast | null>(null);
  const isApple = useSyncExternalStore(
    subscribeToNothing,
    isAppleClient,
    isAppleServer,
  );
  const shortcut = isApple ? "\u2318K" : "Ctrl K";
  const searchRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = (text: string, tone: Toast["tone"] = "ok") => {
    setToast({ text, tone });
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const { total, published, pending, publicLive } =
    summarizeTestimonials(testimonials);
  const pendingWithoutConsent = testimonials.filter(
    (item) => !isTestimonialLive(item) && !item.consent,
  ).length;
  const totalPct = total === 0 ? 0 : 100;
  const publishedPct = total === 0 ? 0 : (published / total) * 100;
  const pendingPct = total === 0 ? 0 : (pending / total) * 100;

  const visible = sortTestimonials(
    filterTestimonials(testimonials, query, filter),
    sort,
  );

  const filters: { value: TestimonialFilter; label: string; count: number }[] =
    [
      { value: "all", label: "All", count: total },
      { value: "published", label: "Published", count: published },
      { value: "pending", label: "Pending Consent", count: pending },
    ];

  const emptyCopy = emptyStateCopy(query, filter, SORT_LABELS[sort]);

  const clearFilters = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <div className="mx-auto w-full max-w-content space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Testimonials
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            The public page stays hidden until one is published with consent.
          </p>
        </div>
        <Link
          href="/admin/testimonials/new"
          className="inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-link px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
        >
          <Plus aria-hidden="true" className="size-4" />
          <span>New testimonial</span>
        </Link>
      </section>

      <section
        aria-label="Testimonials key metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <KpiCard
          label="Total Testimonials"
          icon={Quote}
          tone="link"
          barTone="bg-link"
          barPct={totalPct}
        >
          <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {total}
          </span>
          <span className="text-[0.6875rem] font-medium text-muted-foreground">
            All entries
          </span>
        </KpiCard>

        <KpiCard
          label="Published"
          icon={Globe}
          tone="success"
          barTone="bg-success"
          barPct={publishedPct}
        >
          <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {published}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap text-success">
            <BadgeCheck aria-hidden="true" className="size-3.5 shrink-0" />
            With consent
          </span>
        </KpiCard>

        <KpiCard
          label="Pending Consent"
          icon={ShieldQuestion}
          tone="link"
          barTone="bg-link"
          barPct={pendingPct}
        >
          <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {pending}
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap text-muted-foreground">
            {pendingWithoutConsent > 0 ? "Needs consent" : "Drafts"}
          </span>
        </KpiCard>

        <KpiCard
          label="Public Page"
          icon={publicLive ? Eye : EyeOff}
          tone="muted"
          barTone={publicLive ? "bg-success" : "bg-destructive/35"}
          barPct={100}
        >
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${
                publicLive
                  ? "bg-success"
                  : "bg-destructive motion-safe:animate-pulse"
              }`}
            />
            <span className="text-base font-semibold tracking-tight whitespace-nowrap text-foreground">
              {publicLive ? "Live" : "Hidden"}
            </span>
          </span>
          {publicLive ? (
            <Link
              href="/testimonials"
              target="_blank"
              rel="noreferrer"
              className="rounded border border-border bg-muted/60 px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground transition-colors hover:border-link/40 hover:text-link"
            >
              /testimonials
            </Link>
          ) : (
            <span className="rounded border border-border bg-muted/60 px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground">
              /testimonials
            </span>
          )}
        </KpiCard>
      </section>

      <section
        aria-label="Filter and search testimonials"
        className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-sm lg:flex-row lg:items-center lg:justify-between"
      >
        <div
          role="group"
          aria-label="Filter testimonials by status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {filters.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                  active
                    ? "bg-link text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono text-[0.6875rem] tabular-nums ${
                    active ? "opacity-85" : "opacity-80"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="testimonial-search" className="sr-only">
              Filter testimonials by name or quote
            </label>
            <input
              ref={searchRef}
              id="testimonial-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by name or quote..."
              aria-keyshortcuts="Control+K Meta+K"
              className="h-9 w-full rounded-lg border border-border bg-background/60 pr-16 pl-9 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 items-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground sm:inline-flex">
              {shortcut}
            </kbd>
          </div>

          <div className="relative w-full sm:w-auto">
            <label htmlFor="testimonial-sort" className="sr-only">
              Sort testimonials
            </label>
            <select
              id="testimonial-sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as TestimonialSort)
              }
              className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-border bg-card pr-8 pl-3 text-sm text-foreground transition-colors focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-auto"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="name">Name A&ndash;Z</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
      </section>

      <p role="status" aria-live="polite" className="sr-only">
        {total === 0
          ? "No testimonials yet."
          : `Showing ${visible.length} of ${total} testimonials.`}
      </p>

      {total === 0 ? (
        <section
          aria-label="Empty state"
          className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
        >
          <div className="case-dot-grid border-b border-border bg-muted/40 px-4 py-8 sm:px-6">
            <div className="flex flex-col items-center gap-6">
              <div
                role="group"
                aria-label="Preview mode"
                className="inline-flex items-center rounded-lg border border-border bg-card p-1 shadow-sm"
              >
                <button
                  type="button"
                  aria-pressed={previewMode === "empty"}
                  onClick={() => setPreviewMode("empty")}
                  className={`inline-flex min-h-9 items-center rounded-md px-3 text-xs font-medium transition-colors ${
                    previewMode === "empty"
                      ? "bg-link text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Empty State
                </button>
                <button
                  type="button"
                  aria-pressed={previewMode === "sample"}
                  onClick={() => setPreviewMode("sample")}
                  className={`inline-flex min-h-9 items-center rounded-md px-3 text-xs font-medium transition-colors ${
                    previewMode === "sample"
                      ? "bg-link text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Preview Sample
                </button>
              </div>

              {previewMode === "empty" ? (
                <EmptyWireframeCard />
              ) : (
                <SamplePreviewCard
                  published={samplePublished}
                  onToggle={() => setSamplePublished((value) => !value)}
                />
              )}

              {previewMode === "sample" ? (
                <p className="text-center font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                  Illustration &middot; sample layout, not a real testimonial or
                  live data
                </p>
              ) : null}
            </div>
          </div>

          <div className="mx-auto max-w-md space-y-4 px-6 py-10 text-center">
            <div className="space-y-1.5">
              <h2
                id="empty-state-title"
                className="font-heading text-lg font-semibold tracking-tight text-foreground"
              >
                {emptyCopy.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {emptyCopy.subtitle}
              </p>
            </div>
            <div className="pt-1">
              <Link
                href="/admin/testimonials/new"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-link px-5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
              >
                <Plus aria-hidden="true" className="size-4" />
                Add first testimonial
              </Link>
            </div>
          </div>
        </section>
      ) : visible.length === 0 ? (
        <NoMatches onClear={clearFilters} />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {visible.map((testimonial) => (
            <li key={testimonial.id} className="min-w-0">
              <TestimonialCard
                testimonial={testimonial}
                onToast={showToast}
                onRefresh={() => router.refresh()}
              />
            </li>
          ))}
          <li className="md:col-span-2">
            <NewTestimonialCard />
          </li>
        </ul>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-xs font-medium text-card-foreground shadow-lg transition-opacity duration-200 ${
          toast ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {toast?.tone === "error" ? (
          <AlertCircle aria-hidden="true" className="size-4 text-destructive" />
        ) : (
          <CheckCircle2 aria-hidden="true" className="size-4 text-success" />
        )}
        <span>{toast?.text ?? ""}</span>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  icon: Icon,
  tone,
  barTone,
  barPct,
  children,
}: {
  label: string;
  icon: LucideIcon;
  tone: keyof typeof kpiTones;
  barTone: string;
  barPct: number;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-[box-shadow,transform] duration-200 hover:shadow-md motion-safe:hover:-translate-y-0.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg border ${kpiTones[tone]}`}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className={`h-full rounded-full ${barTone} transition-[width] duration-300 motion-reduce:transition-none`}
            style={{ width: `${barPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function EmptyWireframeCard() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex size-8 items-center justify-center rounded-lg border border-link/20 bg-link/10 text-link">
          <Quote className="size-4" />
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-success">
          <BadgeCheck className="size-3.5" />
          Consent Verified
        </span>
      </div>
      <div className="space-y-2">
        <div className="h-2.5 w-full rounded-full bg-muted" />
        <div className="h-2.5 w-11/12 rounded-full bg-muted" />
        <div className="h-2.5 w-3/4 rounded-full bg-muted" />
      </div>
      <div className="flex items-center gap-3 border-t border-border pt-3">
        <div className="size-8 shrink-0 rounded-full bg-muted" />
        <div className="flex-1 space-y-1.5">
          <div className="h-2.5 w-28 max-w-full rounded-full bg-muted" />
          <div className="h-2 w-20 max-w-full rounded-full bg-muted/80" />
        </div>
      </div>
    </div>
  );
}

function SamplePreviewCard({
  published,
  onToggle,
}: {
  published: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-link/20 bg-link/10 text-link"
        >
          <Quote className="size-4" />
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-success">
          <BadgeCheck aria-hidden="true" className="size-3.5 shrink-0" />
          Consent Verified
        </span>
      </div>
      <p className="text-sm leading-relaxed text-foreground">
        &ldquo;Sample preview only. A real, consented quote will appear in this
        card once it is published.&rdquo;
      </p>
      <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-link/30 bg-link/15 text-xs font-bold text-link"
          >
            SN
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm leading-tight font-medium text-foreground">
              Sample name
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Role, company
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={published}
          onClick={onToggle}
          aria-label="Toggle sample publish state (preview only)"
          className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[0.6875rem] font-semibold transition-colors ${
            published
              ? "border-success/25 bg-success/10 text-success"
              : "border-border bg-muted text-muted-foreground"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${
              published ? "bg-success" : "bg-muted-foreground/60"
            }`}
          />
          <span>{published ? "Published" : "Draft"}</span>
        </button>
      </div>
    </div>
  );
}

function TestimonialCard({
  testimonial,
  onToast,
  onRefresh,
}: {
  testimonial: WorkspaceTestimonial;
  onToast: (text: string, tone?: Toast["tone"]) => void;
  onRefresh: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const live = isTestimonialLive(testimonial);
  const initials = initialsFor(testimonial.name);
  const stateLine = live
    ? "Live on /testimonials"
    : testimonial.published && !testimonial.consent
      ? "Published, waiting for consent"
      : testimonial.consent
        ? "Draft, consent given"
        : "Draft, no consent";

  const togglePublished = () => {
    const formData = new FormData();
    formData.set("id", String(testimonial.id));
    formData.set("published", String(!testimonial.published));
    startTransition(async () => {
      const result = await setTestimonialPublished(formData);
      if (result.status === "error") {
        onToast(result.message, "error");
        return;
      }
      if (result.status === "invalid") {
        onToast("That change was rejected.", "error");
        return;
      }
      onToast(result.message);
      onRefresh();
    });
  };

  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-muted-foreground/30 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-link/20 bg-link/10 text-link"
        >
          <Quote className="size-4" />
        </span>
        {testimonial.consent ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-success">
            <BadgeCheck aria-hidden="true" className="size-3.5 shrink-0" />
            Consent Verified
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-warning/25 bg-warning/10 px-2.5 py-0.5 text-[0.6875rem] font-medium text-warning">
            <ShieldAlert aria-hidden="true" className="size-3.5 shrink-0" />
            No consent yet
          </span>
        )}
      </div>

      <blockquote className="text-sm leading-relaxed text-pretty text-foreground">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="mt-auto space-y-3 border-t border-border pt-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-link/30 bg-link/15 text-xs font-bold text-link"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm leading-tight font-medium text-foreground">
                {testimonial.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {stateLine}
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={testimonial.published}
            aria-label={`Publish testimonial from ${testimonial.name}`}
            disabled={pending}
            onClick={togglePublished}
            title={
              testimonial.published
                ? "Move to drafts"
                : "Publish (needs consent to show on /testimonials)"
            }
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[0.6875rem] font-semibold transition-colors disabled:opacity-60 ${
              testimonial.published
                ? "border-success/25 bg-success/10 text-success"
                : "border-border bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                testimonial.published ? "bg-success" : "bg-muted-foreground/60"
              }`}
            />
            <span>{testimonial.published ? "Published" : "Draft"}</span>
          </button>
        </div>

        <div className="flex items-center justify-end gap-1.5">
          <Button asChild variant="secondary" size="sm" className="gap-1.5">
            <Link href={`/admin/testimonials/${testimonial.id}/edit`}>
              <Pencil aria-hidden="true" className="size-3.5" />
              Edit
            </Link>
          </Button>
          <DeleteDialog
            id={testimonial.id}
            itemLabel="testimonial"
            itemName={`${testimonial.name}'s quote`}
            action={deleteTestimonial}
            triggerClassName="gap-1.5 text-muted-foreground hover:text-destructive"
            withIcon
          />
        </div>
      </div>
    </article>
  );
}

function NewTestimonialCard() {
  return (
    <Link
      href="/admin/testimonials/new"
      className="group flex items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/30 p-6 text-muted-foreground transition-colors hover:border-link/50 hover:bg-accent/40 hover:text-link"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card shadow-sm transition-colors group-hover:border-link/40">
        <Plus aria-hidden="true" className="size-4" />
      </span>
      <span className="text-left">
        <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-link">
          New testimonial
        </span>
        <span className="block text-xs">
          Add one only when a real quote and consent exist
        </span>
      </span>
    </Link>
  );
}

function NoMatches({ onClear }: { onClear: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card px-6 py-14 text-center shadow-sm">
      <SearchX
        aria-hidden="true"
        className="mx-auto size-8 text-muted-foreground/70"
      />
      <p className="mt-3 text-sm font-medium text-foreground">
        No matching testimonials
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Try another name or phrase, or clear the filters.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        Clear search and filters
      </button>
    </div>
  );
}
