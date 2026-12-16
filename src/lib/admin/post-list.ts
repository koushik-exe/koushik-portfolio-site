/**
 * Pure helpers for the admin posts workspace (DESIGN 17.5). The page keeps
 * rendering and Server Action wiring; filtering, sorting and date formatting
 * are testable here without a database or a browser.
 */

export type PostFilter = "all" | "published" | "drafts";
export type PostSort = "newest" | "oldest" | "title";

export type ListablePost = {
  id: number;
  title: string;
  slug: string;
  description: string;
  tags: string[];
  published: boolean;
  /** `YYYY-MM-DD`, or null while the post has never been published. */
  publishedAt: string | null;
  /** `YYYY-MM-DD`, used when a draft has no publish date. */
  createdAt: string;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * A draft sorts by the day it was written, a published post by the day it went
 * live, so "newest" always means the most recent date the reader can see.
 */
export function postDateKey(post: ListablePost): string {
  return post.publishedAt ?? post.createdAt;
}

export function filterPosts<T extends ListablePost>(
  posts: readonly T[],
  query: string,
  filter: PostFilter,
): T[] {
  const needle = query.trim().toLowerCase();
  return posts.filter((post) => {
    if (filter === "published" && !post.published) return false;
    if (filter === "drafts" && post.published) return false;
    if (needle === "") return true;
    return (
      post.title.toLowerCase().includes(needle) ||
      post.slug.toLowerCase().includes(needle) ||
      post.tags.some((tag) => tag.toLowerCase().includes(needle))
    );
  });
}

export function sortPosts<T extends ListablePost>(
  posts: readonly T[],
  sort: PostSort,
): T[] {
  return [...posts].sort((a, b) => {
    if (sort === "title") {
      return (
        a.title.localeCompare(b.title, "en", { sensitivity: "base" }) ||
        a.id - b.id
      );
    }
    const byDate = postDateKey(a).localeCompare(postDateKey(b)) || a.id - b.id;
    return sort === "oldest" ? byDate : -byDate;
  });
}

/**
 * Formats a stored `YYYY-MM-DD` without constructing a Date, so the server and
 * the browser print the same string and hydration cannot drift.
 */
export function formatPostDate(iso: string | null): string {
  if (!iso) return "No date";
  const [year, month, day] = iso.slice(0, 10).split("-");
  const monthIndex = Number(month) - 1;
  const dayNumber = Number(day);
  if (
    year === undefined ||
    day === undefined ||
    !Number.isInteger(monthIndex) ||
    monthIndex < 0 ||
    monthIndex > 11 ||
    !Number.isInteger(dayNumber)
  ) {
    return iso;
  }
  return `${dayNumber} ${MONTHS[monthIndex]} ${year}`;
}
