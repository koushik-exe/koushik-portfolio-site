/**
 * The availability line in the home identity card (DESIGN 25.4).
 *
 * One row in the `SiteStatus` table, edited at /admin/status. The tone only
 * changes the colour of the lamp; the text always carries the meaning, so the
 * line never depends on colour alone (WCAG 1.4.1).
 */

export const STATUS_TONES = ["available", "working", "closed"] as const;

export type StatusTone = (typeof STATUS_TONES)[number];

export type StatusToneOption = {
  value: StatusTone;
  label: string;
  description: string;
  /** Solid core of the lamp. */
  dot: string;
  /** Static outer ring, the resting state. */
  ring: string;
  /** Ring that expands and fades, looping while motion is allowed. */
  pulse: string;
};

export const statusToneOptions: readonly StatusToneOption[] = [
  {
    value: "available",
    label: "Available",
    description: "Open to roles. Signal blue.",
    dot: "bg-link",
    ring: "border-link/40",
    pulse: "border-link",
  },
  {
    value: "working",
    label: "Working",
    description: "Currently employed. Teal.",
    dot: "bg-success",
    ring: "border-success/40",
    pulse: "border-success",
  },
  {
    value: "closed",
    label: "Closed",
    description: "Not looking right now. Muted ink.",
    dot: "bg-muted-foreground",
    ring: "border-muted-foreground/40",
    pulse: "border-muted-foreground",
  },
] as const;

export type SiteStatusValue = {
  label: string;
  tone: StatusTone;
  visible: boolean;
};

/** The line used before an admin edit, and if the row is missing. */
export const DEFAULT_SITE_STATUS: SiteStatusValue = {
  label: "Open to entry-level analyst roles",
  tone: "available",
  visible: true,
};

export function isStatusTone(value: string): value is StatusTone {
  return (STATUS_TONES as readonly string[]).includes(value);
}

export function getStatusTone(tone: string): StatusToneOption {
  return (
    statusToneOptions.find((option) => option.value === tone) ??
    statusToneOptions[0]
  );
}

/** Turns a database row (or no row) into the shape the card renders. */
export function normalizeStatus(
  row: { label: string; tone: string; visible: boolean } | null,
): SiteStatusValue {
  if (!row) return DEFAULT_SITE_STATUS;
  return {
    label: row.label,
    tone: isStatusTone(row.tone) ? row.tone : DEFAULT_SITE_STATUS.tone,
    visible: row.visible,
  };
}
