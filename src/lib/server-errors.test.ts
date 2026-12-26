import { afterEach, describe, expect, it, vi } from "vitest";

import {
  errorSignature,
  logServerError,
  readServerData,
  readServerDataOr,
  ServerDataError,
} from "@/lib/server-errors";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("errorSignature", () => {
  it("returns the error name for Error instances", () => {
    expect(errorSignature(new TypeError("boom"))).toBe("TypeError");
  });

  it("includes a safe machine code when present", () => {
    const error = Object.assign(new Error("db down"), {
      name: "PrismaClientKnownRequestError",
      code: "P2021",
    });
    expect(errorSignature(error)).toBe(
      "PrismaClientKnownRequestError (P2021)",
    );
  });

  it("includes a numeric status when present", () => {
    expect(errorSignature({ name: "ignored", status: 503 })).toBe("object (503)");
  });

  it("does not include arbitrary codes or messages", () => {
    const error = Object.assign(new Error("secret connection string"), {
      code: "bad code with spaces",
      status: 500,
    });
    expect(errorSignature(error)).toBe("Error (500)");
    expect(errorSignature(error)).not.toContain("bad code");
    expect(errorSignature("raw string")).toBe("string");
  });
});

describe("readServerData", () => {
  it("returns data on success without logging", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(readServerData("test", async () => 42)).resolves.toBe(42);
    expect(log).not.toHaveBeenCalled();
  });

  it("logs only a safe signature and throws ServerDataError", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const failure = new Error("postgres://user:pass@host/db");
    await expect(
      readServerData("test read", async () => {
        throw failure;
      }),
    ).rejects.toBeInstanceOf(ServerDataError);
    expect(log).toHaveBeenCalledTimes(1);
    expect(log.mock.calls[0]?.[0]).toBe("[test read] Error");
    expect(String(log.mock.calls[0]?.[0])).not.toContain("postgres");
  });
});

describe("readServerDataOr", () => {
  it("returns the fallback and logs a safe signature on failure", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(
      readServerDataOr(
        "optional read",
        async () => {
          throw new RangeError("secret");
        },
        false,
      ),
    ).resolves.toBe(false);
    expect(log).toHaveBeenCalledWith("[optional read] RangeError");
  });
});

describe("logServerError", () => {
  it("formats scope and safe signature", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    logServerError("scope", new Error("hidden"));
    expect(log).toHaveBeenCalledWith("[scope] Error");
  });
});
