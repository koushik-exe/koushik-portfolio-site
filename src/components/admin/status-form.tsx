"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Activity,
  AlertCircle,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  ExternalLink,
  Globe,
  Monitor,
  Moon,
  PanelTop,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { saveStatus } from "@/lib/actions/admin";
import { statusSchema, type StatusFormValues } from "@/lib/schemas/admin";
import {
  getStatusTone,
  statusToneOptions,
  type SiteStatusValue,
  type StatusTone,
} from "@/lib/status";

const MAX_LENGTH = 60;

/**
 * Suggested lines for the presets control. Each one comes from PROFILE.md:
 * the default entry-level target, the current ObjectWays role, and the three
 * published relocation cities.
 */
const STATUS_PRESETS: readonly { label: string; tone: StatusTone }[] = [
  { label: "Open to entry-level analyst roles", tone: "available" },
  { label: "Working at ObjectWays", tone: "working" },
  {
    label: "Open to analyst roles in Chennai, Bengaluru or Coimbatore",
    tone: "available",
  },
];

/**
 * Quick-fill chips under the field, matching the Stitch screen's inline
 * suggestions. Every line restates a PROFILE.md fact (the three target roles
 * and the current ObjectWays role); the mock's unsupported lines
 * ("Available for full-time", "Interviewing — open to offers", "Open to remote
 * & hybrid") are not reproduced (DESIGN 1.3.1 rank 2).
 */
const STATUS_SUGGESTIONS: readonly {
  label: string;
  tone: StatusTone;
  icon: LucideIcon;
}[] = [
  {
    label: "Open to Data Analyst roles",
    tone: "available",
    icon: Sparkles,
  },
  {
    label: "Open to Business Analyst roles",
    tone: "available",
    icon: Briefcase,
  },
  {
    label: "Open to MIS Analyst roles",
    tone: "available",
    icon: Compass,
  },
  {
    label: "Working at ObjectWays",
    tone: "working",
    icon: Building2,
  },
];

const toneIcons: Record<StatusTone, LucideIcon> = {
  available: Sparkles,
  working: Briefcase,
  closed: Moon,
};

const toneIconClasses: Record<StatusTone, string> = {
  available: "text-link",
  working: "text-success",
  closed: "text-muted-foreground",
};

