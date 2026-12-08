import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Headset,
  ScanEye,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { RecordMotion } from "@/components/home/record-motion";
import { SectionOpener } from "@/components/home/section-opener";
import { Reveal } from "@/components/motion/reveal";
import { education, experience } from "@/lib/profile";

const degrees = education.filter(
  (entry) => !entry.qualification.startsWith("Honor Diploma"),
);

const certification = education.find((entry) =>
  entry.qualification.startsWith("Honor Diploma"),
);

const credentials = [...degrees, ...(certification ? [certification] : [])];

const roleCount = experience.length;
const credentialCount = credentials.length;
const entryCount = roleCount + credentialCount;

type Credential = (typeof credentials)[number];

/** One quiet glyph per entry: annotation review, a calls desk, then study. */
const roleIcons: readonly LucideIcon[] = [ScanEye, Headset];
const roleAccents = ["var(--record-1)", "var(--record-3)"] as const;

const currentWash =
  "color-mix(in oklab, var(--record-1) 7%, var(--card))";

/**
 * Work and study as one career console: a two-pane record sheet with the
 * current role as the selected row. Experience is the main pane; education
 * and the certification sit in a ruled side pane. The full text stays on
 * `/experience` and `/about`; the home page keeps two roles, two degrees and
 * the certification.
 *
 * The current role is a light, blue-washed row rather than a dark card, so
 * the sheet keeps one surface language in both themes. Icons name the kind of
 * work (annotation review, a calls desk, study) and are decorative only.
 */
export function RecordSection() {
  return (
    <section
      aria-labelledby="record-heading"
      className="py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
          <SectionOpener
            id="record-heading"
            index="03"
            label="Record"
            title="Work and study"
            intro="Two roles, two degrees and one certification, newest first."
          />

          <RecordMotion>
            <div
              data-record-root
              className="mt-10 overflow-hidden rounded-[1.125rem] border border-border bg-card/80 lg:mt-12"
            >
              <RecordBar />

              <div className="grid lg:grid-cols-[2fr_1fr]">
                <ExperiencePane />
                <EducationPane />
              </div>

              <RecordFooter />
            </div>
          </RecordMotion>
        </div>
      </Reveal>
    </section>
  );
}

function RecordBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-b border-border bg-muted/30 px-5 py-3 md:px-6">
      <p className="font-mono text-[0.625rem] leading-none tracking-[0.18em] text-muted-foreground uppercase">
        Career record
      </p>
      <p className="font-mono text-[0.625rem] leading-none text-muted-foreground uppercase tabular-nums">
        2020–2026
        <span aria-hidden="true" className="mx-2 text-border">
          /
        </span>
        {String(entryCount).padStart(2, "0")} entries
      </p>
    </div>
  );
}

function ExperiencePane() {
  return (
    <div className="min-w-0 border-b border-border lg:border-r lg:border-b-0">
      <PaneHeader
        icon={Briefcase}
        accent="var(--record-1)"
        label="Experience"
        count={`${String(roleCount).padStart(2, "0")} roles`}
      />

      <div>
        {experience.map((entry, index) => (
          <RoleRow key={entry.title} entry={entry} index={index} />
        ))}
      </div>
    </div>
  );
}

type ExperienceEntry = (typeof experience)[number];

function RoleRow({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  const isCurrent = index === 0;
  const Icon = roleIcons[index] ?? Briefcase;
  const accent = roleAccents[index] ?? roleAccents[0];

  return (
    <article
      data-record-row
      className="relative border-b border-border last:border-b-0"
      style={isCurrent ? { backgroundColor: currentWash } : undefined}
    >
      {isCurrent ? (
        <>
          <span
            data-record-glow
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(115% 140% at 100% 0%, color-mix(in oklab, var(--record-1) 15%, transparent), transparent 62%)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "color-mix(in oklab, var(--record-1) 42%, transparent)",
            }}
          />
        </>
      ) : null}

      <span
        data-record-line
        aria-hidden="true"
        className="absolute inset-y-0 left-5 hidden w-px origin-top bg-border md:left-6 md:block"
      />
      <span
        data-record-node
        aria-hidden="true"
        className={`absolute top-[1.35rem] left-5 hidden -translate-x-1/2 rounded-full bg-card md:top-[1.6rem] md:left-6 md:block ${
          isCurrent ? "size-2.5 border-2" : "size-2 border"
        }`}
        style={{ borderColor: accent }}
      />

      <div className="relative grid px-5 md:grid-cols-[10.5rem_minmax(0,1fr)] md:px-6">
        <div className="pt-5 pb-0 md:py-6 md:pr-5 md:pl-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
            <GlyphChip icon={Icon} accent={accent} className="size-6" />
            <span
              className="font-mono text-[0.6875rem] leading-none tracking-[0.06em] tabular-nums"
              style={{ color: accent }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {isCurrent ? <NowTag /> : null}
          </div>
          <p className="mt-2.5 font-mono text-[0.6875rem] leading-snug tracking-[0.06em] text-muted-foreground tabular-nums">
            {entry.dateRange}
          </p>
        </div>

        <div className="pt-3 pb-5 md:py-6 md:pl-6">
          <h4
            className={`font-heading leading-[1.15] font-semibold tracking-[-0.015em] text-foreground ${
              isCurrent
                ? "text-[1.5rem] sm:text-[1.625rem]"
                : "text-[1.3125rem] sm:text-2xl"
            }`}
          >
            {entry.title}
          </h4>
          <p className="mt-1.5 text-[0.8125rem] leading-snug text-muted-foreground sm:text-[0.875rem]">
            {entry.organization}
          </p>

          <RoleDuties bullets={entry.bullets} />
        </div>
      </div>
    </article>
  );
}

