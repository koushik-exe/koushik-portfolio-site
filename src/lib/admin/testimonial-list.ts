/**
 * Pure helpers for the admin testimonials workspace. Filtering, sorting,
 * summarising and empty-state copy are testable here without a database or a
 * browser. Public visibility always requires both publication and consent.
 */

export type TestimonialFilter = "all" | "published" | "pending";
export type TestimonialSort = "newest" | "oldest" | "name";

export type ListableTestimonial = {
  id: number;
  quote: string;
  name: string;
  consent: boolean;
  published: boolean;
  /** ISO timestamp used for newest/oldest sorting. */
  createdAt: string;
};

/** The public page shows a testimonial only when it is published AND consented. */
export function isTestimonialLive(
  testimonial: Pick<ListableTestimonial, "consent" | "published">,
): boolean {
  return testimonial.published && testimonial.consent;
}

export function summarizeTestimonials(
  testimonials: readonly ListableTestimonial[],
): {
  total: number;
  published: number;
  pending: number;
  publicLive: boolean;
} {
  const total = testimonials.length;
  const published = testimonials.filter(isTestimonialLive).length;
  const pending = total - published;
  return { total, published, pending, publicLive: published > 0 };
}

export function filterTestimonials<T extends ListableTestimonial>(
  testimonials: readonly T[],
  query: string,
  filter: TestimonialFilter,
): T[] {
  const needle = query.trim().toLowerCase();
  return testimonials.filter((testimonial) => {
    if (filter === "published" && !isTestimonialLive(testimonial)) return false;
    if (filter === "pending" && isTestimonialLive(testimonial)) return false;
    if (needle === "") return true;
    return (
      testimonial.name.toLowerCase().includes(needle) ||
      testimonial.quote.toLowerCase().includes(needle)
    );
  });
}

export function sortTestimonials<T extends ListableTestimonial>(
  testimonials: readonly T[],
  sort: TestimonialSort,
): T[] {
  return [...testimonials].sort((a, b) => {
    if (sort === "name") {
      return (
        a.name.localeCompare(b.name, "en", { sensitivity: "base" }) ||
        a.id - b.id
      );
    }
    const byDate = a.createdAt.localeCompare(b.createdAt) || a.id - b.id;
    return sort === "oldest" ? byDate : -byDate;
  });
}

export function filterLabel(filter: TestimonialFilter): string {
  if (filter === "published") return "Published";
  if (filter === "pending") return "Pending Consent";
  return "All";
}

export function emptyStateCopy(
  query: string,
  filter: TestimonialFilter,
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
      title: `No ${filterLabel(filter).toLowerCase()} testimonials`,
      subtitle: `Sorted by ${sortLabel}. Add one only when a real quote and consent exist.`,
    };
  }
  return {
    title: "No testimonials yet",
    subtitle: "Add one only when a real quote and consent exist.",
  };
}

/** Up to two initials for the avatar mark, never an emoji or invented name. */
export function initialsFor(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = words[0] ?? "";
  const last = words[words.length - 1] ?? first;
  if (words.length === 1) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}
