/**
 * Pure helpers for the admin blog analytics panel (DESIGN 17.6). Every value
 * rendered from here is derived from stored rows: publication dates from
 * `Post.publishedAt` and counts from `PostView`. Nothing is estimated except
 * reading time, which is labelled as an estimate and derived from the word
 * count of the stored MDX source.
 */

import { countProseWords } from "@/lib/blog/reading-time";

const MONTH_LABELS = [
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
] as const;

/** Average adult reading speed used for the estimated read time. */
export const WORDS_PER_MINUTE = 200;

export type ViewPoint = {
  /** `YYYY-MM-DD`. */
  day: string;
  /** Day of the month, e.g. `16`. */
  label: string;
  count: number;
};

/** `2026-12-16` from any date, read in UTC so the day never shifts. */
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Midnight UTC for a `YYYY-MM-DD` string, matching a Postgres `date` column. */
export function dayToDate(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

/**
 * Words in an MDX source for the admin reading estimate. Reuses the public
 * blog's `countProseWords` so the editor readout, the admin panel and the
 * published post never show two different reading times for one source; the
 * frontmatter block and import/export lines are stripped first.
 */
export function proseWordCount(source: string): number {
  const withoutFrontmatter = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  const withoutMeta = withoutFrontmatter
    .split(/\r?\n/)
    .filter((line) => !/^\s*(import|export)\s/.test(line))
    .join("\n");
  return countProseWords(withoutMeta);
}

/** Estimated reading time in whole minutes; a non-empty post reads as 1. */
export function estimateReadMinutes(words: number): number {
  if (words <= 0) return 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/** `1420` -> `1.4k`, `980` -> `980`, `1200000` -> `1.2M`. */
export function formatCount(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.max(0, Math.round(value));
  if (rounded < 1_000) return String(rounded);
  if (rounded < 1_000_000) {
    const thousands = rounded / 1_000;
    return `${thousands >= 100 ? Math.round(thousands) : Number(thousands.toFixed(1))}k`;
  }
  const millions = rounded / 1_000_000;
  return `${millions >= 100 ? Math.round(millions) : Number(millions.toFixed(1))}M`;
}

/**
 * One point per day for the last `days` days, oldest first. Days with no rows
 * are kept as zero so the line keeps a stable x-axis.
 */
export function viewsSeries(
  rows: { day: string; count: number }[],
  days: number,
  today: string,
): ViewPoint[] {
  const [year, month, day] = today.split("-").map(Number);
  const points: ViewPoint[] = [];

  for (let index = days - 1; index >= 0; index -= 1) {
    const date = new Date(Date.UTC(year, month - 1, day - index));
    const key = isoDay(date);
    points.push({ day: key, label: String(date.getUTCDate()), count: 0 });
  }

  const index = new Map(points.map((point) => [point.day, point]));
  for (const row of rows) {
    const point = index.get(row.day);
    if (point) point.count += row.count;
  }

  return points;
}

/** Total of every stored view row, used by the KPI card. */
export function totalViews(rows: { count: number }[]): number {
  return rows.reduce((sum, row) => sum + row.count, 0);
}

/** Busiest day in a series, or `null` when nothing was recorded. */
export function peakDay(points: ViewPoint[]): ViewPoint | null {
  return points.reduce<ViewPoint | null>((best, point) => {
    if (point.count <= 0) return best;
    if (!best || point.count > best.count) return point;
    return best;
  }, null);
}

/** "16 Dec" for a `YYYY-MM-DD` string. */
export function longDay(day: string): string {
  const [year, month, date] = day.split("-").map(Number);
  if (!year || !month || !date) return day;
  return `${date} ${MONTH_LABELS[month - 1]}`;
}
