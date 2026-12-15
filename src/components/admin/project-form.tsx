"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Briefcase,
  Check,
  Code2,
  Eye,
  FileText,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  Link2,
  Minus,
  Plus,
  SlidersHorizontal,
  Star,
  Tag,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  useForm,
  useWatch,
  type SubmitHandler,
  type UseFormRegisterReturn,
} from "react-hook-form";

import { saveProject } from "@/lib/actions/admin";
import {
  countWords,
  projectReadiness,
  slugifyProjectTitle,
} from "@/lib/admin/project-form";
import { projectSchema, type ProjectFormValues } from "@/lib/schemas/admin";

export type ProjectDefaults = {
  id: number;
  title: string;
  slug: string;
  type: string | null;
  status: string;
  tools: string[];
  summary: string;
  problem: string | null;
  approach: string | null;
  result: string;
  learned: string | null;
  repository: string | null;
  live: string | null;
  sortOrder: number;
  published: boolean;
  featured: boolean;
};

const STATUS_PRESETS: { value: string; icon: LucideIcon }[] = [
  { value: "Personal project", icon: User },
  { value: "Client work", icon: Briefcase },
  { value: "Open source", icon: GitBranch },
  { value: "Research", icon: FlaskConical },
];

const TYPE_SUGGESTIONS = ["Data Engineering", "Analytics", "ML Pipeline"];

const inputClasses =
  "h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/20 aria-invalid:border-destructive";

const textareaClasses =
  "w-full rounded-lg border border-input bg-card px-3.5 py-3 text-sm leading-relaxed text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/20 aria-invalid:border-destructive";

const hintClasses = "mt-1.5 text-xs leading-relaxed text-muted-foreground";
const errorClasses = "mt-1.5 text-xs text-destructive";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-link px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)] disabled:pointer-events-none disabled:opacity-60";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted";

const numberChip =
  "shrink-0 rounded border border-border bg-muted px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground";

