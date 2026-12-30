"use client";

/**
 * Adapted from React Bits RewriteDiff (https://reactbits.dev/micro/rewrite-diff),
 * Copyright (c) 2026 David Haz, MIT + Commons Clause
 * (https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md),
 * modified for this portfolio. See THIRD-PARTY-NOTICES.md.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Transition } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  QuillWrite01Icon,
  Tick02Icon,
  Undo02Icon,
} from "@hugeicons/core-free-icons";

import { compareRewrite, type RewriteDiffPart } from "./compare";
import "./rewrite-diff.css";

export type RewriteDiffProps = {
  original: string;
  suggestion: string;
  title?: string;
  onChange?: (text: string, remaining: number) => void;
  onComplete?: (text: string) => void;
  addedColor?: string;
  removedColor?: string;
  surfaceColor?: string;
  color?: string;
  width?: number;
  radius?: number;
  duration?: number;
  fontSize?: number;
  strikeThrough?: boolean;
  className?: string;
  style?: CSSProperties;
};

type Decision = {
  id: number;
  accept: boolean;
};

type ReviewState = {
  parts: RewriteDiffPart[];
  history: Decision[];
  active: number;
};

export default function RewriteDiff({
  original,
  suggestion,
  title = "Suggested edits",
  onChange,
  onComplete,
  addedColor = "var(--success)",
  removedColor = "var(--destructive)",
  surfaceColor = "var(--muted)",
  color = "var(--foreground)",
  width = 408,
  radius = 22,
  duration = 260,
  fontSize = 16,
  strikeThrough = true,
  className = "",
  style,
}: RewriteDiffProps) {
  const { parts, count } = useMemo(
    () => compareRewrite(original, suggestion),
    [original, suggestion],
  );
  const [review, setReview] = useState<ReviewState>(() => ({
    parts,
    history: [],
    active: 0,
  }));

  // Derived reset when the source text changes, kept from the upstream build.
  if (review.parts !== parts) {
    setReview({ parts, history: [], active: 0 });
  }

  const { history, active } = review;
  const decisions = new Map(history.map((edit) => [edit.id, edit.accept]));
  const pending = Array.from({ length: count }, (_, i) => i).filter(
    (i) => !decisions.has(i),
  );
  const index = pending.indexOf(active);
  const complete = pending.length === 0;

  const reduced = useReducedMotion();
  const time = reduced ? 0 : Math.max(duration, 0) / 1000;
  const spring: Transition = time
    ? { type: "spring", duration: time, bounce: 0.09 }
    : { duration: 0 };
  const fade: Transition = { duration: time * 0.55 };

  const undo = useRef<HTMLButtonElement>(null);
  const accept = useRef<HTMLButtonElement>(null);
  const focus = useRef(false);
  const focusEdit = useRef(false);
  const edits = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!focus.current) return;
    focus.current = false;
    (complete ? undo : accept).current?.focus({ preventScroll: true });
  }, [complete, history]);

  useEffect(() => {
    if (!focusEdit.current) return;
    focusEdit.current = false;
    edits.current[active]?.focus({ preventScroll: true });
  }, [active]);

  const move = (id: number) => {
    setReview((prev) =>
      prev.active === id ? prev : { ...prev, active: id },
    );
  };

  const step = (dir: number) => {
    focusEdit.current = true;
    setReview((prev) => {
      const decided = new Map(prev.history.map((edit) => [edit.id, edit.accept]));
      const remaining = prev.parts
        .filter((part) => part.id >= 0 && !decided.has(part.id))
        .map((part) => part.id);
      if (remaining.length <= 1) return prev;
      const current = remaining.indexOf(prev.active);
      const base = current < 0 ? 0 : current;
      const nextId =
        remaining[(base + dir + remaining.length) % remaining.length];
      if (nextId === prev.active) return prev;
      return { ...prev, active: nextId };
    });
  };

  const commit = (next: Decision[], id: number) => {
    const accepted = new Set(
      next.filter((edit) => edit.accept).map((edit) => edit.id),
    );
    const text = parts
      .map((part) => (accepted.has(part.id) ? part.after : part.before))
      .join("");
    focus.current = next.length === count || next.length === 0 || complete;
    setReview((prev) => ({ ...prev, parts: prev.parts, history: next, active: id }));
    onChange?.(text, count - next.length);
    if (next.length === count) onComplete?.(text);
  };

  const decide = (isAccept: boolean) => {
    if (complete) return;
    const nextActive = pending[index + 1] ?? pending[0];
    commit([...history, { id: active, accept: isAccept }], nextActive);
  };

  const revert = () => {
    const last = history[history.length - 1];
    if (last) commit(history.slice(0, -1), last.id);
  };

  const icon = (glyph: typeof Tick02Icon, size = 17) => (
    <HugeiconsIcon
      icon={glyph}
      size={size}
      strokeWidth={1.85}
      aria-hidden="true"
    />
  );

  const rootStyle = {
    "--rd-bg": surfaceColor,
    "--rd-ink": color,
    "--rd-added": addedColor,
    "--rd-removed": removedColor,
    "--rd-radius": `${radius}px`,
    width,
    ...style,
  } as CSSProperties;

  return (
    <div
      className={`rewrite-diff ${className}`.trim()}
      style={rootStyle}
      role="group"
      aria-label={title}
      onKeyDown={(event) => {
        if (complete || pending.length <= 1) return;
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        const target = event.target as HTMLElement | null;
        if (
          !target?.closest?.(".rewrite-diff__change, .rewrite-diff__pager")
        ) {
          return;
        }
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className="rewrite-diff__header">
        <span className="rewrite-diff__heading" role="status">
          {icon(complete ? Tick02Icon : QuillWrite01Icon, 18)}{" "}
          {complete ? (count ? "Edits reviewed" : "No changes") : title}
        </span>
        {!complete && (
          <div className="rewrite-diff__pager">
            <button
              type="button"
              className="rewrite-diff__tap rewrite-diff__nav"
              disabled={pending.length < 2}
              aria-label="Previous edit"
              onClick={() => step(-1)}
            >
              {icon(ArrowLeft01Icon, 15)}
            </button>
            <span className="rewrite-diff__position" aria-live="polite">
              {active + 1} / {count}
            </span>
            <button
              type="button"
              className="rewrite-diff__tap rewrite-diff__nav"
              disabled={pending.length < 2}
              aria-label="Next edit"
              onClick={() => step(1)}
            >
              {icon(ArrowRight01Icon, 15)}
            </button>
          </div>
        )}
        {complete && count > 0 && (
          <button
            type="button"
            className="rewrite-diff__tap rewrite-diff__undo"
            ref={undo}
            style={{ marginRight: 0 }}
            onClick={revert}
          >
            {icon(Undo02Icon, 16)} Undo
          </button>
        )}
      </div>
      <div className="rewrite-diff__text" style={{ fontSize }}>
        {parts.map(({ before, after, id }, i) => {
          if (id === -1) {
            if (original.length > 900) return before;
            return before.split(/(\s+)/).map((word, w) =>
              word.trim() ? (
                <motion.span
                  key={`${i}:${w}`}
                  layout={reduced ? false : "position"}
                  transition={spring}
                  className="rewrite-diff__word"
                >
                  {word}
                </motion.span>
              ) : (
                word
              ),
            );
          }

          const chosen = decisions.get(id);
          if (chosen !== undefined) {
            const value = chosen ? after : before;
            return (
              <motion.span
                key={i}
                className="rewrite-diff__word"
                layout={reduced ? false : "position"}
                initial={
                  reduced
                    ? false
                    : { opacity: 0.3, y: chosen ? 3 : -3, filter: "blur(3px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ ...spring, opacity: fade }}
              >
                {value}
              </motion.span>
            );
          }

          const del = before.trim();
          const ins = after.trim();
          return (
            <motion.button
              type="button"
              key={i}
              ref={(node) => {
                edits.current[id] = node;
              }}
              layout={reduced ? false : "position"}
              className="rewrite-diff__change"
              data-edit={id}
              aria-current={id === active ? "true" : undefined}
              aria-label={
                del && ins
                  ? `Review change: replace ${del} with ${ins}`
                  : del
                    ? `Review removal: ${del}`
                    : ins
                      ? `Review insertion: ${ins}`
                      : "Review spacing change"
              }
              tabIndex={id === active ? 0 : -1}
              onClick={() => move(id)}
              onFocus={() => move(id)}
              initial={false}
              transition={{ ...spring }}
            >
              {(del || (!del && before)) && (
                <span
                  className="rewrite-diff__removed"
                  style={{
                    textDecorationLine: strikeThrough ? "line-through" : "none",
                  }}
                >
                  {del || "␣"}
                </span>
              )}
              {before && after ? " " : null}
              {(ins || (!ins && after)) && (
                <span className="rewrite-diff__inserted">
                  {ins || "␣"}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      <motion.div
        inert={complete}
        aria-hidden={complete}
        className="rewrite-diff__clip"
        initial={false}
        animate={{ height: complete ? 0 : "auto", opacity: complete ? 0 : 1 }}
        transition={{ ...spring, opacity: fade }}
      >
        <div className="rewrite-diff__actions">
          <button
            type="button"
            className="rewrite-diff__tap rewrite-diff__undo"
            disabled={!history.length}
            onClick={revert}
          >
            {icon(Undo02Icon, 16)} Undo
          </button>
          <button
            type="button"
            className="rewrite-diff__tap rewrite-diff__reject"
            onClick={() => decide(false)}
          >
            {icon(Cancel01Icon, 15)}Reject
          </button>
          <button
            type="button"
            ref={accept}
            className="rewrite-diff__tap rewrite-diff__accept"
            onClick={() => decide(true)}
          >
            {icon(Tick02Icon, 17)}Accept
          </button>
        </div>
      </motion.div>
    </div>
  );
}
