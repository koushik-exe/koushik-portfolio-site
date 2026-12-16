"use client";

import {
  AlertCircle,
  ArrowUpDown,
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
  FileCode2,
  FilePenLine,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  Pencil,
  Plus,
  Rows3,
  Rss,
  Search,
  SearchX,
  Table2,
  Workflow,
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
import { deletePost, setPostPublished } from "@/lib/actions/admin";
import {
  filterPosts,
  formatPostDate,
  sortPosts,
  type PostFilter,
  type PostSort,
} from "@/lib/admin/post-list";

export type WorkspacePost = {
  id: number;
  title: string;
  slug: string;
  description: string;
  tags: string[];
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
};

type Toast = { text: string; tone: "ok" | "error" };
type View = "grid" | "list";

const STARTERS: {
  key: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { key: "sql", label: "SQL Case Study", icon: Database },
  { key: "excel", label: "Excel & Analytics", icon: Table2 },
  { key: "pipeline", label: "Data Pipeline", icon: Workflow },
  { key: "blank", label: "Blank MDX Post", icon: FileCode2 },
];

/** Platform label for the search shortcut; static, so it never re-renders. */
const subscribeToNothing = () => () => {};
const isAppleClient = () =>
  /mac|iphone|ipad|ipod/i.test(window.navigator.userAgent);
const isAppleServer = () => false;

export function PostsWorkspace({
  posts,
  children,
}: {
  posts: WorkspacePost[];
  /** Server-rendered analytics panel, shown once at least one post exists. */
  children?: ReactNode;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<PostFilter>("all");
  const [sort, setSort] = useState<PostSort>("newest");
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
      const target = event.target as HTMLElement | null;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (
        !typing &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        event.key.toLowerCase() === "n" &&
        !document.querySelector("dialog[open]")
      ) {
        event.preventDefault();
        router.push("/admin/posts/new");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [router]);

  const showToast = (text: string, tone: Toast["tone"] = "ok") => {
    setToast({ text, tone });
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const total = posts.length;
  const published = posts.filter((post) => post.published).length;
  const drafts = total - published;

  const visible = sortPosts(filterPosts(posts, query, filter), sort);

  const filters: {
    value: PostFilter;
    label: string;
    count: number;
    icon: LucideIcon;
  }[] = [
    { value: "all", label: "All", count: total, icon: Layers },
    { value: "published", label: "Published", count: published, icon: Globe },
    { value: "drafts", label: "Drafts", count: drafts, icon: FilePenLine },
  ];

  const clearFilters = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Posts
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Published posts appear on the public blog.
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          aria-keyshortcuts="N"
          title="New post (N)"
          className="inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-link px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
        >
          <Plus aria-hidden="true" className="size-4" />
          <span>New post</span>
          <kbd className="ml-0.5 rounded bg-primary-foreground/15 px-1.5 py-0.5 font-mono text-[0.6875rem]">
            N
          </kbd>
        </Link>
      </section>

      <section
        aria-label="Post statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Kpi label="Total posts" value={total} icon={FileText} />
        <Kpi
          label="Published"
          value={published}
          note={published === 0 ? "None live" : "Live on /blog"}
          icon={Globe}
          tone="success"
        />
        <Kpi
          label="Drafts"
          value={drafts}
          note="In progress"
          icon={FilePenLine}
        />
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              Public blog
            </span>
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-success/25 bg-success/10 text-success"
            >
              <Rss className="size-4" />
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full bg-success"
            />
            <span className="text-sm font-medium text-foreground">
              Live ·{" "}
              <Link
                href="/blog"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-link underline-offset-4 hover:underline"
              >
                /blog
              </Link>
            </span>
          </div>
        </div>
      </section>

      <section
        aria-label="Filter and view controls"
        className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-sm lg:flex-row lg:items-center lg:justify-between"
      >
        <div
          role="group"
          aria-label="Filter posts"
          className="flex flex-wrap items-center gap-1 sm:gap-1.5"
        >
          {filters.map((item) => {
            const active = filter === item.value;
            const Icon = item.icon;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 ${
                  active
                    ? "bg-link text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                <span>{item.label}</span>
                <span
                  className={`rounded px-1 py-0.5 font-mono text-[0.625rem] tabular-nums ${
                    active
                      ? "bg-primary-foreground/15"
                      : "bg-card text-muted-foreground"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:max-w-xl lg:flex-1 lg:justify-end">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="post-search" className="sr-only">
              Search posts
            </label>
            <input
              ref={searchRef}
              id="post-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by title, slug, or tag…"
              aria-keyshortcuts="Control+K Meta+K"
              className="h-10 w-full rounded-lg border border-border bg-background/60 pr-16 pl-9 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 items-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground sm:inline-flex">
              {shortcut}
            </kbd>
          </div>

          <div className="relative shrink-0">
            <ArrowUpDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="post-sort" className="sr-only">
              Sort posts
            </label>
            <select
              id="post-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as PostSort)}
              className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-border bg-card pr-8 pl-9 text-sm text-foreground transition-colors focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-auto"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A–Z</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex shrink-0 items-center self-start rounded-lg border border-border bg-muted/60 p-1 sm:self-auto"
          >
            <button
              type="button"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              title="Grid view"
              className={`inline-flex size-8 items-center justify-center rounded transition-colors ${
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
              className={`inline-flex size-8 items-center justify-center rounded transition-colors ${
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
      </section>

      {children}

      {posts.length === 0 ? (
        <EmptyPosts />
      ) : visible.length === 0 ? (
        <NoMatches onClear={clearFilters} />
      ) : (
        <ul
          className={`grid gap-4 ${view === "grid" ? "md:grid-cols-2" : "gap-3"}`}
        >
          {visible.map((post) => (
            <li key={post.id} className="min-w-0">
              <PostCard
                post={post}
                view={view}
                onToast={showToast}
                onRefresh={() => router.refresh()}
              />
            </li>
          ))}
          <li className={view === "grid" ? "md:col-span-2" : ""}>
            <NewPostCard />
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

const kpiTones = {
  muted: {
    tile: "border-border bg-muted text-muted-foreground",
    note: "border-border bg-muted text-muted-foreground",
  },
  success: {
    tile: "border-success/25 bg-success/10 text-success",
    note: "border-success/25 bg-success/10 text-success",
  },
} as const;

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
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg border ${styles.tile}`}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          {value}
        </span>
        {note ? (
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap ${styles.note}`}
          >
            {note}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function PostCard({
  post,
  view,
  onToast,
  onRefresh,
}: {
  post: WorkspacePost;
  view: View;
  onToast: (text: string, tone?: Toast["tone"]) => void;
  onRefresh: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const isList = view === "list";

  const togglePublished = () => {
    const formData = new FormData();
    formData.set("id", String(post.id));
    formData.set("published", String(!post.published));
    startTransition(async () => {
      const result = await setPostPublished(formData);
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

  const publishSwitch = (
    <button
      type="button"
      role="switch"
      aria-checked={post.published}
      aria-label={`Publish ${post.title}`}
      onClick={togglePublished}
      disabled={pending}
      title={post.published ? "Move to drafts" : "Publish on /blog"}
      className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-60"
    >
      <span
        aria-hidden="true"
        className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors motion-reduce:transition-none ${
          post.published ? "border-success bg-success" : "border-border bg-muted"
        }`}
      >
        <span
          className={`absolute top-0.5 size-3.5 rounded-full bg-card shadow-sm transition-[left] duration-200 motion-reduce:transition-none ${
            post.published ? "left-[1.125rem]" : "left-0.5"
          }`}
        />
      </span>
      <span>{post.published ? "Published" : "Draft"}</span>
    </button>
  );

  const date = formatPostDate(post.publishedAt ?? post.createdAt);

  const tags =
    post.tags.length > 0 ? (
      <ul className="flex flex-wrap items-center gap-1.5">
        {post.tags.slice(0, 4).map((tag) => (
          <li
            key={tag}
            className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground"
          >
            {tag}
          </li>
        ))}
        {post.tags.length > 4 ? (
          <li className="font-mono text-[0.625rem] text-muted-foreground">
            +{post.tags.length - 4}
          </li>
        ) : null}
      </ul>
    ) : null;

  const actions = (
    <div className="flex items-center gap-1.5">
      <Button asChild variant="ghost" size="sm" className="gap-1.5">
        <Link href={`/admin/posts/${post.id}/preview`}>
          <Eye aria-hidden="true" className="size-3.5" />
          Preview
        </Link>
      </Button>
      <Button asChild variant="secondary" size="sm" className="gap-1.5">
        <Link href={`/admin/posts/${post.id}/edit`}>
          <Pencil aria-hidden="true" className="size-3.5" />
          Edit
        </Link>
      </Button>
      <DeleteDialog
        id={post.id}
        itemLabel="post"
        itemName={post.title}
        action={deletePost}
        triggerClassName="gap-1.5 text-muted-foreground hover:text-destructive"
        withIcon
      />
    </div>
  );

  const liveLink = post.published ? (
    <Link
      href={`/blog/${post.slug}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${post.title} on the public blog`}
      title="Open public post"
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:text-link"
    >
      <ExternalLink aria-hidden="true" className="size-3.5" />
    </Link>
  ) : null;

  if (isList) {
    return (
      <article className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-muted-foreground/30 hover:shadow-md sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="min-w-0 truncate text-base font-semibold tracking-tight text-foreground">
              {post.title}
            </h2>
            {liveLink}
          </div>
          <p className="truncate font-mono text-xs text-muted-foreground">
            /blog/{post.slug}
          </p>
          <p className="line-clamp-1 text-sm text-muted-foreground">
            {post.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          {publishSwitch}
          <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">
            {date}
          </span>
          {actions}
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-muted-foreground/30 hover:shadow-md">
      <div className="relative flex h-20 items-center justify-between gap-3 overflow-hidden border-b border-border bg-muted/40 px-4">
        <div
          aria-hidden="true"
          className="case-dot-grid absolute inset-0 opacity-40"
        />
        <div className="relative z-10 flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md border border-border bg-card text-link">
            <FileText aria-hidden="true" className="size-3.5" />
          </span>
          <span className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground">
            MDX
          </span>
        </div>
        <span className="relative z-10 font-mono text-xs text-muted-foreground">
          {date}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-3">
          <div className="min-w-0">
            <h2 className="line-clamp-2 text-lg leading-snug font-semibold tracking-tight text-foreground">
              {post.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
              {post.description}
            </p>
          </div>
          {tags}
          <p className="truncate font-mono text-xs text-muted-foreground">
            /blog/{post.slug}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          {publishSwitch}
          <div className="flex items-center gap-2">
            {liveLink}
            {actions}
          </div>
        </div>
      </div>
    </article>
  );
}

function NewPostCard() {
  return (
    <Link
      href="/admin/posts/new"
      className="group flex items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/30 p-6 text-muted-foreground transition-colors hover:border-link/50 hover:bg-accent/40 hover:text-link"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card shadow-sm transition-colors group-hover:border-link/40">
        <Plus aria-hidden="true" className="size-4" />
      </span>
      <span className="text-left">
        <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-link">
          New post
        </span>
        <span className="block text-xs">
          Start a write-up, case study or analysis note
        </span>
      </span>
    </Link>
  );
}

function EmptyPosts() {
  return (
    <section
      aria-label="Empty state"
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="case-dot-grid border-b border-border px-6 py-10">
        <div
          aria-hidden="true"
          className="mx-auto w-full max-w-2xl space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-full bg-link" />
              <span className="h-3 w-36 rounded bg-muted-foreground/20" />
            </div>
            <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[0.625rem] text-link">
              MDX
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-background p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[0.625rem] font-medium text-muted-foreground">
                    DataTable
                  </span>
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.5625rem] text-muted-foreground">
                    12 rows
                  </span>
                </div>
                <Table2 className="size-3.5 text-muted-foreground" />
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-2 w-full rounded bg-muted-foreground/20" />
                <div className="h-2 w-4/5 rounded bg-muted-foreground/15" />
                <div className="h-2 w-5/6 rounded bg-muted-foreground/15" />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-border bg-background p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[0.625rem] font-medium text-muted-foreground">
                    BarChart
                  </span>
                  <span className="rounded bg-accent px-1.5 py-0.5 font-mono text-[0.5625rem] text-link">
                    +24%
                  </span>
                </div>
                <span className="text-link">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-3.5"
                  >
                    <line x1="12" x2="12" y1="20" y2="10" />
                    <line x1="18" x2="18" y1="20" y2="4" />
                    <line x1="6" x2="6" y1="20" y2="16" />
                  </svg>
                </span>
              </div>
              <div className="mt-2 flex h-10 items-end gap-1.5 pt-2">
                <div className="h-4 w-1/4 rounded-t bg-link/20" />
                <div className="h-7 w-1/4 rounded-t bg-link/40" />
                <div className="h-9 w-1/4 rounded-t bg-link" />
                <div className="h-5 w-1/4 rounded-t bg-link/30" />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-border bg-background p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[0.625rem] font-medium text-muted-foreground">
                    LineChart
                  </span>
                  <span className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.5625rem] text-success">
                    99.8%
                  </span>
                </div>
                <span className="text-success">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3.5"
                  >
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                  </svg>
                </span>
              </div>
              <div className="mt-2 flex h-10 items-center pt-2">
                <div className="relative h-0.5 w-full bg-border">
                  <span className="absolute -top-[3px] left-1/4 size-2 rounded-full bg-success ring-2 ring-card" />
                  <span className="absolute -top-[3px] left-2/3 size-2 rounded-full bg-success ring-2 ring-card" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
          Illustration · sample components, not live data
        </p>
      </div>

      <div className="mx-auto max-w-xl space-y-5 px-6 py-10 text-center">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            No posts yet
          </h2>
          <p className="text-sm text-muted-foreground">
            Create the first one when a write-up is ready.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {STARTERS.map((starter) => {
            const Icon = starter.icon;
            return (
              <Link
                key={starter.key}
                href={`/admin/posts/new?template=${starter.key}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 text-xs font-medium text-muted-foreground transition-all duration-200 hover:border-link/50 hover:bg-card hover:text-link hover:shadow-sm motion-safe:hover:-translate-y-0.5"
              >
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                <span>{starter.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="pt-2">
          <Link
            href="/admin/posts/new"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-link px-5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Create first post
          </Link>
        </div>
      </div>
    </section>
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
        No matching posts
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Try another title, slug or tag, or clear the filters.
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
