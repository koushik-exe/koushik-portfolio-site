"use client";

import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Eye,
  Globe,
  Inbox,
  Mail,
  MailOpen,
  MailWarning,
  Search,
  Send,
  SquarePen,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type ReactNode,
} from "react";

import { DeleteDialog } from "@/components/admin/delete-dialog";
import {
  deleteMessage,
  sendMessageReply,
  setMessageRead,
} from "@/lib/actions/admin";
import {
  emptyStateCopy,
  filterMessages,
  formatMessageDate,
  initialsForName,
  messagesToCsv,
  sortMessages,
  subjectFor,
  summarizeMessages,
  type ListableMessage,
  type MessageFilter,
  type MessageSort,
} from "@/lib/admin/message-list";

export type WorkspaceMessage = ListableMessage;

type Toast = { text: string; tone: "ok" | "error" };
type PreviewMode = "empty" | "sample";
type ReplyDraft = { id: number | null; body: string };

const SORT_LABELS: Record<MessageSort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
};

const kpiTones = {
  link: "border-link/20 bg-link/10 text-link",
  warning: "border-warning/25 bg-warning/10 text-warning",
  success: "border-success/25 bg-success/10 text-success",
  muted: "border-border bg-muted text-muted-foreground",
} as const;

/**
 * Synthetic inquiries for the illustration-only "Preview Sample" mode. They
 * stay inside the client bundle, never touch the Message table, and are
 * labelled as sample data in the UI (DESIGN 1.3.1 rank 2).
 */
const SAMPLE_MESSAGES: WorkspaceMessage[] = [
  {
    id: -1,
    name: "Sample recruiter",
    email: "recruiter@example.com",
    subject: "Entry-level Data Analyst role",
    message:
      "Hi Koushik,\n\nWe reviewed your SQL and Excel portfolio projects and would like to schedule a brief introductory call about an entry-level data analyst opening on our reporting team.\n\nWould a 20-minute conversation this week work for you?",
    read: false,
    createdAt: "2026-12-17T09:15:00.000Z",
  },
  {
    id: -2,
    name: "Sample hiring manager",
    email: "hiring@example.com",
    subject: "Excel reporting workbook walkthrough",
    message:
      "Hello Koushik,\n\nYour Excel and Python practice work caught our attention. We would like to understand how you approach cleaning a messy dataset and presenting the result in a clear weekly report.\n\nLet us know your availability for a short chat.",
    read: false,
    createdAt: "2026-12-17T07:10:00.000Z",
  },
  {
    id: -3,
    name: "Sample coordinator",
    email: "coordinator@example.com",
    subject: "Career fair follow-up",
    message:
      "Hi Koushik,\n\nThank you for stopping by our booth. We are sharing the entry-level analyst applications with the hiring team and will follow up if there is a fit.\n\nBest regards.",
    read: true,
    createdAt: "2026-12-16T12:30:00.000Z",
  },
];

/** Platform label for the search shortcut; static, so it never re-renders. */
const subscribeToNothing = () => () => {};
const isAppleClient = () =>
  /mac|iphone|ipad|ipod/i.test(window.navigator.userAgent);
const isAppleServer = () => false;