export function ProjectForm({ initial }: { initial?: ProjectDefaults }) {
  const router = useRouter();
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [tools, setTools] = useState<string[]>(initial?.tools ?? []);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));

  const {
    register,
    handleSubmit,
    control,
    setError,
    setFocus,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    mode: "onBlur",
    defaultValues: {
      title: initial?.title ?? "",
      slug: initial?.slug ?? "",
      type: initial?.type ?? "",
      status: initial?.status ?? "Personal project",
      tools: initial?.tools.join(", ") ?? "",
      summary: initial?.summary ?? "",
      problem: initial?.problem ?? "",
      approach: initial?.approach ?? "",
      result: initial?.result ?? "",
      learned: initial?.learned ?? "",
      repository: initial?.repository ?? "",
      live: initial?.live ?? "",
      sortOrder: initial?.sortOrder ?? 0,
      published: initial?.published ?? false,
      featured: initial?.featured ?? false,
    },
  });

  const title = useWatch({ control, name: "title" }) ?? "";
  const slug = useWatch({ control, name: "slug" }) ?? "";
  const status = useWatch({ control, name: "status" }) ?? "Personal project";
  const summary = useWatch({ control, name: "summary" }) ?? "";
  const problem = useWatch({ control, name: "problem" }) ?? "";
  const approach = useWatch({ control, name: "approach" }) ?? "";
  const result = useWatch({ control, name: "result" }) ?? "";
  const learned = useWatch({ control, name: "learned" }) ?? "";
  const repository = useWatch({ control, name: "repository" }) ?? "";
  const live = useWatch({ control, name: "live" }) ?? "";
  const sortOrderValue = useWatch({ control, name: "sortOrder" });
  const published = useWatch({ control, name: "published" }) ?? false;
  const featured = useWatch({ control, name: "featured" }) ?? false;

  const editing = Boolean(initial);

  const statusOptions =
    initial?.status && !STATUS_PRESETS.some((p) => p.value === initial.status)
      ? [...STATUS_PRESETS, { value: initial.status, icon: Tag as LucideIcon }]
      : STATUS_PRESETS;

  const readiness = projectReadiness({
    title,
    slug,
    summary,
    result,
    repository,
    live,
    published,
  });

  const sortOrder = Number.isFinite(sortOrderValue) ? sortOrderValue : 0;
  const previewSlug = slug.trim() === "" ? "untitled-project" : slug;
  const previewTitle = title.trim() === "" ? "Untitled project" : title;

  const commitTools = (next: string[]) => {
    setTools(next);
    setValue("tools", next.join(", "), { shouldValidate: false });
  };

  const addTool = (raw: string) => {
    const tool = raw.replace(/,/g, "").trim();
    if (tool === "" || tools.includes(tool)) return;
    commitTools([...tools, tool]);
  };

  const stepSortOrder = (delta: number) => {
    const next = Math.min(999, Math.max(0, sortOrder + delta));
    setValue("sortOrder", next, { shouldValidate: false });
  };

  const onSubmit: SubmitHandler<ProjectFormValues> = async (data) => {
    setAnnouncement(null);
    const formData = new FormData();
    formData.set("id", initial ? String(initial.id) : "");
    for (const [key, value] of Object.entries(data)) {
      formData.set(key, String(value));
    }
    const result = await saveProject(formData);
    if (result.status === "invalid") {
      let first: keyof ProjectFormValues | null = null;
      for (const [key, message] of Object.entries(result.errors)) {
        const field = key as keyof ProjectFormValues;
        setError(field, { message });
        first ??= field;
      }
      if (first) setFocus(first);
      setAnnouncement("Please check the highlighted fields.");
      return;
    }
    if (result.status === "saved") {
      router.push("/admin/projects");
      router.refresh();
      return;
    }
    setAnnouncement(
      result.status === "error" ? result.message : "Could not save the project.",
    );
  };

  return (
    <form
      id="project-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-8"
    >
      <div className="border-b border-border pb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <Link
              href="/admin/projects"
              className="mb-3 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-link"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              Projects
            </Link>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
              {editing ? "Edit project" : "New project"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {editing
                ? "Update the case study, links and visibility."
                : "Create a new case study or portfolio entry."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/admin/projects" className={`${secondaryButton} h-10`}>
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${primaryButton} h-10`}
            >
              <Check aria-hidden="true" className="size-4" />
              {isSubmitting
                ? "Saving…"
                : editing
                  ? "Save changes"
                  : "Save project"}
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[0.6875rem]">
            {readiness.steps.map((step, index) => (
              <span key={step.number} className="inline-flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-border">
                    /
                  </span>
                ) : null}
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    step.done ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full ${
                      step.done ? "bg-link" : "bg-border"
                    }`}
                  />
                  <span>
                    {step.number} {step.label}
                  </span>
                  <span className="sr-only">
                    {step.done ? " — complete" : " — not complete"}
                  </span>
                </span>
              </span>
            ))}
          </div>

          <div className="flex min-w-52 items-center gap-3">
            <div
              role="progressbar"
              aria-label="Required fields completed"
              aria-valuemin={0}
              aria-valuemax={readiness.total}
              aria-valuenow={readiness.filled}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
            >
              <div
                className="h-full rounded-full bg-link transition-[width] duration-300 motion-reduce:transition-none"
                style={{
                  width: `${(readiness.filled / readiness.total) * 100}%`,
                }}
              />
            </div>
            <span className="font-mono text-[0.6875rem] whitespace-nowrap text-muted-foreground">
              {readiness.filled}/{readiness.total} required
            </span>
          </div>
        </div>
      </div>

      {announcement ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
        >
          {announcement}
        </p>
      ) : null}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <StudioCard step="01" icon={Layers} title="Core Identity">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="project-title"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Title{" "}
                  <span className="font-normal text-muted-foreground">
                    (Required)
                  </span>
                </label>
                <input
                  id="project-title"
                  {...register("title", {
                    onChange: (event) => {
                      if (!slugTouched) {
                        setValue("slug", slugifyProjectTitle(event.target.value), {
                          shouldValidate: false,
                        });
                      }
                    },
                  })}
                  className={inputClasses}
                  placeholder="e.g. Revenue Forecasting Pipeline"
                  aria-invalid={errors.title ? true : undefined}
                  aria-describedby={
                    errors.title ? "project-error-title" : undefined
                  }
                />
                {errors.title?.message ? (
                  <p id="project-error-title" className={errorClasses}>
                    {errors.title.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="project-slug"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Slug{" "}
                  <span className="font-normal text-muted-foreground">
                    (Required)
                  </span>
                </label>
                <div
                  className={`flex items-stretch overflow-hidden rounded-lg border bg-card transition-colors focus-within:border-link focus-within:ring-[3px] focus-within:ring-ring/20 ${
                    errors.slug ? "border-destructive" : "border-input"
                  }`}
                >
                  <span className="flex items-center gap-1.5 border-r border-border bg-muted px-3.5 font-mono text-xs text-muted-foreground select-none">
                    <Link2 aria-hidden="true" className="size-3.5" />
                    /projects/
                  </span>
                  <input
                    id="project-slug"
                    {...register("slug", {
                      onChange: (event) =>
                        setSlugTouched(event.target.value.trim().length > 0),
                    })}
                    className="h-11 w-full border-0 bg-transparent px-3.5 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus:ring-0"
                    placeholder="revenue-forecasting-pipeline"
                    aria-invalid={errors.slug ? true : undefined}
                    aria-describedby={
                      errors.slug
                        ? "project-hint-slug project-error-slug"
                        : "project-hint-slug"
                    }
                  />
                </div>
                <p id="project-hint-slug" className={hintClasses}>
                  Lowercase letters, numbers and hyphens. Used in
                  /projects/&lt;slug&gt;.
                </p>
                {errors.slug?.message ? (
                  <p id="project-error-slug" className={errorClasses}>
                    {errors.slug.message}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <fieldset
                  className="min-w-0"
                  aria-invalid={errors.status ? true : undefined}
                  aria-describedby={
                    errors.status ? "project-error-status" : undefined
                  }
                >
                  <legend className="mb-2 block text-sm font-medium text-foreground">
                    Status{" "}
                    <span className="font-normal text-muted-foreground">
                      (Required)
                    </span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {statusOptions.map(({ value, icon: Icon }) => (
                      <label key={value} className="min-w-0">
                        <input
                          type="radio"
                          value={value}
                          {...register("status")}
                          className="peer sr-only"
                        />
                        <span className="flex w-full items-center gap-1.5 rounded-lg border border-input bg-card px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted peer-checked:border-link peer-checked:bg-accent peer-checked:text-link peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-card">
                          <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                          <span className="truncate">{value}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.status?.message ? (
                    <p id="project-error-status" className={errorClasses}>
                      {errors.status.message}
                    </p>
                  ) : null}
                </fieldset>

                <div className="min-w-0">
                  <label
                    htmlFor="project-type"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Type{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="project-type"
                    {...register("type")}
                    className={inputClasses}
                    placeholder="e.g. Data Engineering"
                    aria-invalid={errors.type ? true : undefined}
                    aria-describedby={
                      errors.type ? "project-error-type" : undefined
                    }
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {TYPE_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() =>
                          setValue("type", suggestion, { shouldValidate: false })
                        }
                        className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground transition-colors hover:border-link/50 hover:text-link"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                  {errors.type?.message ? (
                    <p id="project-error-type" className={errorClasses}>
                      {errors.type.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <label
                    htmlFor="project-tools-input"
                    className="block text-sm font-medium text-foreground"
                  >
                    Tools{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </label>
                  <span className="font-mono text-[0.6875rem] text-link">
                    + Add via Enter or comma
                  </span>
                </div>
                <div className="flex min-h-11 w-full flex-wrap items-center gap-2 rounded-lg border border-input bg-card px-3 py-1.5 transition-colors focus-within:border-link focus-within:ring-[3px] focus-within:ring-ring/20">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1.5 rounded-full border border-link/30 bg-accent py-0.5 pr-1 pl-2.5 font-mono text-xs text-foreground"
                    >
                      {tool}
                      <button
                        type="button"
                        aria-label={`Remove ${tool}`}
                        onClick={() =>
                          commitTools(tools.filter((item) => item !== tool))
                        }
                        className="rounded-full p-0.5 text-link transition-colors hover:bg-link/10"
                      >
                        <X aria-hidden="true" className="size-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    id="project-tools-input"
                    type="text"
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === ",") {
                        event.preventDefault();
                        addTool(event.currentTarget.value);
                        event.currentTarget.value = "";
                      } else if (
                        event.key === "Backspace" &&
                        event.currentTarget.value === "" &&
                        tools.length > 0
                      ) {
                        commitTools(tools.slice(0, -1));
                      }
                    }}
                    className="h-8 min-w-36 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus:ring-0"
                    placeholder="SQL, Excel, Python"
                  />
                  <input type="hidden" {...register("tools")} />
                </div>
                <p className={hintClasses}>Separate tools with commas.</p>
                {errors.tools?.message ? (
                  <p className={errorClasses}>{errors.tools.message}</p>
                ) : null}
              </div>
            </div>
          </StudioCard>

          <StudioCard
            step="02"
            icon={FileText}
            title="Case Study Narrative"
            aside={
              <span className="hidden rounded border border-border bg-muted px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground sm:inline-flex">
                Plain text
              </span>
            }
          >
            <div className="space-y-5">
              <NarrativeField
                id="project-summary"
                label="Summary"
                required
                rows={3}
                value={summary}
                placeholder="A concise overview of what you built and why it matters..."
                registration={register("summary")}
                error={errors.summary?.message}
              />
              <NarrativeField
                id="project-problem"
                label="Problem"
                rows={3}
                value={problem}
                placeholder="What specific bottleneck, gap, or question did this project address?"
                registration={register("problem")}
                error={errors.problem?.message}
              />
              <NarrativeField
                id="project-approach"
                label="Approach"
                rows={3}
                value={approach}
                placeholder="How did you structure the data, architecture, or workflow?"
                registration={register("approach")}
                error={errors.approach?.message}
              />
              <NarrativeField
                id="project-result"
                label="Result"
                required
                rows={3}
                value={result}
                placeholder="Quantifiable impact or concrete outcome..."
                registration={register("result")}
                error={errors.result?.message}
                hint={
                  <>
                    Only outcomes that exist. If none are measured, say
                    &ldquo;No measured result yet.&rdquo;
                  </>
                }
              />
              <NarrativeField
                id="project-learned"
                label="What I learned"
                rows={3}
                value={learned}
                placeholder="Key technical or product takeaways..."
                registration={register("learned")}
                error={errors.learned?.message}
              />
            </div>
          </StudioCard>

          <StudioCard step="03" icon={Link2} title="Links & References">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="project-repository"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Repository URL{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <div className="relative">
                  <Code2
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="project-repository"
                    {...register("repository")}
                    className={`${inputClasses} pl-10 font-mono text-xs`}
                    placeholder="https://github.com/..."
                    inputMode="url"
                    aria-invalid={errors.repository ? true : undefined}
                  />
                </div>
                {errors.repository?.message ? (
                  <p className={errorClasses}>{errors.repository.message}</p>
                ) : null}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="project-live"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Live URL{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <div className="relative">
                  <Globe
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="project-live"
                    {...register("live")}
                    className={`${inputClasses} pl-10 font-mono text-xs`}
                    placeholder="https://..."
                    inputMode="url"
                    aria-invalid={errors.live ? true : undefined}
                  />
                </div>
                {errors.live?.message ? (
                  <p className={errorClasses}>{errors.live.message}</p>
                ) : null}
              </div>
            </div>
          </StudioCard>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:col-span-4">
          <StudioCard
            title="Publishing & Visibility"
            trailing={
              <SlidersHorizontal
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
            }
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full transition-colors ${
                      published ? "bg-success" : "bg-border"
                    }`}
                  />
                  <div className="min-w-0">
                    <label
                      htmlFor="project-published"
                      className="block cursor-pointer text-sm font-medium text-foreground"
                    >
                      Published
                    </label>
                    <span className="block text-xs text-muted-foreground">
                      Visible on the public portfolio
                    </span>
                  </div>
                </div>
                <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
                  <input
                    id="project-published"
                    type="checkbox"
                    role="switch"
                    {...register("published")}
                    className="peer h-6 w-11 cursor-pointer appearance-none rounded-full border border-input bg-muted transition-colors checked:border-success checked:bg-success focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full border border-border bg-card shadow-sm transition-transform peer-checked:translate-x-5"
                  />
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Star
                    aria-hidden="true"
                    className={`size-4 shrink-0 ${
                      featured ? "fill-current text-link" : "text-link/60"
                    }`}
                  />
                  <div className="min-w-0">
                    <label
                      htmlFor="project-featured"
                      className="block cursor-pointer text-sm font-medium text-foreground"
                    >
                      Featured on the home page
                    </label>
                    <span className="block text-xs text-muted-foreground">
                      Pinned to the home showcase
                    </span>
                  </div>
                </div>
                <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
                  <input
                    id="project-featured"
                    type="checkbox"
                    role="switch"
                    {...register("featured")}
                    className="peer h-6 w-11 cursor-pointer appearance-none rounded-full border border-input bg-muted transition-colors checked:border-link checked:bg-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full border border-border bg-card shadow-sm transition-transform peer-checked:translate-x-5"
                  />
                </span>
              </div>

              <div className="border-t border-border pt-4">
                <label
                  htmlFor="project-sort-order"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Sort order
                </label>
                <div className="flex items-center justify-between rounded-lg border border-input bg-muted p-1">
                  <button
                    type="button"
                    aria-label="Decrease sort order"
                    onClick={() => stepSortOrder(-1)}
                    className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted"
                  >
                    <Minus aria-hidden="true" className="size-4" />
                  </button>
                  <input
                    id="project-sort-order"
                    type="number"
                    min={0}
                    max={999}
                    inputMode="numeric"
                    {...register("sortOrder", { valueAsNumber: true })}
                    className="w-20 border-0 bg-transparent text-center font-mono text-sm text-foreground tabular-nums outline-none focus:ring-0"
                    aria-invalid={errors.sortOrder ? true : undefined}
                  />
                  <button
                    type="button"
                    aria-label="Increase sort order"
                    onClick={() => stepSortOrder(1)}
                    className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted"
                  >
                    <Plus aria-hidden="true" className="size-4" />
                  </button>
                </div>
                <p className={hintClasses}>Lower numbers appear first.</p>
                {errors.sortOrder?.message ? (
                  <p className={errorClasses}>{errors.sortOrder.message}</p>
                ) : null}
              </div>
            </div>
          </StudioCard>

          <section className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex min-w-0 items-center gap-2">
                <Eye aria-hidden="true" className="size-4 shrink-0 text-link" />
                <h2 className="truncate font-mono text-[0.6875rem] tracking-wider text-muted-foreground uppercase">
                  Live Card Preview
                </h2>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] transition-colors ${
                  published
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {published ? "Published" : "Draft"}
              </span>
            </div>
            <div className="overflow-hidden rounded-lg border border-border bg-background">
              <div
                aria-hidden="true"
                className="relative flex h-20 flex-col justify-between overflow-hidden border-b border-border bg-gradient-to-br from-accent via-card to-muted p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-border" />
                    <span className="size-1.5 rounded-full bg-border" />
                    <span className="size-1.5 rounded-full bg-border" />
                  </div>
                  <span className="rounded border border-border bg-card/80 px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground">
                    CASE STUDY
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-2/3 rounded bg-foreground/15" />
                  <div className="h-1.5 w-1/2 rounded bg-foreground/10" />
                </div>
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[0.6875rem] text-link">
                    {status || "Personal project"}
                  </span>
                  {featured ? (
                    <Star
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-current text-link"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base leading-snug font-semibold tracking-tight text-foreground">
                    {previewTitle}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-[0.6875rem] text-muted-foreground">
                    /projects/{previewSlug}
                  </p>
                </div>
                {tools.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[0.6875rem] text-muted-foreground"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="space-y-2.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`${primaryButton} h-11 w-full`}
              >
                <Check aria-hidden="true" className="size-4" />
                {isSubmitting
                  ? "Saving…"
                  : editing
                    ? "Save changes"
                    : "Save project"}
              </button>
              <Link
                href="/admin/projects"
                className={`${secondaryButton} h-11 w-full`}
              >
                Cancel
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}

function StudioCard({
  step,
  icon: Icon,
  title,
  aside,
  trailing,
  children,
}: {
  step?: string;
  icon?: LucideIcon;
  title: string;
  aside?: React.ReactNode;
  trailing?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon ? (
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-link"
            >
              <Icon className="size-4" />
            </span>
          ) : null}
          <h2 className="truncate text-base font-semibold tracking-tight text-foreground">
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {aside}
          {trailing}
          {step ? <span className={numberChip}>{step}</span> : null}
        </div>
      </div>
      {children}
    </section>
  );
}

function NarrativeField({
  id,
  label,
  required = false,
  rows,
  value,
  placeholder,
  registration,
  error,
  hint,
}: {
  id: string;
  label: string;
  required?: boolean;
  rows: number;
  value: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: React.ReactNode;
}) {
  const counterId = `${id}-counter`;
  const errorId = `${id}-error`;
  const describedBy = error ? `${counterId} ${errorId}` : counterId;
  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-foreground"
        >
          {label}{" "}
          <span className="font-normal text-muted-foreground">
            ({required ? "Required" : "optional"})
          </span>
        </label>
        <span
          id={counterId}
          className="font-mono text-[0.6875rem] text-muted-foreground tabular-nums"
        >
          {value.length} chars · {countWords(value)} words
        </span>
      </div>
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        className={textareaClasses}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...registration}
      />
      {hint ? <p className={hintClasses}>{hint}</p> : null}
      {error ? (
        <p id={errorId} className={errorClasses}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
