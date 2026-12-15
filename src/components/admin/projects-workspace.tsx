"use client";

import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileClock,
  FolderOpen,
  Globe,
  LayoutGrid,
  Pencil,
  Plus,
  Rows3,
  Search,
  SearchX,
  Star,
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
} from "react";

import { DeleteDialog } from "@/components/admin/delete-dialog";
import { ProjectMiniature } from "@/components/admin/project-miniature";
import { Button } from "@/components/ui/button";
import {
  deleteProject,
  moveProject,
  setProjectFeatured,
  setProjectPublished,
  type AdminActionResult,
} from "@/lib/actions/admin";
import {
  filterProjects,
  sortProjects,
  type ProjectFilter,
  type WorkspaceProject,
} from "@/lib/admin/project-list";

type Toast = { text: string; tone: "ok" | "error" };
type View = "grid" | "list";
type Busy = "publish" | "feature" | "move" | null;

/** Platform label for the search shortcut; static, so it never re-renders. */
const subscribeToNothing = () => () => {};
const isAppleClient = () =>
  /mac|iphone|ipad|ipod/i.test(window.navigator.userAgent);
const isAppleServer = () => false;

const kpiTones = {
  muted: {
    tile: "border-border bg-muted text-muted-foreground",
    note: "border-border bg-muted text-muted-foreground",
  },
  success: {
    tile: "border-success/25 bg-success/10 text-success",
    note: "border-success/25 bg-success/10 text-success",
  },
  link: {
    tile: "border-link/25 bg-link/10 text-link",
    note: "border-link/25 bg-link/10 text-link",
  },
} as const;

