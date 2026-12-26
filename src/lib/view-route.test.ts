import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  findUnique: vi.fn(),
  upsert: vi.fn(),
  limit: vi.fn(),
}));

vi.mock("@/lib/db", () => ({
  prisma: {
    post: { findUnique: mocks.findUnique },
    postView: { upsert: mocks.upsert },
  },
}));

vi.mock("@upstash/ratelimit", () => ({
  Ratelimit: class {
    static fixedWindow = vi.fn(() => "10 m");
    limit = mocks.limit;
  },
}));

vi.mock("@upstash/redis", () => ({
  Redis: { fromEnv: vi.fn(() => ({})) },
}));

import { POST } from "@/app/api/views/[slug]/route";
import { resetViewThrottleForTests } from "@/lib/view-throttle";

const publishedPost = {
  id: 1,
  published: true,
  publishedAt: new Date("2026-12-01T00:00:00.000Z"),
};

function request(ip = "203.0.113.10"): Request {
  return new Request("http://localhost/api/views/orders-analysis", {
    method: "POST",
    headers: {
      "x-vercel-forwarded-for": ip,
      "x-forwarded-for": `198.51.100.99, ${ip}`,
    },
  });
}

function context(slug: string) {
  return { params: Promise.resolve({ slug }) };
}

let errorSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  vi.clearAllMocks();
  resetViewThrottleForTests();
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://upstash.example");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "placeholder-token");
  vi.stubEnv("AUTH_SECRET", "test-secret-placeholder");
  mocks.findUnique.mockResolvedValue(publishedPost);
  mocks.upsert.mockResolvedValue({});
  mocks.limit.mockResolvedValue({ success: true });
  errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  errorSpy.mockRestore();
  resetViewThrottleForTests();
});

describe("POST /api/views/[slug]", () => {
  it("rejects an invalid slug with a consistent JSON error and no DB work", async () => {
    const response = await POST(request(), context("Bad Slug!"));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      status: "invalid",
      error: "Invalid post slug.",
    });
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.findUnique).not.toHaveBeenCalled();
    expect(mocks.upsert).not.toHaveBeenCalled();
  });

  it("throttles before database work and never stores the raw IP in the limiter key", async () => {
    const response = await POST(request(), context("orders-analysis"));

    expect(response.status).toBe(204);
    expect(mocks.limit).toHaveBeenCalledOnce();
    const key = String(mocks.limit.mock.calls[0]?.[0]);
    expect(key).toMatch(/^views:[a-f0-9]{64}$/);
    expect(key).not.toContain("203.0.113.10");
    expect(mocks.limit.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.findUnique.mock.invocationCallOrder[0]!,
    );
    expect(mocks.upsert).toHaveBeenCalledOnce();
  });

  it("returns 429 JSON and does not count when the throttle rejects", async () => {
    mocks.limit.mockResolvedValue({ success: false });

    const response = await POST(request(), context("orders-analysis"));

    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("60");
    await expect(response.json()).resolves.toEqual({
      status: "throttled",
      error: "Too many view requests. Please try again later.",
    });
    expect(mocks.findUnique).not.toHaveBeenCalled();
    expect(mocks.upsert).not.toHaveBeenCalled();
  });

  it("ignores unknown, unpublished and undated posts", async () => {
    for (const value of [
      null,
      { ...publishedPost, published: false },
      { ...publishedPost, publishedAt: null },
    ]) {
      mocks.findUnique.mockResolvedValueOnce(value);
      const response = await POST(request(), context("orders-analysis"));
      expect(response.status).toBe(404);
      await expect(response.json()).resolves.toEqual({
        status: "ignored",
        error: "Post not found.",
      });
    }
    expect(mocks.upsert).not.toHaveBeenCalled();
  });

  it("handles a post lookup failure without leaking server details", async () => {
    mocks.findUnique.mockRejectedValue(new Error("connection secret host"));

    const response = await POST(request(), context("orders-analysis"));

    expect(response.status).toBe(503);
    const body = await response.json();
    expect(body).toEqual({
      status: "unavailable",
      error: "View counting is temporarily unavailable.",
    });
    expect(JSON.stringify(body)).not.toContain("secret");
    expect(mocks.upsert).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalledWith(
      "view count: post lookup failed: Error",
    );
  });

  it("handles an upsert failure without leaking server details", async () => {
    mocks.upsert.mockRejectedValue(new Error("private database detail"));

    const response = await POST(request(), context("orders-analysis"));

    expect(response.status).toBe(503);
    const body = await response.json();
    expect(body).toEqual({
      status: "unavailable",
      error: "View counting is temporarily unavailable.",
    });
    expect(JSON.stringify(body)).not.toContain("private");
    expect(errorSpy).toHaveBeenCalledWith("view count: upsert failed: Error");
  });

  it("falls back to the memory window if the Upstash limiter throws", async () => {
    mocks.limit.mockRejectedValue(new Error("redis down"));

    const response = await POST(request(), context("orders-analysis"));

    expect(response.status).toBe(204);
    expect(errorSpy).toHaveBeenCalledWith(
      "view count: rate limit error: Error",
    );
    expect(mocks.upsert).toHaveBeenCalledOnce();
  });

  it("throttles after 30 requests in the in-memory fallback when Upstash is absent", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");

    for (let index = 0; index < 30; index += 1) {
      const allowed = await POST(request(), context("orders-analysis"));
      expect(allowed.status).toBe(204);
    }
    const limited = await POST(request(), context("orders-analysis"));

    expect(limited.status).toBe(429);
    expect(mocks.findUnique).toHaveBeenCalledTimes(30);
    expect(mocks.upsert).toHaveBeenCalledTimes(30);
  });
});