export function StatusForm({ initial }: { initial: SiteStatusValue }) {
  const router = useRouter();
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<StatusFormValues>({
    resolver: zodResolver(statusSchema),
    mode: "onBlur",
    defaultValues: {
      label: initial.label,
      tone: initial.tone,
      visible: initial.visible,
    },
  });

  const label = useWatch({ control, name: "label" }) ?? "";
  const tone = useWatch({ control, name: "tone" }) ?? "available";
  const visible = useWatch({ control, name: "visible" }) ?? true;

  const previewLabel = label.trim();
  const toneOption = getStatusTone(tone);
  const previewLive = visible && previewLabel !== "";
  const progress = Math.min(
    100,
    Math.round((label.length / MAX_LENGTH) * 100),
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const applyStatusLine = (value: string, nextTone: StatusTone) => {
    setToast(null);
    setAnnouncement(null);
    setValue("label", value, { shouldDirty: true, shouldValidate: true });
    setValue("tone", nextTone, { shouldDirty: true, shouldValidate: true });
  };

  const applyPreset = () => {
    const currentIndex = STATUS_PRESETS.findIndex(
      (preset) => preset.label === label.trim(),
    );
    const next =
      STATUS_PRESETS[(currentIndex + 1) % STATUS_PRESETS.length];
    applyStatusLine(next.label, next.tone);
  };

  const handleReset = () => {
    setToast(null);
    setAnnouncement(null);
    reset({
      label: initial.label,
      tone: initial.tone,
      visible: initial.visible,
    });
  };

  const onSubmit: SubmitHandler<StatusFormValues> = async (data) => {
    setToast(null);
    setAnnouncement(null);

    const formData = new FormData();
    formData.set("label", data.label);
    formData.set("tone", data.tone);
    formData.set("visible", String(data.visible));

    const result = await saveStatus(formData);
    if (result.status === "invalid") {
      let first: keyof StatusFormValues | null = null;
      for (const [key, message] of Object.entries(result.errors)) {
        const field = key as keyof StatusFormValues;
        setError(field, { message });
        first ??= field;
      }
      if (first) setFocus(first);
      setAnnouncement("Please check the highlighted fields.");
      return;
    }
    if (result.status === "saved") {
      setAnnouncement(null);
      setToast("Status saved. The home page is updated.");
      router.refresh();
      return;
    }
    setAnnouncement(
      result.status === "error"
        ? result.message
        : "Could not save the status.",
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () => {
        setToast(null);
        setAnnouncement("Please check the highlighted fields.");
      })}
      noValidate
      className="space-y-6"
    >
      <div className="space-y-4">
        <section className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              Status
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              The availability line in the home page identity card. Save it here
              and the public page updates immediately.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isSubmitting}
              className="h-10 gap-2 border-border bg-card px-4 shadow-sm"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Reset
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 gap-2 bg-link px-4 text-primary-foreground shadow-sm hover:bg-[var(--link-hover)]"
            >
              <Check aria-hidden="true" className="size-4" />
              {isSubmitting ? "Saving…" : "Save status"}
            </Button>
          </div>
        </section>

        {announcement ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
            <span>{announcement}</span>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <section
            aria-labelledby="status-config-heading"
            className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none sm:p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-link"
                >
                  01
                </span>
                <h2
                  id="status-config-heading"
                  className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
                >
                  <Activity
                    aria-hidden="true"
                    className="size-[18px] shrink-0 text-link"
                  />
                  Status Configuration
                </h2>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={applyPreset}
                title="Insert a suggested status line"
                className="h-9 gap-1.5 rounded-full border-border bg-muted/40 px-3 text-xs font-medium text-muted-foreground shadow-none hover:bg-muted hover:text-foreground"
              >
                <Sparkles
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-link"
                />
                Presets
              </Button>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-4">
                <label
                  htmlFor="status-label"
                  className="text-sm font-medium text-foreground"
                >
                  Status line (Required)
                </label>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {label.length} / {MAX_LENGTH}
                </span>
              </div>
              <input
                id="status-label"
                type="text"
                maxLength={MAX_LENGTH}
                placeholder="e.g. Open to entry-level analyst roles"
                aria-required="true"
                aria-invalid={errors.label ? true : undefined}
                aria-describedby={
                  errors.label
                    ? "status-label-hint status-label-error"
                    : "status-label-hint"
                }
                className="min-h-11 w-full rounded-lg border border-border bg-card px-3.5 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card aria-invalid:border-destructive"
                {...register("label")}
              />
              <div
                aria-hidden="true"
                className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-muted"
              >
                <div
                  className="h-full rounded-full bg-link transition-[width] duration-200 motion-reduce:transition-none"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p
                id="status-label-hint"
                className="mt-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                Shown after &ldquo;Profile&rdquo; in the cover. Keep it to one
                short line, like &ldquo;Open to entry-level analyst
                roles&rdquo; or &ldquo;Working at ObjectWays&rdquo;.
              </p>
              {errors.label ? (
                <p
                  id="status-label-error"
                  className="mt-1.5 text-xs text-destructive"
                >
                  {errors.label.message}
                </p>
              ) : null}
              <div
                role="group"
                aria-label="Suggested status lines"
                className="mt-3 flex flex-wrap items-center gap-2"
              >
                {STATUS_SUGGESTIONS.map((suggestion) => {
                  const Icon = suggestion.icon;
                  return (
                    <Button
                      key={suggestion.label}
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isSubmitting}
                      onClick={() => applyStatusLine(suggestion.label, suggestion.tone)}
                      aria-label={`Use status line: ${suggestion.label}`}
                      className="h-9 gap-1.5 rounded-full border-border bg-muted/40 px-3 text-xs font-medium text-muted-foreground shadow-none hover:bg-muted hover:text-foreground"
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-link"
                      />
                      {suggestion.label}
                    </Button>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="status-tone-heading"
            className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none sm:p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-link"
              >
                02
              </span>
              <h2
                id="status-tone-heading"
                className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
              >
                <SlidersHorizontal
                  aria-hidden="true"
                  className="size-[18px] shrink-0 text-link"
                />
                Lamp Tone &amp; Visibility
              </h2>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-foreground">
                Tone
              </legend>
              <p
                id="status-tone-hint"
                className="mt-0.5 mb-3 text-xs leading-relaxed text-muted-foreground"
              >
                The lamp colour. The text always states the status, so colour is
                never the only signal.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {statusToneOptions.map((option) => {
                  const selected = tone === option.value;
                  const Icon = toneIcons[option.value];
                  return (
                    <label
                      key={option.value}
                      className={`relative flex cursor-pointer flex-col rounded-xl border p-3.5 transition-all duration-200 motion-reduce:transition-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background ${
                        selected
                          ? "border-link bg-link/10 shadow-[0_0_0_1px_var(--link)]"
                          : "border-border bg-card hover:bg-muted/40"
                      }`}
                    >
                      <input
                        type="radio"
                        value={option.value}
                        aria-describedby={
                          errors.tone
                            ? "status-tone-hint status-tone-error"
                            : "status-tone-hint"
                        }
                        className="sr-only"
                        {...register("tone")}
                      />
                      <span className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-2">
                          <Icon
                            aria-hidden="true"
                            className={`size-[15px] shrink-0 ${toneIconClasses[option.value]}`}
                          />
                          <span
                            aria-hidden="true"
                            className={`size-2.5 shrink-0 rounded-full ${option.dot}`}
                          />
                          <span className="text-sm font-medium text-foreground">
                            {option.label}
                          </span>
                        </span>
                        <CheckCircle2
                          aria-hidden="true"
                          className={`size-[18px] shrink-0 text-link transition-opacity ${
                            selected ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
                        {option.description}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.tone ? (
                <p
                  id="status-tone-error"
                  className="mt-1.5 text-xs text-destructive"
                >
                  {errors.tone.message}
                </p>
              ) : null}
            </fieldset>

            <div className="mt-6 border-t border-border pt-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <label
                    htmlFor="status-visible"
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground"
                  >
                    <Eye
                      aria-hidden="true"
                      className="size-4 shrink-0 text-link"
                    />
                    Show this line on the home page
                  </label>
                  <p
                    id="status-visible-hint"
                    className="mt-0.5 text-xs leading-relaxed text-muted-foreground"
                  >
                    Turn it off to leave only &ldquo;Profile&rdquo; in the cover
                    header. The row is kept, so you can switch it back on later.
                  </p>
                  {errors.visible ? (
                    <p
                      id="status-visible-error"
                      className="mt-1.5 text-xs text-destructive"
                    >
                      {errors.visible.message}
                    </p>
                  ) : null}
                </div>
                <span className="relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center">
                  <input
                    id="status-visible"
                    type="checkbox"
                    role="switch"
                    aria-describedby={
                      errors.visible
                        ? "status-visible-hint status-visible-error"
                        : "status-visible-hint"
                    }
                    aria-invalid={errors.visible ? true : undefined}
                    className="peer h-6 w-11 cursor-pointer appearance-none rounded-full border border-input bg-muted transition-colors checked:border-link checked:bg-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none motion-reduce:transition-none"
                    {...register("visible")}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full border border-border bg-card shadow-sm transition-transform peer-checked:translate-x-5 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </div>
          </section>
        </div>

        <div className="min-w-0 lg:sticky lg:top-32 lg:col-span-5">
          <section
            aria-labelledby="home-cover-preview-heading"
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border px-5 py-3.5">
              <h2
                id="home-cover-preview-heading"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Monitor
                  aria-hidden="true"
                  className="size-4 shrink-0 text-link"
                />
                {previewLive
                  ? "Live Home Cover Preview"
                  : "Home Cover Preview"}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded border border-border bg-muted/50 px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                  <Globe aria-hidden="true" className="size-3" />
                  Home cover
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.625rem] font-semibold ${
                    previewLive
                      ? "border-success/25 bg-success/10 text-success"
                      : "border-border bg-muted text-muted-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${
                      previewLive ? "bg-success" : "bg-muted-foreground"
                    }`}
                  />
                  {previewLive ? "Live" : "Hidden"}
                </span>
              </div>
            </div>

            <div className="status-dot-grid bg-muted/40 p-4 sm:p-6">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-border pb-4">
                  <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    Profile
                  </span>
                  {visible ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-border"
                      >
                        /
                      </span>
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`size-2 shrink-0 rounded-full ${toneOption.dot}`}
                        />
                        <span
                          className={`font-mono text-xs font-bold tracking-wide break-words uppercase ${
                            previewLabel
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {previewLabel
                            ? previewLabel.toUpperCase()
                            : "No status set"}
                        </span>
                      </span>
                    </>
                  ) : null}
                </div>

                <div aria-hidden="true" className="space-y-3 py-4">
                  <div className="h-5 w-40 max-w-full rounded bg-muted" />
                  <div className="space-y-1.5">
                    <div className="h-3 w-full rounded bg-muted/80" />
                    <div className="h-3 w-4/5 rounded bg-muted/80" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="h-10 rounded-lg border border-border bg-muted/40" />
                    <div className="h-10 rounded-lg border border-border bg-muted/40" />
                  </div>
                </div>

                <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                  Only this header line changes. The name, statement and ledgers
                  in the cover stay as they are.
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                    <PanelTop
                      aria-hidden="true"
                      className="size-3 shrink-0 text-link"
                    />
                    Public header bar
                  </span>
                  <Link
                    href="/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded font-mono text-xs text-link transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"
                  >
                    View home
                    <ExternalLink aria-hidden="true" className="size-3" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-border bg-card p-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full gap-2 bg-link px-4 text-primary-foreground shadow-sm hover:bg-[var(--link-hover)]"
              >
                <Check aria-hidden="true" className="size-4" />
                {isSubmitting ? "Saving…" : "Save status"}
              </Button>
            </div>
          </section>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-[min(22rem,calc(100vw-2rem))] items-start gap-2.5 rounded-xl border border-success/30 bg-card px-4 py-3 text-sm text-card-foreground shadow-lg transition-opacity duration-200 motion-reduce:transition-none ${
          toast ? "opacity-100" : "opacity-0"
        }`}
      >
        {toast ? (
          <>
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-success"
            />
            <span>{toast}</span>
          </>
        ) : null}
      </div>
    </form>
  );
}
