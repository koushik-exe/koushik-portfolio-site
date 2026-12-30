import { afterEach, describe, expect, it, vi } from "vitest";

import { maxConcurrentReveals } from "@/lib/motion";

function peakConcurrent(intervals: Array<{ start: number; end: number }>) {
  const points = intervals.flatMap((item) => [item.start, item.end]);
  let peak = 0;
  for (const point of points) {
    const active = intervals.filter(
      (item) => item.start <= point && item.end > point
    ).length;
    if (active > peak) peak = active;
  }
  return peak;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("scheduleReveals", () => {
  it("keeps a 10-target 400ms stagger at or below the concurrent budget", async () => {
    vi.spyOn(performance, "now").mockReturnValue(1000);
    const { scheduleReveals } = await import("./reveal-budget");
    const offsets = Array.from(
      { length: 10 },
      (_, index) => index * 0.06
    );

    const { starts, now } = scheduleReveals(offsets, 0.4);
    const intervals = starts.map((start) => ({ start, end: start + 0.4 }));

    expect(now).toBe(1);
    expect(starts).toHaveLength(10);
    starts.forEach((start, index) => {
      expect(start).toBeGreaterThanOrEqual(1 + offsets[index]);
    });
    expect(peakConcurrent(intervals)).toBeLessThanOrEqual(maxConcurrentReveals);
    expect(peakConcurrent(intervals)).toBe(maxConcurrentReveals);
  });

  it("does not free a slot at the 300ms default when duration is 400ms", async () => {
    vi.spyOn(performance, "now").mockReturnValue(2000);
    const { scheduleReveals } = await import("./reveal-budget");

    const first = scheduleReveals(Array.from({ length: 6 }, () => 0), 0.4);
    const second = scheduleReveals([0], 0.4);

    expect(first.starts).toEqual(new Array(6).fill(2));
    expect(second.starts[0]).toBeCloseTo(2.4, 5);
  });

  it("serializes overlapping groups so six animations never run at once", async () => {
    vi.spyOn(performance, "now").mockReturnValue(3000);
    const { scheduleReveals } = await import("./reveal-budget");

    const groupA = scheduleReveals([0, 0.06, 0.12, 0.18], 0.4);
    const groupB = scheduleReveals([0, 0.06, 0.12, 0.18], 0.4);
    const intervals = [...groupA.starts, ...groupB.starts].map((start) => ({
      start,
      end: start + 0.4,
    }));

    expect(peakConcurrent(intervals)).toBeLessThanOrEqual(maxConcurrentReveals);
    expect(Math.max(...groupB.starts)).toBeGreaterThanOrEqual(3.24);
  });
});
