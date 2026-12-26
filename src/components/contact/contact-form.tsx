"use client";

import { useRef, useState, type FormEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CalendarClock,
  ChartColumn,
  CheckCircle2,
  Database,
  FolderOpen,
  LoaderCircle,
  Mail,
  MessageSquareText,
  Send,
  ShieldCheck,
  Table2,
  Tag,
  User,
} from "lucide-react";
import Link from "next/link";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { contactUs, type ContactResult } from "@/lib/actions/contact";
import { contactSchema, type ContactFormData } from "@/lib/schemas/contact";
import { cn } from "@/lib/utils";

/**
 * Contact form (Phase 5, DESIGN 14). Client component because it submits the
 * shared Zod schema through the Server Action and manages sending, error and
 * success states. The layout follows the owner-supplied contact design; mock
 * scheduling slots and response-time claims were removed because they are not
 * real facts (DESIGN 1.3.1 rank 2).
 */

const MESSAGE_LIMIT = 500;

const fieldBase =
  "min-h-11 w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground shadow-xs transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60";

const iconField = "pl-10";

const hintClasses = "text-xs leading-relaxed text-muted-foreground";
const errorHintClasses = "flex items-start gap-1 text-xs leading-relaxed text-destructive";

const topics = [
  { label: "Data Analyst role", icon: Database },
  { label: "Business Analyst role", icon: ChartColumn },
  { label: "MIS Analyst role", icon: Table2 },
  { label: "Project question", icon: FolderOpen },
] as const;

const introWindows = [
  "Weekday morning (IST)",
  "Weekday afternoon (IST)",
  "Weekday evening (IST)",
] as const;

