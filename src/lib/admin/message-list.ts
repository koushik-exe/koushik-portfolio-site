/**
 * Pure helpers for the admin messages workspace. Filtering, sorting,
 * summarising, CSV export and formatting are testable here without a database
 * or a browser.
 *
 * The Message table stores one handled flag: `read: false` is an unread
 * inquiry that still needs a reply, `read: true` is archived as replied.
 */

export type MessageFilter = "all" | "unread" | "replied";
export type MessageSort = "newest" | "oldest";

export type ListableMessage = {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  read: boolean;
  /** ISO timestamp used for newest/oldest sorting and display. */
  createdAt: string;
};

export function summarizeMessages(
  messages: readonly Pick<ListableMessage, "read">[],
): { total: number; unread: number; replied: number } {
  const total = messages.length;
  const replied = messages.filter((message) => message.read).length;
  return { total, unread: total - replied, replied };
}

export function filterMessages<T extends ListableMessage>(
  messages: readonly T[],
  query: string,
  filter: MessageFilter,
): T[] {
  const needle = query.trim().toLowerCase();
  return messages.filter((message) => {
    if (filter === "unread" && message.read) return false;
    if (filter === "replied" && !message.read) return false;
    if (needle === "") return true;
    return (
      message.name.toLowerCase().includes(needle) ||
      message.email.toLowerCase().includes(needle) ||
      subjectFor(message.subject).toLowerCase().includes(needle)
    );
  });
}

export function sortMessages<T extends ListableMessage>(
  messages: readonly T[],
  sort: MessageSort,
): T[] {
  return [...messages].sort((a, b) => {
    const byDate = a.createdAt.localeCompare(b.createdAt) || a.id - b.id;
    return sort === "oldest" ? byDate : -byDate;
  });
}

export function filterLabel(filter: MessageFilter): string {
  if (filter === "unread") return "Unread";
  if (filter === "replied") return "Replied";
  return "All";
}

export function emptyStateCopy(
  query: string,
  filter: MessageFilter,
  sortLabel: string,
): { title: string; subtitle: string } {
  const trimmed = query.trim();
  if (trimmed !== "") {
    return {
      title: `No matches for \u201c${trimmed}\u201d`,
      subtitle: `Filtered by ${filterLabel(filter)} \u00b7 Sorted by ${sortLabel}.`,
    };
  }
  if (filter !== "all") {
    return {
      title: `No ${filterLabel(filter).toLowerCase()} messages`,
      subtitle: `Sorted by ${sortLabel}.`,
    };
  }
  return {
    title: "No matching messages.",
    subtitle: `Sorted by ${sortLabel}.`,
  };
}

export function subjectFor(subject: string | null): string {
  const trimmed = subject?.trim() ?? "";
  return trimmed === "" ? "(No subject)" : trimmed;
}

/** Up to two initials for the avatar mark, never an emoji or invented name. */
export function initialsForName(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = words[0] ?? "";
  const last = words[words.length - 1] ?? first;
  if (words.length === 1) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

export function formatMessageDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : dateFormatter.format(date);
}

function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** RFC 4180-style export of the given rows (never runs on sample previews). */
export function messagesToCsv(messages: readonly ListableMessage[]): string {
  const header = [
    "ID",
    "Name",
    "Email",
    "Subject",
    "Message",
    "Status",
    "Received",
  ];
  const rows = messages.map((message) => [
    message.id,
    message.name,
    message.email,
    subjectFor(message.subject),
    message.message,
    message.read ? "Replied" : "Unread",
    formatMessageDate(message.createdAt),
  ]);
  return [header, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
}