export function ProjectsWorkspace({
  projects,
}: {
  projects: WorkspaceProject[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [ascending, setAscending] = useState(true);
  const [view, setView] = useState<View>("grid");
  const [toast, setToast] = useState<Toast | null>(null);
  const isApple = useSyncExternalStore(
    subscribeToNothing,
    isAppleClient,
    isAppleServer,
  );
  const shortcut = isApple ? "⌘K" : "Ctrl K";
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

  const total = projects.length;
  const published = projects.filter((project) => project.published).length;
  const featured = projects.filter((project) => project.featured).length;
  const drafts = total - published;
  const livePct = total === 0 ? 0 : Math.round((published / total) * 100);

  const visible = sortProjects(
    filterProjects(projects, query, filter),
    ascending,
  );
  const reorderEnabled = filter === "all" && query.trim() === "";

  const filters: { value: ProjectFilter; label: string; count: number }[] = [
    { value: "all", label: "All", count: total },
    { value: "published", label: "Published", count: published },
    { value: "featured", label: "Featured", count: featured },
  ];

  const clearFilters = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <div className="mt-6 space-y-6">
      <section
        aria-label="Projects overview"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        <Kpi label="Total projects" value={total} icon={FolderOpen} />
        <Kpi
          label="Published"
          value={published}
          note={total === 0 ? "None yet" : `${livePct}% live`}
          icon={Globe}
          tone="success"
        />
        <Kpi
          label="Featured"
          value={featured}
          note="Highlighted"
          icon={Star}
          tone="link"
        />
        <Kpi
          label="Drafts"
          value={drafts}
          note="Not public"
          icon={FileClock}
          tone="muted"
        />
      </section>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-2.5 shadow-sm lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Filter projects"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-muted/60 p-1"
        >
          {filters.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors sm:gap-2 sm:px-3 ${
                  active
                    ? "bg-link text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                {item.value === "featured" ? (
                  <Star
                    aria-hidden="true"
                    className={`size-3.5 ${active ? "" : "text-link"}`}
                  />
                ) : null}
                <span>{item.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[0.625rem] tabular-nums ${
                    active
                      ? "bg-white/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          <div className="relative w-full sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              ref={searchRef}
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects…"
              aria-keyshortcuts="Control+K Meta+K"
              className="h-9 w-full rounded-lg border border-border bg-background/60 pr-16 pl-9 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 items-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground sm:inline-flex">
              {shortcut}
            </kbd>
          </div>

          <button
            type="button"
            onClick={() => setAscending((value) => !value)}
            aria-label={`Sort by order ${ascending ? "descending" : "ascending"}`}
            title="Toggle sort order"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowUpDown aria-hidden="true" className="size-4" />
            <span className="font-mono">Order: {ascending ? "Asc" : "Desc"}</span>
          </button>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex shrink-0 items-center rounded-lg border border-border bg-muted/60 p-1"
          >
            <button
              type="button"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              title="Grid view"
              className={`inline-flex size-7 items-center justify-center rounded transition-colors ${
                view === "grid"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid aria-hidden="true" className="size-4" />
              <span className="sr-only">Grid view</span>
            </button>
            <button
              type="button"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
              title="List view"
              className={`inline-flex size-7 items-center justify-center rounded transition-colors ${
                view === "list"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Rows3 aria-hidden="true" className="size-4" />
              <span className="sr-only">List view</span>
            </button>
          </div>
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyProjects />
      ) : visible.length === 0 ? (
        <NoMatches onClear={clearFilters} />
      ) : (
        <ul
          className={`grid gap-4 ${view === "grid" ? "md:grid-cols-2" : "gap-3"}`}
        >
          {visible.map((project, index) => (
            <li key={project.id} className="min-w-0">
              <ProjectCard
                project={project}
                view={view}
                ascending={ascending}
                canMoveUp={index > 0}
                canMoveDown={index < visible.length - 1}
                reorderEnabled={reorderEnabled}
                onToast={showToast}
                onRefresh={() => router.refresh()}
              />
            </li>
          ))}
          <li className={view === "grid" ? "md:col-span-2" : ""}>
            <NewProjectCard />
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

function Kpi({
  label,
  value,
  note,
  icon: Icon,
  tone = "muted",
}: {
  label: string;
  value: number;
  note?: string;
  icon: LucideIcon;
  tone?: keyof typeof kpiTones;
}) {
  const styles = kpiTones[tone];
  return (
    <div className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-card p-3.5 shadow-sm lg:p-4">
      <div className="min-w-0">
        <p className="text-[0.6875rem] font-medium text-muted-foreground lg:text-xs">
          {label}
        </p>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <p className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {value}
          </p>
          {note ? (
            <span
              className={`rounded-md border px-1.5 py-0.5 text-[0.625rem] font-medium whitespace-nowrap lg:text-[0.6875rem] ${styles.note}`}
            >
              {note}
            </span>
          ) : null}
        </div>
      </div>
      <span
        aria-hidden="true"
        className={`flex size-8 shrink-0 items-center justify-center rounded-lg border lg:size-9 ${styles.tile}`}
      >
        <Icon className="size-4" />
      </span>
    </div>
  );
}

function ProjectCard({
  project,
  view,
  ascending,
  canMoveUp,
  canMoveDown,
  reorderEnabled,
  onToast,
  onRefresh,
}: {
  project: WorkspaceProject;
  view: View;
  ascending: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  reorderEnabled: boolean;
  onToast: (text: string, tone?: Toast["tone"]) => void;
  onRefresh: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [busy, setBusy] = useState<Busy>(null);
  const isList = view === "list";

  const run = (
    kind: Exclude<Busy, null>,
    action: (formData: FormData) => Promise<AdminActionResult>,
    formData: FormData,
  ) => {
    setBusy(kind);
    startTransition(async () => {
      const result = await action(formData);
      setBusy(null);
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

  const togglePublished = () => {
    const formData = new FormData();
    formData.set("id", String(project.id));
    formData.set("published", String(!project.published));
    run("publish", setProjectPublished, formData);
  };

  const toggleFeatured = () => {
    const formData = new FormData();
    formData.set("id", String(project.id));
    formData.set("featured", String(!project.featured));
    run("feature", setProjectFeatured, formData);
  };

  const move = (visual: "up" | "down") => {
    const direction =
      visual === "up"
        ? ascending
          ? "up"
          : "down"
        : ascending
          ? "down"
          : "up";
    const formData = new FormData();
    formData.set("id", String(project.id));
    formData.set("direction", direction);
    run("move", moveProject, formData);
  };

  const copySlug = async () => {
    const slug = `/projects/${project.slug}`;
    if (!navigator.clipboard) {
      onToast("Copying is not available in this browser.", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(slug);
      onToast("Slug copied.");
    } catch {
      onToast("Could not copy the slug.", "error");
    }
  };

  const stateToggles = (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        aria-pressed={project.published}
        aria-busy={busy === "publish"}
        onClick={togglePublished}
        disabled={pending}
        className={`inline-flex h-8 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium transition-colors disabled:opacity-60 ${
          project.published
            ? "border-success/30 bg-success/5 text-foreground"
            : "border-border bg-muted/40 text-muted-foreground"
        }`}
      >
        <span className="relative flex size-2">
          {project.published ? (
            <span className="absolute inline-flex size-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
          ) : null}
          <span
            className={`relative inline-flex size-2 rounded-full ${
              project.published ? "bg-success" : "bg-muted-foreground/50"
            }`}
          />
        </span>
        <span>{project.published ? "Published" : "Draft"}</span>
        <span
          className={`relative h-4 w-7 rounded-full transition-colors ${
            project.published ? "bg-success" : "bg-border"
          }`}
        >
          <span
            className={`absolute top-0.5 size-3 rounded-full bg-background shadow-sm transition-[left] duration-200 ${
              project.published ? "left-3.5" : "left-0.5"
            }`}
          />
        </span>
      </button>

      <button
        type="button"
        aria-pressed={project.featured}
        aria-busy={busy === "feature"}
        onClick={toggleFeatured}
        disabled={pending}
        className={`inline-flex h-8 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium transition-colors disabled:opacity-60 ${
          project.featured
            ? "border-link/30 bg-accent text-foreground"
            : "border-border bg-muted/40 text-muted-foreground"
        }`}
      >
        <Star
          aria-hidden="true"
          className={`size-3.5 ${
            project.featured ? "fill-current text-link" : ""
          }`}
        />
        <span>Featured</span>
        <span
          className={`relative h-4 w-7 rounded-full transition-colors ${
            project.featured ? "bg-link" : "bg-border"
          }`}
        >
          <span
            className={`absolute top-0.5 size-3 rounded-full bg-background shadow-sm transition-[left] duration-200 ${
              project.featured ? "left-3.5" : "left-0.5"
            }`}
          />
        </span>
      </button>
    </div>
  );

  const orderStepper = (
    <div className="ml-auto inline-flex shrink-0 items-center rounded-lg border border-border bg-muted/50 p-0.5">
      <button
        type="button"
        onClick={() => move("up")}
        disabled={pending || !reorderEnabled || !canMoveUp}
        aria-label={`Move ${project.title} up`}
        title={
          reorderEnabled ? "Move up" : "Clear the search and filters to reorder"
        }
        className="inline-flex size-7 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-card hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
      >
        <ArrowUp aria-hidden="true" className="size-3.5" />
      </button>
      <span
        aria-busy={busy === "move"}
        className="px-1.5 font-mono text-[0.6875rem] font-medium text-foreground tabular-nums"
      >
        Order {project.sortOrder}
      </span>
      <button
        type="button"
        onClick={() => move("down")}
        disabled={pending || !reorderEnabled || !canMoveDown}
        aria-label={`Move ${project.title} down`}
        title={
          reorderEnabled ? "Move down" : "Clear the search and filters to reorder"
        }
        className="inline-flex size-7 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-card hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
      >
        <ArrowDown aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );

  const livePill = (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card/90 px-2 py-0.5 text-[0.6875rem] font-medium shadow-sm ${
        project.published ? "text-foreground" : "text-muted-foreground"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          project.published ? "bg-success" : "bg-muted-foreground/50"
        }`}
      />
      {project.published ? "Live" : "Draft"}
    </span>
  );

  const externalLink = project.published ? (
    <Link
      href={`/projects/${project.slug}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} on the public site`}
      title="Open public page"
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:text-link"
    >
      <ExternalLink aria-hidden="true" className="size-3.5" />
    </Link>
  ) : null;

  const slugChip = (
    <div className="inline-flex max-w-full items-center gap-1 rounded-md border border-border bg-muted/50 px-2.5 py-1">
      <span className="truncate font-mono text-xs text-muted-foreground">
        <span className="hidden sm:inline">/projects/</span>
        {project.slug}
      </span>
      <button
        type="button"
        onClick={copySlug}
        aria-label={`Copy slug for ${project.title}`}
        title="Copy slug"
        className="shrink-0 rounded p-0.5 text-muted-foreground transition-colors hover:text-link"
      >
        <Copy aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );

  const meta = (
    <p className="truncate text-xs text-muted-foreground">
      {project.status}
      {project.tools.length > 0 ? ` · ${project.tools.join(", ")}` : ""}
    </p>
  );

  const actions = (
    <div className="flex items-center gap-2">
      {isList ? externalLink : null}
      <Button asChild variant="secondary" size="sm" className="gap-1.5">
        <Link href={`/admin/projects/${project.id}/edit`}>
          <Pencil aria-hidden="true" className="size-3.5" />
          Edit
        </Link>
      </Button>
      <DeleteDialog
        id={project.id}
        itemLabel="project"
        itemName={project.title}
        action={deleteProject}
        triggerClassName="gap-1.5 text-muted-foreground hover:text-destructive"
        withIcon
      />
    </div>
  );

  if (isList) {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-muted-foreground/30 hover:shadow-md sm:flex-row">
        <div className="relative flex h-24 shrink-0 items-center justify-center overflow-hidden border-b border-border bg-muted/40 px-3 py-2 sm:h-auto sm:w-64 sm:border-r sm:border-b-0">
          <div
            aria-hidden="true"
            className="case-dot-grid absolute inset-0 opacity-40"
          />
          <div className="relative z-10 origin-center scale-75">
            <ProjectMiniature slug={project.slug} />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:gap-3.5 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <h2 className="min-w-0 truncate text-base leading-snug font-semibold tracking-tight text-foreground">
                {project.title}
              </h2>
              {livePill}
            </div>
            {orderStepper}
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
            {slugChip}
            {meta}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {stateToggles}
            {actions}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-[box-shadow,border-color,transform] duration-200 hover:border-muted-foreground/30 hover:shadow-md motion-safe:hover:-translate-y-0.5">
      <div className="relative flex h-28 items-center justify-between gap-3 overflow-hidden border-b border-border bg-muted/40 px-4 py-3">
        <div
          aria-hidden="true"
          className="case-dot-grid absolute inset-0 opacity-40"
        />
        <ProjectMiniature slug={project.slug} />
        <div className="relative z-10 flex shrink-0 flex-col items-end gap-2">
          {livePill}
          {externalLink}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div className="space-y-4">
          <div className="min-w-0">
            <h2 className="line-clamp-2 text-lg leading-snug font-semibold tracking-tight text-foreground">
              {project.title}
            </h2>
            <div className="mt-1.5">{slugChip}</div>
            <div className="mt-2">{meta}</div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            {stateToggles}
            {orderStepper}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
          {actions}
        </div>
      </div>
    </article>
  );
}

function NewProjectCard() {
  return (
    <Link
      href="/admin/projects/new"
      className="group flex items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/30 p-6 text-muted-foreground transition-colors hover:border-link/50 hover:bg-accent/40 hover:text-link"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card shadow-sm transition-colors group-hover:border-link/40">
        <Plus aria-hidden="true" className="size-4" />
      </span>
      <span className="text-left">
        <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-link">
          New project
        </span>
        <span className="block text-xs">
          Create a new case study or portfolio entry
        </span>
      </span>
    </Link>
  );
}

function EmptyProjects() {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
      <FolderOpen
        aria-hidden="true"
        className="mx-auto size-8 text-muted-foreground"
      />
      <p className="mt-3 text-sm font-medium text-foreground">No projects yet</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Create the first one to fill the public projects page.
      </p>
      <Link
        href="/admin/projects/new"
        className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-link px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
      >
        <Plus aria-hidden="true" className="size-4" />
        New project
      </Link>
    </div>
  );
}

function NoMatches({ onClear }: { onClear: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card px-6 py-14 text-center">
      <SearchX
        aria-hidden="true"
        className="mx-auto size-8 text-muted-foreground/70"
      />
      <p className="mt-3 text-sm font-medium text-foreground">
        No matching projects
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Try another name or slug, or clear the filters.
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
