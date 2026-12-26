import { createHmac, randomBytes } from "node:crypto";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Best-effort throttle for the public view beacon: 30 requests per 10 minutes
 * per client + post. Upstash is used when configured (shared across serverless
 * instances); otherwise an in-memory window keeps local/self-hosted instances
 * bounded. The limiter never fails closed, so a Redis outage cannot stop
 * legitimate view counting.
 *
 * Raw IP addresses are never used as storage keys. The key is an HMAC derived
 * from the IP and post slug, keyed with AUTH_SECRET (or an ephemeral random
 * secret when unavailable), so the stored value cannot be reversed or linked
 * across deployments.
 */

const VIEW_LIMIT = 30;
const VIEW_WINDOW = "10 m";
const VIEW_WINDOW_MS = 10 * 60 * 1000;
const MAX_MEMORY_ENTRIES = 5_000;
const fallbackSecret = randomBytes(32).toString("hex");

type MemoryEntry = { count: number; resetAt: number };

const memoryWindows = new Map<string, MemoryEntry>();
let upstashLimiter: Ratelimit | null | undefined;

function errorName(error: unknown): string {
  return error instanceof Error ? error.name : typeof error;
}

export function viewThrottleKey(ip: string, slug: string): string {
  const secret = process.env.AUTH_SECRET || fallbackSecret;
  const digest = createHmac("sha256", secret)
    .update(`${ip}\0${slug}`)
    .digest("hex");
  return `views:${digest}`;
}

function pruneMemory(now: number): void {
  for (const [key, entry] of memoryWindows) {
    if (entry.resetAt <= now) {
      memoryWindows.delete(key);
    }
  }
  if (memoryWindows.size >= MAX_MEMORY_ENTRIES) {
    memoryWindows.clear();
  }
}

function memoryAllow(key: string): boolean {
  const now = Date.now();
  const entry = memoryWindows.get(key);
  if (!entry || entry.resetAt <= now) {
    if (memoryWindows.size >= MAX_MEMORY_ENTRIES) {
      pruneMemory(now);
    }
    memoryWindows.set(key, { count: 1, resetAt: now + VIEW_WINDOW_MS });
    return true;
  }
  if (entry.count >= VIEW_LIMIT) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getLimiter(): Ratelimit | null {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return null;
  }
  if (upstashLimiter === undefined) {
    try {
      upstashLimiter = new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.fixedWindow(VIEW_LIMIT, VIEW_WINDOW),
      });
    } catch {
      upstashLimiter = null;
    }
  }
  return upstashLimiter;
}

/** True when this client has exceeded the view-count throttle. */
export async function isViewThrottled(
  ip: string,
  slug: string,
): Promise<boolean> {
  const key = viewThrottleKey(ip, slug);
  const limiter = getLimiter();
  if (limiter) {
    try {
      const { success } = await limiter.limit(key);
      return !success;
    } catch (error) {
      console.error(`view count: rate limit error: ${errorName(error)}`);
    }
  }
  return !memoryAllow(key);
}

/** Vitest helper: clear in-memory windows and the cached limiter. */
export function resetViewThrottleForTests(): void {
  memoryWindows.clear();
  upstashLimiter = undefined;
}
