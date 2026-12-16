import { describe, expect, it } from "vitest";

import {
  filterPosts,
  formatPostDate,
  postDateKey,
  sortPosts,
  type ListablePost,
} from "@/lib/admin/post-list";

const posts: ListablePost[] = [
  {
    id: 1,
    title: "Querying churn with SQL",
    slug: "querying-churn-with-sql",
    description: "A window-function walkthrough.",
    tags: ["SQL", "analysis"],
    published: true,
    publishedAt: "2026-11-02",
    createdAt: "2026-10-28",
  },
  {
    id: 2,
    title: "Excel: a cleaner sales review",
    slug: "excel-sales-review",
    description: "Rebuilding a monthly review workbook.",
    tags: ["Excel"],
    published: false,
    publishedAt: null,
    createdAt: "2026-12-10",
  },
  {
    id: 3,
    title: "A small n8n pipeline",
    slug: "small-n8n-pipeline",
    description: "Moving rows without copy-paste.",
    tags: ["Python", "automation"],
    published: true,
    publishedAt: "2026-12-01",
    createdAt: "2026-11-20",
  },
];

describe("filterPosts", () => {
  it("returns every post for an empty query and the all filter", () => {
    expect(filterPosts(posts, "   ", "all")).toHaveLength(3);
  });

  it("matches title, slug or tag, case-insensitively", () => {
    expect(filterPosts(posts, "CHURN", "all").map((p) => p.id)).toEqual([1]);
    expect(filterPosts(posts, "sales-review", "all").map((p) => p.id)).toEqual([
      2,
    ]);
    expect(filterPosts(posts, "automation", "all").map((p) => p.id)).toEqual([
      3,
    ]);
  });

  it("splits published from drafts", () => {
    expect(filterPosts(posts, "", "published").map((p) => p.id)).toEqual([
      1, 3,
    ]);
    expect(filterPosts(posts, "", "drafts").map((p) => p.id)).toEqual([2]);
  });

  it("applies the query inside the active filter", () => {
    expect(filterPosts(posts, "excel", "published")).toHaveLength(0);
    expect(filterPosts(posts, "excel", "drafts")).toHaveLength(1);
  });
});

describe("sortPosts", () => {
  it("sorts newest first by the date a reader can see", () => {
    expect(sortPosts(posts, "newest").map((p) => p.id)).toEqual([2, 3, 1]);
  });

  it("sorts oldest first", () => {
    expect(sortPosts(posts, "oldest").map((p) => p.id)).toEqual([1, 3, 2]);
  });

  it("sorts titles A to Z", () => {
    expect(sortPosts(posts, "title").map((p) => p.id)).toEqual([3, 2, 1]);
  });

  it("does not mutate the input", () => {
    const before = posts.map((p) => p.id);
    sortPosts(posts, "title");
    expect(posts.map((p) => p.id)).toEqual(before);
  });
});

describe("postDateKey", () => {
  it("uses the publish date when there is one, otherwise the created date", () => {
    expect(postDateKey(posts[0])).toBe("2026-11-02");
    expect(postDateKey(posts[1])).toBe("2026-12-10");
  });
});

describe("formatPostDate", () => {
  it("prints a stable day, month and year", () => {
    expect(formatPostDate("2026-12-01")).toBe("1 Dec 2026");
    expect(formatPostDate("2026-01-09")).toBe("9 Jan 2026");
  });

  it("names the missing date instead of inventing one", () => {
    expect(formatPostDate(null)).toBe("No date");
  });

  it("passes an unrecognised value through unchanged", () => {
    expect(formatPostDate("not-a-date")).toBe("not-a-date");
  });
});
