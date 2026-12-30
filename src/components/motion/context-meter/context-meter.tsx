"use client";

/**
 * Adapted from React Bits ContextMeter (https://reactbits.dev/micro/context-meter),
 * Copyright (c) 2026 David Haz, MIT + Commons Clause
 * (https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md),
 * modified for this portfolio. See THIRD-PARTY-NOTICES.md.
 */

import { useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Transition } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

import "./context-meter.css";

export type ContextMeterItem = {
  label: string;
  tokens: number;
  /** CSS colour or token; defaults to the site's record palette. */
  color?: string;
};

export type ContextMeterProps = {
  title?: string;
  /** Token capacity. A total above this is shown as over limit. */
  limit?: number;
  segments?: number;
  defaultOpen?: boolean;
  showRemaining?: boolean;
  surfaceColor?: string;
  color?: string;
  duration?: number;
  width?: number;
  radius?: number;
  items?: readonly ContextMeterItem[];
  onSelect?: (item: ContextMeterItem | null) => void;
  onOpenChange?: (open: boolean) => void;
  /** Id of visible text that describes the meter, such as an illustration note. */
  describedBy?: string;
  className?: string;
  style?: CSSProperties;
};

const exampleItems: readonly ContextMeterItem[] = [
  { label: "Conversation", tokens: 43200 },
  { label: "Files", tokens: 24800 },
  { label: "Tool calls", tokens: 10800 },
  { label: "Instructions", tokens: 3120 },
];

/** Equal-weight record accents from globals.css, resolved per theme. */
const palette = [
  "var(--record-1)",
  "var(--record-2)",
  "var(--record-3)",
  "var(--record-4)",
] as const;

const amount = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0);
const format = (n: number) => n.toLocaleString("en-US");

