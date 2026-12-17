import { describe, expect, it } from "vitest";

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
} from "@/lib/admin/message-list";

const messages: ListableMessage[] = [
  {
    id: 1,
    name: "Meera Krishnan",
    email: "meera@example.com",
    subject: "Reporting analyst role",
    message: "Would you be open to a short call?",
    read: false,
    createdAt: "2026-11-02T10:00:00.000Z",
  },
  {
    id: 2,
    name: "Arjun Patel",
    email: "arjun@example.org",
    subject: "Excel reporting workbook",
    message: "Could you share the approach behind the workbook?",
    read: true,
    createdAt: "2026-12-10T10:00:00.000Z",
  },
  {
    id: 3,
    name: "Divya Suresh",
    email: "divya@example.net",
    subject: null,
    message: "Following up from the career fair.",
    read: false,
    createdAt: "2026-10-01T10:00:00.000Z",
  },
];

describe("summarizeMessages", () => {
  it("splits unread from replied rows", () => {
    expect(summarizeMessages(messages)).toEqual({
      total: 3,
      unread: 2,
      replied: 1,
    });
    expect(summarizeMessages([])).toEqual({ total: 0, unread: 0, replied: 0 });
  });
});

describe("filterMessages", () => {
  it("returns every row for an empty query and the all filter", () => {
    expect(filterMessages(messages, "   ", "all")).toHaveLength(3);
  });

  it("splits unread from replied rows", () => {
    expect(
      filterMessages(messages, "", "unread").map((row) => row.id),
    ).toEqual([1, 3]);
    expect(
      filterMessages(messages, "", "replied").map((row) => row.id),
    ).toEqual([2]);
  });

  it("matches sender, email or subject, case-insensitively", () => {
    expect(
      filterMessages(messages, "MEERA", "all").map((row) => row.id),
    ).toEqual([1]);
    expect(
      filterMessages(messages, "arjun@example", "all").map((row) => row.id),
    ).toEqual([2]);
    expect(
      filterMessages(messages, "workbook", "all").map((row) => row.id),
    ).toEqual([2]);
  });

  it("applies the query inside the active filter", () => {
    expect(filterMessages(messages, "workbook", "unread")).toEqual([]);
    expect(
      filterMessages(messages, "workbook", "replied").map((row) => row.id),
    ).toEqual([2]);
  });
});

describe("sortMessages", () => {
  it("sorts newest and oldest by createdAt", () => {
    expect(sortMessages(messages, "newest").map((row) => row.id)).toEqual([
      2, 1, 3,
    ]);
    expect(sortMessages(messages, "oldest").map((row) => row.id)).toEqual([
      3, 1, 2,
    ]);
  });

  it("does not mutate the input", () => {
    const before = messages.map((row) => row.id);
    sortMessages(messages, "oldest");
    expect(messages.map((row) => row.id)).toEqual(before);
  });
});

describe("copy helpers", () => {
  it("falls back for a missing subject", () => {
    expect(subjectFor(null)).toBe("(No subject)");
    expect(subjectFor("   ")).toBe("(No subject)");
    expect(subjectFor("  Hello ")).toBe("Hello");
  });

  it("describes the filtered empty state", () => {
    expect(emptyStateCopy("priya", "unread", "Oldest first")).toEqual({
      title: "No matches for \u201cpriya\u201d",
      subtitle: "Filtered by Unread \u00b7 Sorted by Oldest first.",
    });
    expect(emptyStateCopy("", "replied", "Newest first")).toEqual({
      title: "No replied messages",
      subtitle: "Sorted by Newest first.",
    });
  });

  it("builds initials and handles blanks", () => {
    expect(initialsForName("Meera Krishnan")).toBe("MK");
    expect(initialsForName("Divya")).toBe("DI");
    expect(initialsForName("   ")).toBe("?");
  });

  it("formats a valid date and leaves garbage alone", () => {
    expect(formatMessageDate("2026-12-17T10:00:00.000Z")).toContain("2026");
    expect(formatMessageDate("not-a-date")).toBe("not-a-date");
  });
});

describe("messagesToCsv", () => {
  it("escapes commas, quotes and line breaks", () => {
    const csv = messagesToCsv([
      {
        ...messages[0],
        subject: 'Quote "and" comma, line',
        message: "First line\nSecond line",
      },
    ]);
    expect(csv.split("\r\n")[0]).toBe(
      "ID,Name,Email,Subject,Message,Status,Received",
    );
    expect(csv).toContain('"Quote ""and"" comma, line"');
    expect(csv).toContain('"First line\nSecond line"');
    expect(csv).toContain(",Unread,");
  });
});