export function MessagesWorkspace({
  messages,
  contactReady,
}: {
  messages: WorkspaceMessage[];
  contactReady: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<MessageFilter>("all");
  const [sort, setSort] = useState<MessageSort>("newest");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("empty");
  const [sampleMessages, setSampleMessages] =
    useState<WorkspaceMessage[]>(SAMPLE_MESSAGES);
  const [selectedId, setSelectedId] = useState<number | null>(
    messages[0]?.id ?? null,
  );
  const [replyDraft, setReplyDraft] = useState<ReplyDraft>({
    id: null,
    body: "",
  });
  const [toast, setToast] = useState<Toast | null>(null);
  const [pending, startTransition] = useTransition();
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

  const hasRealMessages = messages.length > 0;
  const isSample = !hasRealMessages && previewMode === "sample";
  const activeSource = isSample ? sampleMessages : messages;

  const visible = useMemo(
    () => sortMessages(filterMessages(activeSource, query, filter), sort),
    [activeSource, query, filter, sort],
  );

  const summary = summarizeMessages(messages);
  const sourceSummary = summarizeMessages(activeSource);
  const selected =
    visible.find((message) => message.id === selectedId) ??
    visible[0] ??
    null;
  const replyBody =
    selected !== null && replyDraft.id === selected.id ? replyDraft.body : "";

  const filters: { value: MessageFilter; label: string; count: number }[] = [
    { value: "all", label: "All", count: sourceSummary.total },
    { value: "unread", label: "Unread", count: sourceSummary.unread },
    { value: "replied", label: "Replied", count: sourceSummary.replied },
  ];

  const emptyCopy = emptyStateCopy(
    query,
    filter,
    SORT_LABELS[sort],
  );

  const clearFilters = () => {
    setQuery("");
    setFilter("all");
  };

  const toggleRead = (message: WorkspaceMessage) => {
    const nextRead = !message.read;
    if (isSample) {
      setSampleMessages((current) =>
        current.map((item) =>
          item.id === message.id ? { ...item, read: nextRead } : item,
        ),
      );
      showToast(
        nextRead
          ? "Marked as replied & archived (sample preview only)."
          : "Marked as unread (sample preview only).",
      );
      return;
    }
    const formData = new FormData();
    formData.set("id", String(message.id));
    formData.set("read", String(nextRead));
    startTransition(async () => {
      const result = await setMessageRead(formData);
      if (result.status === "saved") {
        showToast(
          nextRead ? "Marked as replied & archived." : "Marked as unread.",
        );
        router.refresh();
        return;
      }
      if (result.status === "error") {
        showToast(result.message, "error");
        return;
      }
      showToast("That change was rejected.", "error");
    });
  };

  const sendReply = (message: WorkspaceMessage) => {
    const body = replyBody.trim();
    if (body === "") {
      showToast("Please enter a reply message", "error");
      return;
    }
    if (isSample) {
      setSampleMessages((current) =>
        current.map((item) =>
          item.id === message.id ? { ...item, read: true } : item,
        ),
      );
      setReplyDraft({ id: null, body: "" });
      showToast("Reply sent (sample preview only).");
      return;
    }
    const formData = new FormData();
    formData.set("id", String(message.id));
    formData.set("body", body);
    startTransition(async () => {
      const result = await sendMessageReply(formData);
      if (result.status === "saved") {
        setReplyDraft({ id: null, body: "" });
        showToast(result.message);
        router.refresh();
        return;
      }
      if (result.status === "error") {
        showToast(result.message, "error");
        return;
      }
      if (result.status === "invalid") {
        const firstError = Object.values(result.errors)[0];
        showToast(firstError ?? "The reply was rejected.", "error");
        return;
      }
      showToast("The reply was rejected.", "error");
    });
  };

  const copyContactLink = () => {
    const link = `${window.location.origin}/contact`;
    if (!navigator.clipboard) {
      showToast("Could not copy the link.", "error");
      return;
    }
    navigator.clipboard
      .writeText(link)
      .then(() => showToast("Contact link copied to clipboard."))
      .catch(() => showToast("Could not copy the link.", "error"));
  };

  const exportCsv = () => {
    if (messages.length === 0) {
      showToast("No messages to export.");
      return;
    }
    const csv = messagesToCsv(messages);
    const blob = new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `messages-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${messages.length} message${messages.length === 1 ? "" : "s"} to CSV.`);
  };

  return (
    <div className="mx-auto w-full max-w-content space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Messages
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Messages from the contact form appear here.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
          >
            <Download
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            <span>Export CSV</span>
          </button>
          <Link
            href="/contact"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-link px-3.5 text-xs font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
          >
            <SquarePen aria-hidden="true" className="size-4" />
            <span>Compose / Test Form</span>
          </Link>
        </div>
      </section>

      <section
        aria-label="Messages key metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <KpiCard
          label="Total Messages"
          icon={Mail}
          tone="link"
          barTone="bg-link"
        >
          <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {summary.total}
          </span>
          <span className="text-[0.6875rem] font-medium text-muted-foreground">
            All inquiries
          </span>
        </KpiCard>

        <KpiCard
          label="Unread"
          icon={MailWarning}
          tone="warning"
          barTone="bg-warning"
        >
          <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {summary.unread}
          </span>
          <span className="inline-flex items-center rounded-full border border-warning/25 bg-warning/10 px-2.5 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap text-warning">
            Needs reply
          </span>
        </KpiCard>

        <KpiCard
          label="Replied"
          icon={CheckCircle2}
          tone="success"
          barTone="bg-success"
        >
          <span className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {summary.replied}
          </span>
          <span className="text-[0.6875rem] font-medium text-muted-foreground">
            Archived
          </span>
        </KpiCard>

        <KpiCard
          label="Contact Form"
          icon={Globe}
          tone="muted"
          barTone={contactReady ? "bg-success" : "bg-warning"}
        >
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`size-2.5 shrink-0 rounded-full ${
                contactReady ? "bg-success" : "bg-warning"
              }`}
            />
            <span className="text-base font-semibold tracking-tight whitespace-nowrap text-foreground">
              {contactReady ? "Active" : "Needs setup"}
            </span>
          </span>
          <Link
            href="/contact"
            target="_blank"
            rel="noreferrer"
            className="rounded border border-border bg-muted/60 px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground transition-colors hover:border-link/40 hover:text-link"
          >
            /contact
          </Link>
        </KpiCard>
      </section>

      <section
        aria-label="Filter and search messages"
        className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-sm lg:flex-row lg:items-center lg:justify-between"
      >
        <div
          role="group"
          aria-label="Filter messages by status"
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
          <div className="relative w-full sm:w-[21rem]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="message-search" className="sr-only">
              Filter messages by sender, subject or email
            </label>
            <input
              ref={searchRef}
              id="message-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by sender, subject, or email..."
              aria-keyshortcuts="Control+K Meta+K"
              className="h-9 w-full rounded-lg border border-border bg-background/60 pr-16 pl-9 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 items-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground sm:inline-flex">
              {shortcut}
            </kbd>
          </div>

          <div className="relative w-full sm:w-auto">
            <label htmlFor="message-sort" className="sr-only">
              Sort messages
            </label>
            <select
              id="message-sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as MessageSort)
              }
              className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-border bg-card pr-8 pl-3 text-sm text-foreground transition-colors focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-auto"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
      </section>

      <p role="status" aria-live="polite" className="sr-only">
        {isSample
          ? `Sample preview: showing ${visible.length} of ${sampleMessages.length} sample inquiries.`
          : hasRealMessages
            ? `Showing ${visible.length} of ${messages.length} messages.`
            : "No messages yet."}
      </p>

      <section
        aria-label="Inbox workspace"
        className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-3">
          <div className="flex items-center gap-2">
            <Inbox
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            <h2 className="text-xs font-medium tracking-wide text-foreground">
              Inbox Workspace
            </h2>
          </div>

          {!hasRealMessages ? (
            <div
              role="group"
              aria-label="Inbox preview mode"
              className="inline-flex items-center rounded-lg border border-border bg-card p-0.5 shadow-sm"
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
          ) : (
            <span className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
              {visible.length} of {messages.length} shown
            </span>
          )}
        </div>

        {!hasRealMessages && previewMode === "empty" ? (
          <div className="case-dot-grid flex min-h-[420px] items-center justify-center p-6 sm:p-12">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-sm sm:p-8">
              <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-link/20 bg-link/10 text-link">
                <Inbox aria-hidden="true" className="size-8" />
              </div>
              <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                No messages yet
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Inquiries submitted through your public contact form will
                appear here in real time.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={copyContactLink}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <Copy
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span>Copy Contact Link</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("sample")}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-link px-3.5 py-2 text-xs font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
                >
                  <Eye aria-hidden="true" className="size-4" />
                  <span>Preview Sample Inquiry</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid min-h-[480px] grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-border bg-card lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="max-h-[560px] overflow-y-auto">
                  {visible.length === 0 ? (
                    <div className="space-y-3 p-8 text-center text-sm text-muted-foreground">
                      <p>{emptyCopy.title}</p>
                      <p className="text-xs">{emptyCopy.subtitle}</p>
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex min-h-9 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        Clear search and filters
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-border">
                      {visible.map((message) => {
                        const isSelected = selected?.id === message.id;
                        return (
                          <li key={message.id}>
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setSelectedId(message.id)}
                              className={`w-full p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                                isSelected
                                  ? "bg-link/10"
                                  : "hover:bg-muted/50"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="flex size-8 shrink-0 items-center justify-center rounded-full border border-link/25 bg-link/10 text-xs font-bold text-link"
                                  >
                                    {initialsForName(message.name)}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span className="truncate text-sm font-medium text-foreground">
                                        {message.name}
                                      </span>
                                      {!message.read ? (
                                        <>
                                          <span
                                            aria-hidden="true"
                                            className="size-2 shrink-0 rounded-full bg-link"
                                          />
                                          <span className="sr-only">
                                            Unread
                                          </span>
                                        </>
                                      ) : null}
                                    </div>
                                    <p className="truncate font-mono text-[0.6875rem] text-muted-foreground">
                                      {message.email}
                                    </p>
                                  </div>
                                </div>
                                <time
                                  dateTime={message.createdAt}
                                  className="shrink-0 font-mono text-[0.625rem] whitespace-nowrap text-muted-foreground tabular-nums"
                                >
                                  {formatMessageDate(message.createdAt)}
                                </time>
                              </div>
                              <p className="mt-2 truncate text-sm font-medium text-foreground">
                                {subjectFor(message.subject)}
                              </p>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between bg-background/40 p-5 sm:p-6 lg:col-span-7">
                {selected === null ? (
                  <p className="text-sm text-muted-foreground">
                    Select a message to read it.
                  </p>
                ) : (
                  <>
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                        <div className="min-w-0">
                          <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                            {subjectFor(selected.subject)}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            From{" "}
                            <span className="font-medium text-foreground">
                              {selected.name}
                            </span>{" "}
                            &lt;{selected.email}&gt; &middot;{" "}
                            <time dateTime={selected.createdAt}>
                              {formatMessageDate(selected.createdAt)}
                            </time>
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => toggleRead(selected)}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-60"
                          >
                            {selected.read ? (
                              <MailOpen
                                aria-hidden="true"
                                className="size-4"
                              />
                            ) : (
                              <CheckCircle2
                                aria-hidden="true"
                                className="size-4"
                              />
                            )}
                            <span>
                              {selected.read ? "Mark Unread" : "Mark Replied"}
                            </span>
                          </button>
                          {isSample ? null : (
                            <DeleteDialog
                              id={selected.id}
                              itemLabel="message"
                              itemName={`the message from ${selected.name}`}
                              action={deleteMessage}
                              withIcon
                              triggerClassName="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                            />
                          )}
                        </div>
                      </div>

                      <div className="py-5 text-sm leading-relaxed whitespace-pre-line text-pretty text-foreground">
                        {selected.message}
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <label
                        htmlFor="quick-reply"
                        className="mb-2 block text-xs font-medium text-muted-foreground"
                      >
                        Quick Reply
                      </label>
                      <textarea
                        id="quick-reply"
                        rows={3}
                        value={replyBody}
                        disabled={pending}
                        onChange={(event) =>
                          setReplyDraft({
                            id: selected.id,
                            body: event.target.value,
                          })
                        }
                        placeholder={`Write a reply to ${selected.name}...`}
                        className="w-full rounded-lg border border-border bg-card p-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-60"
                      />
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-[0.625rem] tracking-[0.08em] text-muted-foreground uppercase">
                          {isSample
                            ? "Sample preview \u00b7 no real email is sent"
                            : "Sends email through Resend"}
                        </p>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => sendReply(selected)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-link px-4 text-xs font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)] disabled:opacity-60"
                        >
                          <Send aria-hidden="true" className="size-4" />
                          <span>{pending ? "Sending" : "Send Reply"}</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            {isSample ? (
              <p className="border-t border-border bg-muted/30 px-4 py-2 text-center font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                Illustration &middot; sample inquiries, not real messages or
                live data
              </p>
            ) : null}
          </>
        )}
      </section>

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
  children,
}: {
  label: string;
  icon: LucideIcon;
  tone: keyof typeof kpiTones;
  barTone: string;
  children: ReactNode;
}) {
  return (
    <div className="relative flex flex-col gap-2 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-[box-shadow,transform] duration-200 hover:shadow-md motion-safe:hover:-translate-y-0.5">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${barTone}`}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <div className="flex flex-wrap items-center gap-2">{children}</div>
        </div>
        <span
          aria-hidden="true"
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${kpiTones[tone]}`}
        >
          <Icon className="size-4" />
        </span>
      </div>
    </div>
  );
}
