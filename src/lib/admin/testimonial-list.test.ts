import { describe, expect, it } from "vitest";

import {
  emptyStateCopy,
  filterTestimonials,
  initialsFor,
  isTestimonialLive,
  sortTestimonials,
  summarizeTestimonials,
  type ListableTestimonial,
} from "@/lib/admin/testimonial-list";

const testimonials: ListableTestimonial[] = [
  {
    id: 1,
    quote: "Clear weekly reporting.",
    name: "Meera Krishnan",
    consent: true,
    published: true,
    createdAt: "2026-11-02T10:00:00.000Z",
  },
  {
    id: 2,
    quote: "Careful with the data.",
    name: "Arjun Patel",
    consent: false,
    published: true,
    createdAt: "2026-12-10T10:00:00.000Z",
  },
  {
    id: 3,
    quote: "A calm hand on the dashboard.",
    name: "Divya Suresh",
    consent: true,
    published: false,
    createdAt: "2026-10-01T10:00:00.000Z",
  },
];

describe("isTestimonialLive", () => {
  it("requires both publication and consent", () => {
    expect(isTestimonialLive({ published: true, consent: true })).toBe(true);
    expect(isTestimonialLive({ published: true, consent: false })).toBe(false);
    expect(isTestimonialLive({ published: false, consent: true })).toBe(false);
  });
});

describe("summarizeTestimonials", () => {
  it("counts only consented, published rows as published", () => {
    expect(summarizeTestimonials(testimonials)).toEqual({
      total: 3,
      published: 1,
      pending: 2,
      publicLive: true,
    });
  });

  it("keeps the public page hidden when no row is live", () => {
    expect(summarizeTestimonials([])).toEqual({
      total: 0,
      published: 0,
      pending: 0,
      publicLive: false,
    });
    expect(
      summarizeTestimonials(testimonials.filter((row) => row.id === 2)),
    ).toEqual({ total: 1, published: 0, pending: 1, publicLive: false });
  });
});

describe("filterTestimonials", () => {
  it("returns every row for an empty query and the all filter", () => {
    expect(filterTestimonials(testimonials, "   ", "all")).toHaveLength(3);
  });

  it("splits live rows from pending consent rows", () => {
    expect(
      filterTestimonials(testimonials, "", "published").map((row) => row.id),
    ).toEqual([1]);
    expect(
      filterTestimonials(testimonials, "", "pending").map((row) => row.id),
    ).toEqual([2, 3]);
  });

  it("matches name or quote, case-insensitively", () => {
    expect(
      filterTestimonials(testimonials, "MEERA", "all").map((row) => row.id),
    ).toEqual([1]);
    expect(
      filterTestimonials(testimonials, "dashboard", "all").map((row) => row.id),
    ).toEqual([3]);
  });

  it("applies the query inside the active filter", () => {
    expect(filterTestimonials(testimonials, "dashboard", "published")).toEqual(
      [],
    );
    expect(
      filterTestimonials(testimonials, "dashboard", "pending").map(
        (row) => row.id,
      ),
    ).toEqual([3]);
  });
});

describe("sortTestimonials", () => {
  it("sorts newest and oldest by createdAt", () => {
    expect(
      sortTestimonials(testimonials, "newest").map((row) => row.id),
    ).toEqual([2, 1, 3]);
    expect(
      sortTestimonials(testimonials, "oldest").map((row) => row.id),
    ).toEqual([3, 1, 2]);
  });

  it("sorts names A to Z", () => {
    expect(sortTestimonials(testimonials, "name").map((row) => row.id)).toEqual(
      [2, 3, 1],
    );
  });

  it("does not mutate the input", () => {
    const before = testimonials.map((row) => row.id);
    sortTestimonials(testimonials, "name");
    expect(testimonials.map((row) => row.id)).toEqual(before);
  });
});

describe("emptyStateCopy", () => {
  it("describes the neutral empty state", () => {
    expect(emptyStateCopy("", "all", "Newest first")).toEqual({
      title: "No testimonials yet",
      subtitle: "Add one only when a real quote and consent exist.",
    });
  });

  it("names the active search, filter and sort", () => {
    expect(emptyStateCopy("priya", "pending", "Name A\u2013Z")).toEqual({
      title: "No matches for \u201cpriya\u201d",
      subtitle: "Filtered by Pending Consent \u00b7 Sorted by Name A\u2013Z.",
    });
    expect(emptyStateCopy("", "published", "Oldest first")).toEqual({
      title: "No published testimonials",
      subtitle:
        "Sorted by Oldest first. Add one only when a real quote and consent exist.",
    });
  });
});

describe("initialsFor", () => {
  it("uses first and last initials, or two letters for one word", () => {
    expect(initialsFor("Meera Krishnan")).toBe("MK");
    expect(initialsFor("  koushik  c ")).toBe("KC");
    expect(initialsFor("Divya")).toBe("DI");
  });

  it("falls back safely for a blank name", () => {
    expect(initialsFor("   ")).toBe("?");
  });
});
