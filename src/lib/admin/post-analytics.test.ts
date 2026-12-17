import { describe, expect, it } from "vitest";

import {
  dayToDate,
  estimateReadMinutes,
  formatCount,
  isoDay,
  longDay,
  peakDay,
  proseWordCount,
  totalViews,
  viewsSeries,
} from "./post-analytics";

describe("isoDay", () => {
  it("reads the UTC day", () => {
    expect(isoDay(new Date("2026-12-16T23:30:00.000Z"))).toBe("2026-12-16");
    expect(isoDay(new Date("2026-12-17T00:00:00.000Z"))).toBe("2026-12-17");
  });
});

describe("dayToDate", () => {
  it("builds midnight UTC for a date string", () => {
    expect(dayToDate("2026-12-16").toISOString()).toBe(
      "2026-12-16T00:00:00.000Z",
    );
  });
});

describe("proseWordCount", () => {
  it("counts prose and drops code, JSX, imports and frontmatter", () => {
    const source = [
      "---",
      "title: Hello",
      "---",
      "import Chart from '@/components/chart'",
      "",
      "One two three.",
      "",
      "```sql",
      "select * from users",
      "```",
      "",
      "<Callout>four five</Callout>",
    ].join("\n");

    // "four five" and "One two three." survive; the callout tags do not.
    expect(proseWordCount(source)).toBe(5);
  });

  it("returns zero for an empty body", () => {
    expect(proseWordCount("")).toBe(0);
    expect(proseWordCount("```\nonly code\n```")).toBe(0);
  });

  it("ignores Markdown syntax and URLs like the public reading time", () => {
    const source =
      "## Heading\n\nRead the [notes](https://example.com/a) and **check** this.";
    expect(proseWordCount(source)).toBe(7);
  });
});

describe("estimateReadMinutes", () => {
  it("rounds up and never reports a zero-minute post", () => {
    expect(estimateReadMinutes(0)).toBe(0);
    expect(estimateReadMinutes(1)).toBe(1);
    expect(estimateReadMinutes(200)).toBe(1);
    expect(estimateReadMinutes(201)).toBe(2);
    expect(estimateReadMinutes(1200)).toBe(6);
  });
});

describe("formatCount", () => {
  it("compacts thousands and millions", () => {
    expect(formatCount(0)).toBe("0");
    expect(formatCount(999)).toBe("999");
    expect(formatCount(1420)).toBe("1.4k");
    expect(formatCount(14820)).toBe("14.8k");
    expect(formatCount(120000)).toBe("120k");
    expect(formatCount(1_200_000)).toBe("1.2M");
  });

  it("never prints a negative or broken value", () => {
    expect(formatCount(-5)).toBe("0");
    expect(formatCount(Number.NaN)).toBe("0");
  });
});

describe("viewsSeries", () => {
  it("fills missing days with zero and keeps order", () => {
    const points = viewsSeries(
      [
        { day: "2026-12-14", count: 3 },
        { day: "2026-12-16", count: 7 },
        { day: "2026-11-01", count: 99 },
      ],
      3,
      "2026-12-16",
    );
    expect(points).toEqual([
      { day: "2026-12-14", label: "14", count: 3 },
      { day: "2026-12-15", label: "15", count: 0 },
      { day: "2026-12-16", label: "16", count: 7 },
    ]);
  });

  it("sums repeated rows for the same day", () => {
    const points = viewsSeries(
      [
        { day: "2026-12-16", count: 2 },
        { day: "2026-12-16", count: 5 },
      ],
      1,
      "2026-12-16",
    );
    expect(points[0].count).toBe(7);
  });

  it("crosses the month boundary", () => {
    const points = viewsSeries([], 2, "2026-12-01");
    expect(points.map((point) => point.day)).toEqual([
      "2026-11-30",
      "2026-12-01",
    ]);
  });
});

describe("totalViews", () => {
  it("adds every row", () => {
    expect(totalViews([])).toBe(0);
    expect(totalViews([{ count: 2 }, { count: 5 }])).toBe(7);
  });
});

describe("peakDay", () => {
  it("finds the busiest day and ignores empty series", () => {
    const points = viewsSeries(
      [
        { day: "2026-12-14", count: 3 },
        { day: "2026-12-16", count: 7 },
      ],
      3,
      "2026-12-16",
    );
    expect(peakDay(points)?.day).toBe("2026-12-16");
    expect(peakDay(viewsSeries([], 3, "2026-12-16"))).toBeNull();
  });
});

describe("longDay", () => {
  it("prints a readable day", () => {
    expect(longDay("2026-12-16")).toBe("16 Dec");
    expect(longDay("2026-01-01")).toBe("1 Jan");
  });
});