export default function ContextMeter({
  items = exampleItems,
  limit = 128000,
  title = "Context window",
  defaultOpen = false,
  onOpenChange,
  onSelect,
  describedBy,
  segments = 48,
  showRemaining = true,
  width = 320,
  radius = 22,
  duration = 360,
  surfaceColor = "var(--muted)",
  color = "var(--foreground)",
  className = "",
  style,
}: ContextMeterProps = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [hover, setHover] = useState(-1);
  const [focused, setFocused] = useState(-1);
  const [pinned, setPinned] = useState(-1);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  const max = Math.max(1, amount(limit));
  const count = Math.max(16, Math.min(96, amount(segments)));
  const data = items.map((item, i) => ({
    ...item,
    tokens: amount(item.tokens),
    color: item.color ?? palette[i % palette.length],
  }));

  const ends = data.map(
    (_, index) =>
      data
        .slice(0, index + 1)
        .reduce((sum, item) => sum + item.tokens, 0) / max,
  );
  const total = data.reduce((sum, item) => sum + item.tokens, 0);

  const current = hover >= 0 ? hover : focused >= 0 ? focused : pinned;
  const chosen = data[current];
  const percentage = (value: number) => {
    const pct = Math.round((value / max) * 100);
    return pct > 999 ? "999%+" : `${pct}%`;
  };
  const over = total > max;
  const pctText = percentage(chosen?.tokens ?? total);

  const reduce = useReducedMotion();
  const time = reduce ? 0 : Math.max(0, duration) / 1000;
  const spring: Transition = time
    ? { type: "spring", duration: time, bounce: 0 }
    : { duration: 0 };

  const reset = () => {
    setHover(-1);
    setFocused(-1);
    setPinned(-1);
    if (pinned !== -1) onSelect?.(null);
  };

  const toggle = () => {
    if (open) reset();
    setOpen(!open);
    onOpenChange?.(!open);
  };

  const closeFromKeyboard = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Escape" || !open) return;
    event.preventDefault();
    reset();
    setOpen(false);
    onOpenChange?.(false);
    button.current?.focus({ preventScroll: true });
  };

  const headline = chosen?.label ?? title;
  const caption = chosen
    ? `${format(chosen.tokens)} tokens`
    : `${format(total)} / ${format(max)} tokens`;

  const rootStyle = {
    width,
    "--cm-ink": color,
    "--cm-bg": surfaceColor,
    "--cm-radius": `${radius}px`,
    ...style,
  } as CSSProperties;

  return (
    <div className={`context-meter ${className}`.trim()} style={rootStyle}>
      <motion.div
        initial={false}
        animate={{ width: open ? "calc(100% + 0px)" : "calc(0% + 168px)" }}
        transition={spring}
        className="context-meter__panel"
      >
        <button
          ref={button}
          type="button"
          className="context-meter__toggle"
          aria-expanded={open}
          aria-controls={id}
          aria-describedby={describedBy}
          onClick={toggle}
          onKeyDown={closeFromKeyboard}
          aria-label={`${title}, ${format(total)} of ${format(max)} tokens used${over ? ", over limit" : ""}`}
        >
          <motion.span
            className="context-meter__dial"
            initial={false}
            animate={{ width: open ? 68 : 32, height: open ? 68 : 32 }}
            transition={spring}
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" width="100%" height="100%">
              {Array.from({ length: count }, (_, i) => {
                const owner = ends.findIndex((end) => end > (i + 0.5) / count);
                const segment = data[owner];
                const lit = Boolean(chosen) && owner === current;
                return (
                  <g key={i} transform={`rotate(${(360 * i) / count} 40 40)`}>
                    <motion.line
                      x1={40}
                      y1={3}
                      x2={40}
                      y2={12}
                      stroke={segment?.color ?? "var(--cm-empty)"}
                      strokeWidth={Math.min(5, 138 / count)}
                      strokeLinecap="round"
                      initial={false}
                      animate={{
                        opacity: chosen && !lit ? 0.24 : 1,
                        y2: lit ? 15 : open ? 12 : 14,
                      }}
                      transition={{
                        duration: time * 0.5,
                        delay: lit ? (time * 0.18 * i) / count : 0,
                      }}
                    />
                  </g>
                );
              })}
            </svg>
            <motion.span
              className="context-meter__percent"
              initial={false}
              animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.6 }}
              transition={spring}
              style={{ color: over && !chosen ? "var(--cm-alert)" : undefined }}
            >
              {pctText}
            </motion.span>
          </motion.span>
          <span className="context-meter__reading">
            <motion.span
              className="context-meter__detail"
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: time * 0.36, delay: open ? time * 0.26 : 0 }}
            >
              <span className="context-meter__name">{headline}</span>
              <span className="context-meter__sub">{caption}</span>
            </motion.span>
            <motion.span
              className="context-meter__name context-meter__compact"
              style={{ color: over ? "var(--cm-alert)" : undefined }}
              initial={false}
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: time * 0.24, delay: open ? 0 : time * 0.32 }}
            >
              {percentage(total)} used
            </motion.span>
          </span>
          <motion.span
            className="context-meter__chevron"
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={spring}
            aria-hidden="true"
          >
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              size={17}
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </motion.span>
        </button>
        <motion.div
          className="context-meter__clip"
          aria-hidden={!open}
          id={id}
          initial={false}
          animate={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
          transition={{ ...spring, opacity: { duration: time * 0.55 } }}
          inert={!open}
        >
          <div className="context-meter__body">
            <div
              className="context-meter__list"
              role="group"
              aria-label={`${title} breakdown`}
              aria-describedby={describedBy}
              onPointerLeave={() => setHover(-1)}
            >
              {data.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className="context-meter__row"
                  data-active={current === i ? "" : undefined}
                  aria-pressed={pinned === i}
                  aria-label={`${item.label}, ${format(item.tokens)} tokens`}
                  onPointerMove={(event) => {
                    if (event.pointerType === "mouse") setHover(i);
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) setFocused(i);
                  }}
                  onBlur={() => setFocused(-1)}
                  onKeyDown={closeFromKeyboard}
                  onClick={() => {
                    const next = pinned === i ? -1 : i;
                    setPinned(next);
                    onSelect?.(data[next] ?? null);
                  }}
                >
                  <span className="context-meter__swatch" style={{ background: item.color }} />
                  <span className="context-meter__item">{item.label}</span>
                  <span className="context-meter__bar" aria-hidden="true">
                    <motion.span
                      initial={false}
                      animate={{
                        width: open ? `${Math.min(100, (item.tokens / max) * 100)}%` : "0%",
                        opacity: chosen && current !== i ? 0.45 : 1,
                      }}
                      className="context-meter__fill"
                      style={{ background: item.color }}
                      transition={{
                        ...spring,
                        delay: open ? time * 0.045 * Math.min(i, 5) : 0,
                      }}
                    />
                  </span>
                  <span className="context-meter__count">{format(item.tokens)}</span>
                </button>
              ))}
              {(!data.length || showRemaining || over) && (
                <div
                  className="context-meter__remaining"
                  onPointerEnter={() => setHover(-1)}
                  style={{ color: over ? "var(--cm-alert)" : undefined }}
                >
                  <span>{over ? "Over limit" : "Available"}</span>
                  <span>{format(Math.abs(max - total))} tokens</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
