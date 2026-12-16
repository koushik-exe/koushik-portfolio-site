"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ChartColumn,
  ChartLine,
  Check,
  Code,
  Columns2,
  Eye,
  FilePenLine,
  FileText,
  Globe,
  Pencil,
  SlidersHorizontal,
  Table2,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";

import {
  addTags,
  COMPONENT_SNIPPETS,
  previewBlocks,
  removeTag,
  requiredCount,
  slugify,
  type PreviewBlock,
} from "@/lib/admin/post-editor";
import { estimateReadMinutes } from "@/lib/admin/post-analytics";
import { previewComponent } from "@/lib/admin/component-preview";
import { savePost } from "@/lib/actions/admin";
import { BarChart } from "@/components/blog/bar-chart";
import { DataTable } from "@/components/blog/data-table";
import { LineChart } from "@/components/blog/line-chart";
import { countProseWords } from "@/lib/blog/reading-time";
import {
  parseCommaList,
  postSchema,
  type PostFormValues,
} from "@/lib/schemas/admin";

export type PostDefaults = {
  id: number;
  title: string;
  slug: string;
  description: string;
  publishedAt: Date | null;
  tags: string[];
  source: string;
  published: boolean;
};

type Mode = "write" | "split";

const fieldClasses =
  "min-h-11 w-full rounded-lg border border-border bg-card px-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:border-destructive";

const labelClasses = "block text-sm font-medium text-foreground";
const hintClasses = "text-xs leading-relaxed text-muted-foreground";
const errorClasses = "text-xs text-destructive";
const focusRing =
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const primaryButton = `inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-link px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)] disabled:pointer-events-none disabled:opacity-60 ${focusRing}`;
const quietButton = `inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted ${focusRing}`;

const insertPills: {
  key: keyof typeof COMPONENT_SNIPPETS;
  label: string;
  icon: LucideIcon;
  iconClass: string;
}[] = [
  { key: "datatable", label: "DataTable", icon: Table2, iconClass: "text-link" },
  {
    key: "barchart",
    label: "BarChart",
    icon: ChartColumn,
    iconClass: "text-success",
  },
  {
    key: "linechart",
    label: "LineChart",
    icon: ChartLine,
    iconClass: "text-link",
  },
];

