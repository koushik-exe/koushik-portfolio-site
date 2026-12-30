import { maxConcurrentReveals } from "@/lib/motion";

type ScheduledAnimation = { start: number; end: number };

/**
 * Shared across every reveal on the page. Each animation is tracked by its
 * start and end time, so at most maxConcurrentReveals reveal animations run
 * at the same instant even when several blocks enter together. DESIGN 6.7.
 */
const scheduled: ScheduledAnimation[] = [];

function prune(now: number) {
  for (let index = scheduled.length - 1; index >= 0; index -= 1) {
    if (scheduled[index].end <= now) scheduled.splice(index, 1);
  }
}

/** Peak overlap of a new [start, end) interval with the reserved intervals. */
function peakOverlap(start: number, end: number) {
  const points = [start];
  for (const item of scheduled) {
    if (item.start > start && item.start < end) points.push(item.start);
  }
  let peak = 0;
  for (const point of points) {
    let count = 1;
    for (const item of scheduled) {
      if (item.start <= point && item.end > point) count += 1;
    }
    if (count > peak) peak = count;
  }
  return peak;
}

/**
 * Reserves start times for a group of reveal animations. `offsets` are the
 * desired start offsets in seconds from now for each animation; collisions
 * beyond the concurrent budget are pushed to the next free end time.
 */
export function scheduleReveals(
  offsets: number[],
  duration: number
): { starts: number[]; now: number } {
  const now = performance.now() / 1000;
  prune(now);
  const starts = new Array<number>(offsets.length);

  for (let index = 0; index < offsets.length; index += 1) {
    let start = now + Math.max(offsets[index] ?? 0, 0);
    let end = start + duration;
    while (peakOverlap(start, end) > maxConcurrentReveals) {
      let next = Number.POSITIVE_INFINITY;
      for (const item of scheduled) {
        if (item.end > start && item.end < next) next = item.end;
      }
      if (!Number.isFinite(next)) break;
      start = next;
      end = start + duration;
    }
    starts[index] = start;
    scheduled.push({ start, end });
  }

  return { starts, now };
}

/** Reserves a single reveal animation and returns its absolute start time. */
export function nextRevealSlot(duration: number) {
  const { starts, now } = scheduleReveals([0], duration);
  return { start: starts[0], now };
}
