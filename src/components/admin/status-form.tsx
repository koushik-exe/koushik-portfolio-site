"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";

import {
  errorClasses,
  fieldClasses,
  hintClasses,
  inputClasses,
  labelClasses,
} from "@/components/admin/form-styles";
import { StatusLamp } from "@/components/home/status-lamp";
import { Button } from "@/components/ui/button";
import { saveStatus } from "@/lib/actions/admin";
import { statusSchema, type StatusFormValues } from "@/lib/schemas/admin";
import { statusToneOptions, type SiteStatusValue } from "@/lib/status";

type Announcement = { text: string; tone: "success" | "error" };

export function StatusForm({ initial }: { initial: SiteStatusValue }) {
  const router = useRouter();
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);

  const {
    control,
    register,
    handleSubmit,
    setError,
    setFocus,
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

  const onSubmit: SubmitHandler<StatusFormValues> = async (data) => {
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
      setAnnouncement({
        text: "Please check the highlighted fields.",
        tone: "error",
      });
      return;
    }
    if (result.status === "saved") {
      setAnnouncement({ text: "Status saved. The home page is updated.", tone: "success" });
      router.refresh();
      return;
    }
    setAnnouncement({
      text:
        result.status === "error"
          ? result.message
          : "Could not save the status.",
      tone: "error",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <section
        aria-label="Preview"
        className="rounded-xl border border-border bg-card p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
            Preview
          </p>
          <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
            Home cover
          </p>
        </div>
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-border pb-4 font-mono text-[0.6875rem] leading-relaxed tracking-[0.16em] uppercase">
          <span className="text-muted-foreground">Profile</span>
          {visible && previewLabel !== "" ? (
            <>
              <span aria-hidden="true" className="hidden text-border sm:inline">
                /
              </span>
              <StatusLamp label={previewLabel} tone={tone} visible />
            </>
          ) : (
            <>
              <span aria-hidden="true" className="hidden text-border sm:inline">
                /
              </span>
              <span className="text-muted-foreground">
                {visible ? "Your status line" : "Hidden on the home page"}
              </span>
            </>
          )}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Only this header line changes. The name, statement and ledgers in the
          cover stay as they are.
        </p>
      </section>

      <div className={fieldClasses}>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="status-label" className={labelClasses}>
            Status line (Required)
          </label>
          <span className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground tabular-nums">
            {label.length}/60
          </span>
        </div>
        <input
          id="status-label"
          maxLength={60}
          className={inputClasses}
          aria-invalid={errors.label ? true : undefined}
          aria-describedby={
            errors.label ? "status-label-hint status-label-error" : "status-label-hint"
          }
          {...register("label")}
        />
        <p id="status-label-hint" className={hintClasses}>
          Shown after “Profile” in the cover. Keep it to one short line, like
          “Open to entry-level analyst roles” or “Working at ObjectWays”.
        </p>
        {errors.label ? (
          <p id="status-label-error" className={errorClasses}>
            {errors.label.message}
          </p>
        ) : null}
      </div>

      <fieldset className={fieldClasses}>
        <legend className={labelClasses}>Tone</legend>
        <p className={hintClasses}>
          The lamp colour. The text always states the status, so colour is never
          the only signal.
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {statusToneOptions.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-start gap-3 rounded-md border border-border p-3 transition-colors duration-200 hover:bg-muted/30 has-[:checked]:border-foreground has-[:checked]:bg-muted/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background"
            >
              <input
                type="radio"
                value={option.value}
                className="mt-0.5 size-4 shrink-0 accent-primary focus-visible:outline-none"
                {...register("tone")}
              />
              <span>
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full ${option.dot}`}
                  />
                  {option.label}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {option.description}
                </span>
              </span>
            </label>
          ))}
        </div>
        {errors.tone ? (
          <p className={errorClasses}>{errors.tone.message}</p>
        ) : null}
      </fieldset>

      <div className="flex items-start gap-3 border-t border-border pt-5">
        <input
          id="status-visible"
          type="checkbox"
          className="mt-0.5 size-4 shrink-0 accent-primary"
          {...register("visible")}
        />
        <div>
          <label htmlFor="status-visible" className="text-sm font-medium text-foreground">
            Show this line on the home page
          </label>
          <p className={hintClasses}>
            Turn it off to leave only “Profile” in the cover header. The row is
            kept, so you can switch it back on later.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save status"}
        </Button>
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${
            announcement?.tone === "error"
              ? "text-destructive"
              : "text-muted-foreground"
          }`}
        >
          {announcement?.text ?? ""}
        </p>
      </div>
    </form>
  );
}