export function PostForm({
  initial,
  starter,
}: {
  initial?: PostDefaults;
  starter?: { label: string; source: string; tags: string };
}) {
  const router = useRouter();
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("write");
  const [slugEdited, setSlugEdited] = useState(
    () => (initial?.slug ?? "").trim() !== "",
  );
  const [tagDraft, setTagDraft] = useState("");
  const sourceRef = useRef<HTMLTextAreaElement | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    mode: "onBlur",
    defaultValues: {
      title: initial?.title ?? "",
      slug: initial?.slug ?? "",
      description: initial?.description ?? "",
      publishedAt: initial?.publishedAt
        ? initial.publishedAt.toISOString().slice(0, 10)
        : "",
      tags: initial?.tags.join(", ") ?? starter?.tags ?? "",
      source: initial?.source ?? starter?.source ?? "",
      published: initial?.published ?? false,
    },
  });

  const title = useWatch({ control, name: "title" }) ?? "";
  const slug = useWatch({ control, name: "slug" }) ?? "";
  const description = useWatch({ control, name: "description" }) ?? "";
  const source = useWatch({ control, name: "source" }) ?? "";
  const tagsValue = useWatch({ control, name: "tags" }) ?? "";
  const published = useWatch({ control, name: "published" }) ?? false;

  const tags = useMemo(() => parseCommaList(tagsValue), [tagsValue]);
  const words = useMemo(() => countProseWords(source), [source]);
  const minutes = estimateReadMinutes(words);
  const required = requiredCount({ title, description, source });
  const blocks = useMemo(
    () => (mode === "split" ? previewBlocks(source) : []),
    [mode, source],
  );

  const titleField = register("title");
  const slugField = register("slug");
  const sourceField = register("source");
  const publishedAtField = register("publishedAt");

  const onSubmit: SubmitHandler<PostFormValues> = async (data) => {
    setAnnouncement(null);
    const formData = new FormData();
    formData.set("id", initial ? String(initial.id) : "");
    for (const [key, value] of Object.entries(data)) {
      formData.set(key, String(value));
    }
    const result = await savePost(formData);
    if (result.status === "invalid") {
      let first: keyof PostFormValues | null = null;
      for (const [key, message] of Object.entries(result.errors)) {
        const field = key as keyof PostFormValues;
        setError(field, { message });
        first ??= field;
      }
      if (first) setFocus(first);
      setAnnouncement("Please check the highlighted fields.");
      return;
    }
    if (result.status === "saved") {
      router.push("/admin/posts");
      router.refresh();
      return;
    }
    setAnnouncement(
      result.status === "error" ? result.message : "Could not save the post.",
    );
  };

  const commitTagDraft = () => {
    if (tagDraft.trim() === "") return;
    const next = addTags(tags, tagDraft);
    setValue("tags", next.join(", "), { shouldDirty: true });
    setTagDraft("");
  };

  const onTagKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "," || event.key === "Enter") {
      event.preventDefault();
      commitTagDraft();
      return;
    }
    if (event.key === "Backspace" && tagDraft === "" && tags.length > 0) {
      event.preventDefault();
      setValue("tags", removeTag(tags, tags[tags.length - 1]).join(", "), {
        shouldDirty: true,
      });
    }
  };

  const insertSnippet = (snippet: string) => {
    const element = sourceRef.current;
    const start = element?.selectionStart ?? source.length;
    const end = element?.selectionEnd ?? source.length;
    const before = source.slice(0, start);
    const after = source.slice(end);
    const prefix = before !== "" && !before.endsWith("\n") ? "\n\n" : "";
    const next = `${before}${prefix}${snippet}\n${after}`;
    setValue("source", next, { shouldDirty: true, shouldValidate: false });
    setMode("split");
    const caret = (before + prefix + snippet).length;
    requestAnimationFrame(() => {
      element?.focus();
      element?.setSelectionRange(caret, caret);
    });
  };

  const editing = initial !== undefined;
  const saveLabel = editing ? "Save changes" : "Save post";
  const previewTitle = title.trim() === "" ? "Untitled post" : title.trim();
  const previewSlug = slug.trim() === "" ? "untitled-post" : slug.trim();
  const previewDescription =
    description.trim() === ""
      ? "Your article description will appear here as a summary on the /blog index."
      : description.trim();

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div>
        <Link
          href="/admin/posts"
          className={`inline-flex min-h-11 items-center gap-1.5 rounded text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-link ${focusRing}`}
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Posts
        </Link>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              {editing ? "Edit post" : "New post"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {editing
                ? "Update this article and its metadata for"
                : "Write a technical article or case study for"}{" "}
              <span className="font-mono text-foreground">/blog</span>.
            </p>
            {starter ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Started from the {starter.label} outline. Replace the prompts
                with your own findings.
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {editing ? (
              <Link
                href={`/admin/posts/${initial.id}/preview`}
                className={quietButton}
              >
                <Eye aria-hidden="true" className="size-4" />
                Preview
              </Link>
            ) : null}
            <Link href="/admin/posts" className={quietButton}>
              <X aria-hidden="true" className="size-4" />
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButton}
            >
              <Check aria-hidden="true" className="size-4" />
              {isSubmitting ? "Saving" : saveLabel}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 py-2.5 shadow-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <FileText aria-hidden="true" className="size-3.5 text-link" />
              01 Post Identity
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span
              className={`inline-flex items-center gap-1.5 ${
                tags.length > 0 || published
                  ? "font-medium text-foreground"
                  : ""
              }`}
            >
              <SlidersHorizontal
                aria-hidden="true"
                className="size-3.5"
              />
              02 Metadata &amp; Tags
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span
              className={`inline-flex items-center gap-1.5 ${
                source.trim() !== "" ? "font-medium text-foreground" : ""
              }`}
            >
              <Code aria-hidden="true" className="size-3.5" />
              03 MDX Content
            </span>
          </div>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs ${
              required === 3
                ? "border-success/30 bg-success/10 font-medium text-success"
                : "border-border bg-muted text-muted-foreground"
            }`}
          >
            {required}/3 required
          </span>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="mt-3 empty:hidden text-sm text-destructive"
        >
          {announcement}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-8">
          <section
            id="identity"
            aria-labelledby="identity-heading"
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-2.5 border-b border-border px-5 py-4 sm:px-6">
              <FileText aria-hidden="true" className="size-4 text-link" />
              <h2
                id="identity-heading"
                className="font-heading text-lg font-semibold"
              >
                01 Post Identity
              </h2>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="space-y-1.5">
                <label htmlFor="post-title" className={labelClasses}>
                  Title{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (Required)
                  </span>
                </label>
                <input
                  id="post-title"
                  type="text"
                  placeholder="e.g. Optimizing SQL Window Functions"
                  {...titleField}
                  onChange={(event) => {
                    titleField.onChange(event);
                    if (!slugEdited) {
                      setValue("slug", slugify(event.target.value), {
                        shouldDirty: true,
                      });
                    }
                  }}
                  className={fieldClasses}
                  aria-invalid={errors.title ? true : undefined}
                  aria-describedby={errors.title ? "post-error-title" : undefined}
                />
                {errors.title?.message ? (
                  <p id="post-error-title" className={errorClasses}>
                    {errors.title.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="post-slug" className={labelClasses}>
                  Slug{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (Required)
                  </span>
                </label>
                <div className="flex overflow-hidden rounded-lg border border-border bg-card transition-colors focus-within:border-link focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
                  <span className="inline-flex select-none items-center border-r border-border bg-muted px-3 font-mono text-xs text-muted-foreground">
                    /blog/
                  </span>
                  <input
                    id="post-slug"
                    type="text"
                    placeholder="optimizing-sql-window-functions"
                    {...slugField}
                    onChange={(event) => {
                      slugField.onChange(event);
                      setSlugEdited(event.target.value.trim() !== "");
                    }}
                    className="min-h-11 w-full border-0 bg-transparent px-3 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground/70"
                    aria-invalid={errors.slug ? true : undefined}
                    aria-describedby="post-hint-slug"
                  />
                </div>
                {errors.slug?.message ? (
                  <p className={errorClasses}>{errors.slug.message}</p>
                ) : null}
                <p id="post-hint-slug" className={hintClasses}>
                  Lowercase letters, numbers and hyphens. Used in{" "}
                  <span className="font-mono text-foreground">
                    /blog/&lt;slug&gt;
                  </span>
                  .
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                  <label htmlFor="post-description" className={labelClasses}>
                    Description{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      (Required)
                    </span>
                  </label>
                  <span className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    {description.length} of 160 characters.
                  </span>
                </div>
                <textarea
                  id="post-description"
                  rows={3}
                  maxLength={160}
                  placeholder="Write a concise summary for search engines and the /blog index..."
                  {...register("description")}
                  className={`${fieldClasses} resize-y py-2.5`}
                  aria-invalid={errors.description ? true : undefined}
                  aria-describedby={
                    errors.description ? "post-error-description" : undefined
                  }
                />
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full bg-link transition-[width] duration-200 motion-reduce:transition-none"
                    style={{
                      width: `${Math.min(100, (description.length / 160) * 100)}%`,
                    }}
                  />
                </div>
                {errors.description?.message ? (
                  <p id="post-error-description" className={errorClasses}>
                    {errors.description.message}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          <section
            id="mdx"
            aria-labelledby="mdx-heading"
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <Code aria-hidden="true" className="size-4 text-link" />
                <h2
                  id="mdx-heading"
                  className="font-heading text-lg font-semibold"
                >
                  02 MDX Source{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (Required)
                  </span>
                </h2>
              </div>
              <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                MDX &amp; GFM supported
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/50 px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <div
                  role="group"
                  aria-label="Editor mode"
                  className="inline-flex rounded-xl border border-border bg-card p-1 shadow-sm"
                >
                  <button
                    type="button"
                    aria-pressed={mode === "write"}
                    onClick={() => setMode("write")}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${focusRing} ${
                      mode === "write"
                        ? "bg-link text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Pencil aria-hidden="true" className="size-3.5" />
                    Write
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "split"}
                    onClick={() => setMode("split")}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${focusRing} ${
                      mode === "split"
                        ? "bg-link text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Columns2 aria-hidden="true" className="size-3.5" />
                    Split Preview
                  </button>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-border sm:block"
                />

                <div
                  role="group"
                  aria-label="Insert a component"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {insertPills.map((pill) => {
                    const Icon = pill.icon;
                    return (
                      <button
                        key={pill.key}
                        type="button"
                        onClick={() =>
                          insertSnippet(COMPONENT_SNIPPETS[pill.key])
                        }
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-link hover:text-link ${focusRing}`}
                      >
                        <Icon
                          aria-hidden="true"
                          className={`size-3.5 ${pill.iconClass}`}
                        />
                        + {pill.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {words} {words === 1 ? "word" : "words"} · {minutes} min read
              </span>
            </div>

            <div
              className={`grid grid-cols-1 ${
                mode === "split" ? "lg:grid-cols-2" : ""
              }`}
            >
              <div className="p-4">
                <label htmlFor="post-source" className="sr-only">
                  MDX source
                </label>
                <textarea
                  id="post-source"
                  rows={16}
                  placeholder={"## Introduction\n\nStart writing your technical article in MDX..."}
                  {...sourceField}
                  ref={(element) => {
                    sourceField.ref(element);
                    sourceRef.current = element;
                  }}
                  className={`mono-scroll min-h-[22rem] w-full resize-y rounded-lg border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:border-destructive ${
                    mode === "split" ? "lg:max-h-[30rem]" : ""
                  }`}
                  aria-invalid={errors.source ? true : undefined}
                  aria-describedby={
                    errors.source
                      ? "post-hint-source post-error-source"
                      : "post-hint-source"
                  }
                />
              </div>

              {mode === "split" ? (
                <div
                  role="region"
                  aria-label="MDX preview"
                  className="mono-scroll border-t border-border bg-background/50 p-5 lg:max-h-[30rem] lg:overflow-y-auto lg:border-t-0 lg:border-l"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                      Live preview
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-link/10 px-2 py-0.5 text-[0.625rem] font-medium text-link">
                      Renders from your snippet
                    </span>
                  </div>
                  {blocks.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">
                      Nothing to preview yet. Start typing in the editor.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {blocks.map((block, index) => (
                        <PreviewBlockView
                          key={`${block.kind}-${index}`}
                          block={block}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : null}
            </div>

            <div className="border-t border-border bg-muted/50 px-5 py-3.5 sm:px-6">
              <p id="post-hint-source" className={hintClasses}>
                Markdown with GFM tables and footnotes. Custom components:{" "}
                <span className="font-mono text-foreground">DataTable</span>,{" "}
                <span className="font-mono text-foreground">BarChart</span> and{" "}
                <span className="font-mono text-foreground">LineChart</span>.
                Imports, raw HTML and level-1 headings are rejected.
              </p>
              {errors.source?.message ? (
                <p id="post-error-source" className={`mt-1 ${errorClasses}`}>
                  {errors.source.message}
                </p>
              ) : null}
            </div>
          </section>
        </div>

        <aside className="min-w-0 space-y-6 lg:col-span-4">
          <section
            aria-labelledby="publishing-heading"
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
              <SlidersHorizontal
                aria-hidden="true"
                className="size-4 text-link"
              />
              <h2
                id="publishing-heading"
                className="font-heading text-lg font-semibold"
              >
                Publishing &amp; Metadata
              </h2>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p
                    id="publish-label"
                    className="text-sm font-medium text-foreground"
                  >
                    Published
                  </p>
                  <p id="publish-hint" className={hintClasses}>
                    Visible on public blog
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={published}
                  aria-labelledby="publish-label"
                  aria-describedby="publish-hint"
                  onClick={() =>
                    setValue("published", !published, { shouldDirty: true })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 ring-1 ring-inset transition-colors after:absolute after:-inset-2.5 after:content-[''] ${focusRing} ${
                    published
                      ? "bg-link ring-link"
                      : "bg-muted ring-border"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-5 rounded-full bg-card shadow transition-transform duration-200 motion-reduce:transition-none ${
                      published ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-1.5 border-t border-border pt-4">
                <label htmlFor="post-published-at" className={labelClasses}>
                  Published date{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="post-published-at"
                    type="date"
                    {...publishedAtField}
                    className={`${fieldClasses} pr-3 [color-scheme:light] dark:[color-scheme:dark]`}
                    aria-invalid={errors.publishedAt ? true : undefined}
                    aria-describedby="post-hint-date"
                  />
                </div>
                <p id="post-hint-date" className={hintClasses}>
                  Saving as published fills in today&rsquo;s date if this is
                  empty.
                </p>
                {errors.publishedAt?.message ? (
                  <p className={errorClasses}>{errors.publishedAt.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5 border-t border-border pt-4">
                <label htmlFor="post-tags" className={labelClasses}>
                  Tags{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-lg border border-border bg-card p-1.5 transition-colors focus-within:border-link focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-muted py-0.5 pr-1 pl-2 text-xs font-medium text-foreground"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() =>
                          setValue("tags", removeTag(tags, tag).join(", "), {
                            shouldDirty: true,
                          })
                        }
                        aria-label={`Remove tag ${tag}`}
                        className={`inline-flex size-5 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-card hover:text-foreground ${focusRing}`}
                      >
                        <X aria-hidden="true" className="size-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    id="post-tags"
                    type="text"
                    value={tagDraft}
                    onChange={(event) => setTagDraft(event.target.value)}
                    onKeyDown={onTagKeyDown}
                    onBlur={commitTagDraft}
                    placeholder="Add tag..."
                    aria-describedby="post-hint-tags"
                    className="h-8 min-w-24 flex-1 border-0 bg-transparent px-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
                  />
                </div>
                <input type="hidden" {...register("tags")} />
                <p id="post-hint-tags" className={hintClasses}>
                  Press Enter or comma after each tag.
                </p>
                {errors.tags?.message ? (
                  <p className={errorClasses}>{errors.tags.message}</p>
                ) : null}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="preview-heading"
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Eye aria-hidden="true" className="size-4 text-link" />
                <h2
                  id="preview-heading"
                  className="font-heading text-lg leading-snug font-semibold"
                >
                  Live Blog Card Preview
                </h2>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs ${
                  published
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {published ? (
                  <Globe aria-hidden="true" className="size-3" />
                ) : (
                  <FilePenLine aria-hidden="true" className="size-3" />
                )}
                {published ? "Published" : "Draft"}
              </span>
            </div>

            <div className="p-5">
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div
                  aria-hidden="true"
                  className="h-24 border-b border-border bg-muted p-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-border" />
                      <span className="size-2 rounded-full bg-border" />
                      <span className="size-2 rounded-full bg-border" />
                    </div>
                    <span className="inline-flex items-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.625rem] text-link">
                      MDX
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-3 pt-2">
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2 w-3/4 rounded-full bg-border" />
                      <div className="h-1.5 w-1/2 rounded-full bg-border opacity-70" />
                    </div>
                    <div className="flex h-8 items-end gap-1 rounded border border-border bg-card px-2 py-1">
                      <span className="h-3 w-1.5 rounded-sm bg-chart-1 opacity-40" />
                      <span className="h-5 w-1.5 rounded-sm bg-chart-1 opacity-70" />
                      <span className="h-4 w-1.5 rounded-sm bg-chart-2 opacity-60" />
                      <span className="h-6 w-1.5 rounded-sm bg-chart-1" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 p-4">
                  <h3 className="line-clamp-2 font-heading text-lg leading-snug font-semibold text-foreground">
                    {previewTitle}
                  </h3>
                  <p className="truncate font-mono text-xs text-link">
                    /blog/{previewSlug}
                  </p>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {previewDescription}
                  </p>
                  {tags.length > 0 ? (
                    <ul className="flex flex-wrap gap-1.5 pt-1">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-border bg-muted px-2 py-0.5 text-[0.6875rem] text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>
          </section>

          <div className="space-y-2.5">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${primaryButton}`}
            >
              <Check aria-hidden="true" className="size-4" />
              {isSubmitting ? "Saving" : saveLabel}
            </button>
            <Link href="/admin/posts" className={`w-full ${quietButton}`}>
              <X aria-hidden="true" className="size-4" />
              Cancel
            </Link>
          </div>
        </aside>
      </div>
    </form>
  );
}

function PreviewBlockView({ block }: { block: PreviewBlock }) {
  switch (block.kind) {
    case "heading":
      return block.level === 2 ? (
        <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
          <InlineMarkdown text={block.text} />
        </h3>
      ) : (
        <h4 className="font-heading text-base font-semibold text-foreground">
          <InlineMarkdown text={block.text} />
        </h4>
      );
    case "paragraph":
      return (
        <p className="text-sm leading-relaxed text-foreground">
          <InlineMarkdown text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground">
          {block.items.map((item, index) => (
            <li key={`${item}-${index}`}>
              <InlineMarkdown text={item} />
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-link pl-3 text-sm leading-relaxed text-muted-foreground italic">
          <InlineMarkdown text={block.text} />
        </blockquote>
      );
    case "code":
      return (
        <pre className="overflow-x-auto rounded-lg border border-border bg-muted p-3 font-mono text-xs leading-relaxed text-foreground">
          <code>{block.text}</code>
        </pre>
      );
    case "component": {
      const preview = previewComponent(block.raw);

      return (
        <div className="overflow-hidden rounded-lg border border-border bg-card px-4 pt-3 pb-1">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
              <Code aria-hidden="true" className="size-3.5 text-link" />
              {preview ? preview.name : block.name}
            </span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[0.625rem] text-muted-foreground">
              {preview ? "From your snippet" : "Renders on the post"}
            </span>
          </div>

          {preview === null ? (
            <p className="py-3 text-xs leading-relaxed text-muted-foreground">
              These values are not plain numbers and text, so only the published
              post can render this {block.name}.
            </p>
          ) : preview.name === "DataTable" ? (
            <div className="[&_figure]:my-3">
              <DataTable {...preview.props} />
            </div>
          ) : preview.name === "BarChart" ? (
            <div className="[&_figure]:my-3">
              <BarChart {...preview.props} animate={false} />
            </div>
          ) : (
            <div className="[&_figure]:my-3 [&_svg]:min-w-0">
              <LineChart {...preview.props} animate={false} />
            </div>
          )}
        </div>
      );
    }
    default:
      return null;
  }
}

/** Bold, inline code and link labels, without wiring real navigation. */
function InlineMarkdown({ text }: { text: string }) {
  const parts = text
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={index}
              className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          return (
            <span
              key={index}
              className="text-link underline underline-offset-2"
            >
              {link[1]}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