function NowTag() {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-1.5 py-1 font-mono text-[0.5625rem] leading-none tracking-[0.12em] uppercase"
      style={{
        color: "var(--record-1)",
        borderColor:
          "color-mix(in oklab, var(--record-1) 34%, var(--border))",
        backgroundColor:
          "color-mix(in oklab, var(--record-1) 8%, transparent)",
      }}
    >
      <span
        aria-hidden="true"
        className="size-1 rounded-full bg-[var(--record-1)]"
      />
      Now
    </span>
  );
}

function RoleDuties({ bullets }: { bullets: readonly string[] }) {
  return (
    <ul className="mt-4 max-w-[58ch] space-y-2">
      {bullets.slice(0, 2).map((bullet) => (
        <li
          key={bullet}
          className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-foreground sm:text-[0.875rem]"
        >
          <span
            aria-hidden="true"
            className="mt-[0.55rem] size-1 shrink-0 bg-link"
          />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

function EducationPane() {
  return (
    <div className="flex min-w-0 flex-col bg-muted/40">
      <PaneHeader
        icon={GraduationCap}
        accent="var(--record-3)"
        label="Education"
        count={`${String(credentialCount).padStart(2, "0")} credentials`}
      />

      <ol className="flex flex-1 flex-col divide-y divide-border">
        {credentials.map((entry, index) => (
          <CredentialRow
            key={entry.qualification}
            entry={entry}
            index={index + 1}
          />
        ))}
      </ol>
    </div>
  );
}

function CredentialRow({
  entry,
  index,
}: {
  entry: Credential;
  index: number;
}) {
  const isCertification = entry.qualification.startsWith("Honor Diploma");
  const detail = entry.qualification.startsWith("MBA")
    ? `${entry.note} · Marketing (secondary)`
    : entry.note;

  const Icon = entry.qualification.startsWith("MBA")
    ? GraduationCap
    : entry.qualification.startsWith("BBA")
      ? BookOpen
      : Award;
  const accent = isCertification ? "var(--record-2)" : "var(--record-3)";

  return (
    <li
      data-record-credit
      className="flex flex-1 items-start gap-3 px-5 py-4 md:px-6"
    >
      <GlyphChip icon={Icon} accent={accent} className="mt-0.5 size-6" />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[0.625rem] leading-none tracking-[0.08em] text-[var(--record-3)] uppercase tabular-nums">
            {entry.dateRange}
          </p>
          <span className="font-mono text-[0.625rem] leading-none text-muted-foreground uppercase tabular-nums">
            {String(index).padStart(2, "0")}
          </span>
        </div>

        <h4
          className={`mt-2 font-heading leading-snug font-semibold tracking-[-0.01em] text-foreground ${
            isCertification ? "text-[1rem]" : "text-[1.0625rem]"
          }`}
        >
          {entry.qualification}
        </h4>
        <p className="mt-1 text-[0.75rem] leading-snug text-muted-foreground">
          {entry.institution}
        </p>
        <p className="mt-2 font-mono text-[0.625rem] leading-snug text-muted-foreground">
          {detail}
        </p>
      </div>
    </li>
  );
}

type GlyphChipProps = {
  icon: LucideIcon;
  accent: string;
  className?: string;
  iconClassName?: string;
};

/** A small tinted square for a section, role or credential glyph. */
function GlyphChip({
  icon: Icon,
  accent,
  className,
  iconClassName,
}: GlyphChipProps) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-[0.375rem] border ${className ?? ""}`}
      style={{
        color: accent,
        borderColor: `color-mix(in oklab, ${accent} 28%, var(--border))`,
        backgroundColor: `color-mix(in oklab, ${accent} 9%, var(--card))`,
      }}
    >
      <Icon className={iconClassName ?? "size-3.5"} strokeWidth={1.6} />
    </span>
  );
}

type PaneHeaderProps = {
  icon: LucideIcon;
  accent: string;
  label: string;
  count: string;
};

function PaneHeader({ icon, accent, label, count }: PaneHeaderProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-border px-5 pt-3.5 pb-2.5 md:px-6">
      <GlyphChip
        icon={icon}
        accent={accent}
        className="size-5"
        iconClassName="size-3"
      />
      <h3 className="font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-foreground uppercase">
        {label}
      </h3>
      <span className="font-mono text-[0.625rem] leading-none text-muted-foreground uppercase tabular-nums">
        {count}
      </span>
    </div>
  );
}

function RecordFooter() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border px-5 py-2 md:px-6">
      <RecordLink href="/experience" label="Full experience" />
      <RecordLink
        href="/about#about-education-heading"
        label="Education details"
      />
    </div>
  );
}

function RecordLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-1.5 rounded-md text-[0.8125rem] font-medium text-foreground transition-colors duration-150 ease-out outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
      />
    </Link>
  );
}
