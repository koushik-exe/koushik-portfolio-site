import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createMessage: vi.fn(),
  sendEmail: vi.fn(),
  limit: vi.fn(),
}));

vi.mock("next/headers", () => ({
  headers: async () =>
    new Headers({
      "x-vercel-forwarded-for": "203.0.113.10",
      "x-forwarded-for": "198.51.100.1, 203.0.113.10",
    }),
}));

vi.mock("@/lib/db", () => ({
  prisma: {
    message: {
      create: mocks.createMessage,
    },
  },
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: mocks.sendEmail };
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

import { contactUs } from "./contact";

const valid = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "",
  message: "Hello, I would like to discuss a data analyst role.",
};

function formData(overrides: Record<string, string> = {}): FormData {
  const data = { ...valid, ...overrides };
  const form = new FormData();
  for (const [key, value] of Object.entries(data)) {
    form.append(key, value);
  }
  return form;
}

let errorSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("CONTACT_EMAIL", "owner@example.com");
  vi.stubEnv("CONTACT_FROM", "Portfolio <portfolio@example.com>");
  vi.stubEnv("RESEND_API_KEY", "re_placeholder");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://upstash.example");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "placeholder-token");
  mocks.createMessage.mockResolvedValue({ id: "msg_1" });
  mocks.sendEmail.mockResolvedValue({ data: { id: "email_1" }, error: null });
  mocks.limit.mockResolvedValue({ success: true });
  errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  errorSpy.mockRestore();
});

describe("contactUs", () => {
  it("rate limits before saving and sending, using the trusted client IP", async () => {
    const result = await contactUs(formData({ subject: "Data role" }));

    expect(result.status).toBe("sent");
    expect(mocks.limit).toHaveBeenCalledWith("contact:203.0.113.10");
    expect(mocks.createMessage).toHaveBeenCalledWith({
      data: {
        name: "Test Visitor",
        email: "visitor@example.com",
        message: valid.message,
        subject: "Data role",
      },
    });
    expect(mocks.sendEmail).toHaveBeenCalledOnce();
    const payload = mocks.sendEmail.mock.calls[0]?.[0] as Record<string, unknown>;
    expect(payload).toMatchObject({
      to: "owner@example.com",
      from: "Portfolio <portfolio@example.com>",
      replyTo: "visitor@example.com",
      subject: "Data role",
    });
    expect(String(payload.text)).toContain(valid.message);

    expect(mocks.limit.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.createMessage.mock.invocationCallOrder[0]!,
    );
    expect(mocks.createMessage.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.sendEmail.mock.invocationCallOrder[0]!,
    );
  });

  it("rejects an invalid email without touching the limiter, database or Resend", async () => {
    const result = await contactUs(formData({ email: "not-an-email" }));

    expect(result.status).toBe("invalid");
    if (result.status === "invalid") {
      expect(result.errors.email).toBeTruthy();
    }
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.createMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("rejects an email longer than 254 characters before any side effect", async () => {
    const result = await contactUs(
      formData({ email: `${"a".repeat(250)}@example.com` }),
    );

    expect(result.status).toBe("invalid");
    if (result.status === "invalid") {
      expect(result.errors.email).toBe("Email is too long.");
    }
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.createMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("returns rate_limited without saving or sending when the limiter rejects", async () => {
    mocks.limit.mockResolvedValue({ success: false });

    const result = await contactUs(formData());

    expect(result.status).toBe("rate_limited");
    expect(mocks.createMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("never reports success when Resend returns an API error", async () => {
    mocks.sendEmail.mockResolvedValue({
      data: null,
      error: {
        name: "validation_error",
        message: "Invalid from address",
        statusCode: 422,
      },
    });

    const result = await contactUs(formData());

    expect(result.status).toBe("failed");
    expect(mocks.createMessage).toHaveBeenCalledOnce();
    expect(errorSpy).toHaveBeenCalledWith(
      "contact form: Resend send failed",
      "validation_error",
    );
  });

  it("never reports success when Resend throws", async () => {
    mocks.sendEmail.mockRejectedValue(new Error("network unavailable"));

    const result = await contactUs(formData());

    expect(result.status).toBe("failed");
    expect(errorSpy).toHaveBeenCalledWith(
      "contact form: Resend send failed",
      "Error",
    );
  });

  it("still sends the email when saving the Message row fails", async () => {
    mocks.createMessage.mockRejectedValue(new Error("database unavailable"));

    const result = await contactUs(formData());

    expect(result.status).toBe("sent");
    expect(mocks.sendEmail).toHaveBeenCalledOnce();
    expect(errorSpy).toHaveBeenCalledWith(
      "contact form: Message save failed",
      "Error",
    );
  });

  it("fails closed in production when required environment variables are missing", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "");

    const result = await contactUs(formData());

    expect(result.status).toBe("failed");
    if (result.status === "failed") {
      expect(result.message).toContain("could not be sent");
    }
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.createMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("returns the development configuration message without saving or sending when env is missing", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("RESEND_API_KEY", "");

    const result = await contactUs(formData());

    expect(result).toEqual({
      status: "failed",
      message: "Email is not configured yet.",
    });
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.createMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("gives bots a normal success without touching the limiter, database or Resend", async () => {
    const result = await contactUs(formData({ honeypot: "spam" }));

    expect(result.status).toBe("sent");
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.createMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });
});
