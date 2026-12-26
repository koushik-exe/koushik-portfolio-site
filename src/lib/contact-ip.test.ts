import { describe, expect, it } from "vitest";

import { clientIpFromHeaders } from "./contact-ip";

describe("clientIpFromHeaders", () => {
  it("prefers the Vercel edge header over a client-supplied forwarded chain", () => {
    const headers = new Headers({
      "x-forwarded-for": "198.51.100.7, 203.0.113.10",
      "x-vercel-forwarded-for": "203.0.113.10",
    });
    expect(clientIpFromHeaders(headers)).toBe("203.0.113.10");
  });

  it("falls back to x-real-ip when the Vercel header is absent", () => {
    const headers = new Headers({ "x-real-ip": "203.0.113.11" });
    expect(clientIpFromHeaders(headers)).toBe("203.0.113.11");
  });

  it("uses the right-most valid x-forwarded-for value", () => {
    const headers = new Headers({
      "x-forwarded-for": "198.51.100.7, 203.0.113.12",
    });
    expect(clientIpFromHeaders(headers)).toBe("203.0.113.12");
  });

  it("ignores invalid trailing entries and accepts IPv6", () => {
    const headers = new Headers({
      "x-forwarded-for": "2001:db8::1, not-an-ip",
    });
    expect(clientIpFromHeaders(headers)).toBe("2001:db8::1");
  });

  it("rejects arbitrary or oversized values and falls back to unknown", () => {
    const headers = new Headers({
      "x-vercel-forwarded-for": "attacker-controlled",
      "x-real-ip": `${"9".repeat(60)}`,
      "x-forwarded-for": "unknown",
    });
    expect(clientIpFromHeaders(headers)).toBe("unknown");
  });
});
