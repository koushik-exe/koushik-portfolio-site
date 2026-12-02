import { describe, expect, it } from "vitest";

import { normalizeStatus } from "../status";
import { statusSchema } from "./admin";

const valid = {
  label: "Open to entry-level analyst roles",
  tone: "available",
  visible: true,
};

describe("statusSchema", () => {
  it("accepts valid input", () => {
    const result = statusSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.label).toBe("Open to entry-level analyst roles");
      expect(result.data.tone).toBe("available");
    }
  });

  it("trims the label", () => {
    const result = statusSchema.safeParse({ ...valid, label: "  Working  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.label).toBe("Working");
  });

  it("rejects an empty label", () => {
    expect(statusSchema.safeParse({ ...valid, label: "   " }).success).toBe(false);
  });

  it("rejects a label longer than 60 characters", () => {
    expect(
      statusSchema.safeParse({ ...valid, label: "x".repeat(61) }).success,
    ).toBe(false);
  });

  it("accepts each known tone", () => {
    for (const tone of ["available", "working", "closed"] as const) {
      expect(statusSchema.safeParse({ ...valid, tone }).success).toBe(true);
    }
  });

  it("rejects an unknown tone", () => {
    expect(
      statusSchema.safeParse({ ...valid, tone: "paused" }).success,
    ).toBe(false);
  });

  it("requires a boolean visible flag", () => {
    expect(
      statusSchema.safeParse({ ...valid, visible: "true" }).success,
    ).toBe(false);
  });
});

describe("normalizeStatus", () => {
  it("returns the default when the row is missing", () => {
    expect(normalizeStatus(null)).toEqual({
      label: "Open to entry-level analyst roles",
      tone: "available",
      visible: true,
    });
  });

  it("keeps a known tone and the visibility flag", () => {
    expect(
      normalizeStatus({ label: "Working at ObjectWays", tone: "working", visible: false }),
    ).toEqual({ label: "Working at ObjectWays", tone: "working", visible: false });
  });

  it("falls back to available for an unknown tone", () => {
    expect(
      normalizeStatus({ label: "Hello", tone: "unknown", visible: true }).tone,
    ).toBe("available");
  });
});