type ContactMode = "message" | "intro";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [mode, setMode] = useState<ContactMode>("message");
  const [preferredWindow, setPreferredWindow] = useState<string>(introWindows[0]);
  const inFlight = useRef(false);
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    setFocus,
    control,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
  });

  const messageValue = useWatch({ control, name: "message" }) ?? "";

  const focusFirstInvalid = (fieldErrors: Record<string, string>): void => {
    const order: (keyof ContactFormData)[] = [
      "name",
      "email",
      "message",
      "subject",
    ];
    const first = order.find((field) => fieldErrors[field]);
    if (first) {
      setFocus(first);
    }
  };

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    setSubmitting(true);
    setAnnouncement(null);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append(
      "message",
      mode === "intro"
        ? `Preferred 20-minute window: ${preferredWindow}\n\n${data.message}`
        : data.message,
    );
    formData.append(
      "subject",
      mode === "intro"
        ? data.subject
          ? `${data.subject} · intro request`
          : `Intro request · ${preferredWindow}`
        : (data.subject ?? ""),
    );
    formData.append("honeypot", data.honeypot ?? "");
    try {
      const result: ContactResult = await contactUs(formData);
      if (result.status === "sent") {
        setSent(true);
        setSuccessMessage(result.message);
        return;
      }
      if (result.status === "invalid") {
        for (const [key, message] of Object.entries(result.errors)) {
          setError(key as keyof ContactFormData, { message });
        }
        focusFirstInvalid(result.errors);
        setAnnouncement("Please check the highlighted fields.");
        return;
      }
      setAnnouncement(result.message);
    } catch {
      setAnnouncement(
        "Sorry, your message could not be sent. Please try again later.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Guard synchronously against double-clicks / repeated Enter before React
    // has committed the disabled state.
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      await handleSubmit(onSubmit)(event);
    } finally {
      inFlight.current = false;
    }
  };

  const handleTopic = (topic: string): void => {
    if (activeTopic === topic) {
      setActiveTopic(null);
      setValue("subject", "", { shouldDirty: true });
      return;
    }
    setActiveTopic(topic);
    setValue("subject", topic, { shouldDirty: true });
  };

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="contact-success"
        className="rounded-2xl border border-border border-t-4 border-t-primary bg-card p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-success"
          >
            <CheckCircle2 className="size-5" />
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              {mode === "intro" ? "Intro request sent" : "Message sent"}
            </h2>
            <p className="text-base leading-relaxed text-foreground">
              {successMessage ?? "Thank you — your message is on its way."}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {mode === "intro"
                ? "Your preferred window was included in the request. A reply will follow by email to agree a time."
                : "I’ll reply to the email address you shared."}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
          <Button asChild>
            <Link href="/">Back home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/projects">Read the projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleFormSubmit}
      noValidate
      data-testid="contact-form"
      className="flex scroll-mt-24 flex-col gap-5 rounded-2xl border border-border border-t-4 border-t-primary bg-card p-5 shadow-sm sm:p-7 lg:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Send a message
          </h2>
          <p className="max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
            A direct note or a 20-minute intro.
          </p>
        </div>

        <div
          role="group"
          aria-label="Contact mode"
          className="inline-flex w-full shrink-0 self-start rounded-lg border border-border bg-muted p-1 sm:w-auto sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={mode === "message"}
            onClick={() => setMode("message")}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none",
              mode === "message"
                ? "border border-border bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <MessageSquareText aria-hidden="true" className="size-4" />
            Message
          </button>
          <button
            type="button"
            aria-pressed={mode === "intro"}
            onClick={() => setMode("intro")}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none",
              mode === "intro"
                ? "border border-border bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <CalendarClock aria-hidden="true" className="size-4" />
            Request intro
          </button>
        </div>
      </div>

      {announcement ? (
        <p
          role="status"
          className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm leading-relaxed text-destructive"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {announcement}
        </p>
      ) : null}

      <div className="flex flex-col gap-2">
        <span
          id="contact-topic-label"
          className="text-sm font-medium text-foreground"
        >
          Topic focus{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </span>
        <div
          role="group"
          aria-labelledby="contact-topic-label"
          className="flex flex-wrap gap-2"
        >
          {topics.map(({ label, icon: Icon }) => {
            const active = activeTopic === label;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => handleTopic(label)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted/60 text-foreground hover:bg-muted",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {mode === "intro" ? (
        <div className="flex flex-col gap-2 rounded-xl border border-border bg-muted/60 p-4">
          <span
            id="contact-window-label"
            className="text-sm font-medium text-foreground"
          >
            Preferred 20-minute window (IST)
          </span>
          <div
            role="group"
            aria-labelledby="contact-window-label"
            className="grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            {introWindows.map((window) => {
              const active = preferredWindow === window;
              return (
                <button
                  key={window}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPreferredWindow(window)}
                  className={cn(
                    "min-h-11 rounded-md border px-3 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background text-foreground hover:bg-card",
                  )}
                >
                  {window.replace(" (IST)", "")}
                </button>
              );
            })}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            A preference, not a confirmed booking. A reply will follow by email
            to agree a time.
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-sm font-medium text-foreground"
          >
            Name
          </label>
          <div className="relative">
            <User
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="contact-name"
              {...register("name", { required: true })}
              autoComplete="name"
              placeholder="Your name"
              disabled={submitting}
              className={cn(
                fieldBase,
                iconField,
                errors.name ? "border-destructive" : "border-input",
              )}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby="contact-name-hint"
            />
          </div>
          <span
            id="contact-name-hint"
            className={errors.name ? errorHintClasses : hintClasses}
          >
            {errors.name?.message ? (
              <>
                <AlertCircle
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0"
                />
                {errors.name.message}
              </>
            ) : (
              "Who should I reply to?"
            )}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="contact-email"
              {...register("email", { required: true })}
              autoComplete="email"
              type="email"
              inputMode="email"
              placeholder="you@domain.example"
              maxLength={254}
              disabled={submitting}
              className={cn(
                fieldBase,
                iconField,
                errors.email ? "border-destructive" : "border-input",
              )}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby="contact-email-hint"
            />
          </div>
          <span
            id="contact-email-hint"
            className={errors.email ? errorHintClasses : hintClasses}
          >
            {errors.email?.message ? (
              <>
                <AlertCircle
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0"
                />
                {errors.email.message}
              </>
            ) : (
              "Used only to reply to you"
            )}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-subject"
          className="text-sm font-medium text-foreground"
        >
          Subject{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <div className="relative">
          <Tag
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            id="contact-subject"
            {...register("subject")}
            placeholder="Pick a topic or type a subject"
            disabled={submitting}
            className={cn(
              fieldBase,
              iconField,
              errors.subject ? "border-destructive" : "border-input",
            )}
            aria-invalid={errors.subject ? true : undefined}
            aria-describedby={
              errors.subject ? "contact-subject-hint" : undefined
            }
          />
        </div>
        {errors.subject?.message ? (
          <span id="contact-subject-hint" className={errorHintClasses}>
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-3.5 shrink-0"
            />
            {errors.subject.message}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-foreground"
          >
            Message
          </label>
          <span
            aria-hidden="true"
            className="font-mono text-xs tracking-[0.08em] text-muted-foreground tabular-nums"
          >
            {messageValue.length} / {MESSAGE_LIMIT}
          </span>
        </div>
        <textarea
          id="contact-message"
          {...register("message", { required: true })}
          disabled={submitting}
          rows={5}
          maxLength={MESSAGE_LIMIT}
          placeholder="Share a bit about the role, the project, or your timeline."
          className={cn(
            "min-h-32 w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground shadow-xs transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60",
            errors.message ? "border-destructive" : "border-input",
          )}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby="contact-message-hint"
        />
        <span
          id="contact-message-hint"
          className={errors.message ? errorHintClasses : hintClasses}
        >
          {errors.message?.message ? (
            <>
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0"
              />
              {errors.message.message}
            </>
          ) : (
            "Include any relevant links or context. Maximum 500 characters."
          )}
        </span>
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <input
        type="text"
        {...register("honeypot")}
        hidden
        aria-hidden="true"
        tabIndex={-1}
        className="hidden"
      />

      <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="w-full gap-2 sm:w-auto"
        >
          {submitting ? (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 animate-spin motion-reduce:animate-none"
            />
          ) : mode === "intro" ? (
            <CalendarClock aria-hidden="true" className="size-4" />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {submitting
            ? "Sending…"
            : mode === "intro"
              ? "Request intro"
              : "Send message"}
        </Button>

        <p className="flex max-w-sm items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>
            Your message is saved in a database record used to reply to you.
            Your IP address is used briefly to limit spam.
          </span>
        </p>
      </div>
    </form>
  );
}
