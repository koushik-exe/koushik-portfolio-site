"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Transition } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  Chat01Icon,
  Clock01Icon,
  Tick02Icon,
  Undo02Icon,
} from "@hugeicons/core-free-icons";

import "./agent-gate.css";

export type AgentGateScope = "once" | "session";
export type AgentGateDecision = "allow" | "deny" | null;

/** Optional wording overrides. Unset keys keep the React Bits defaults. */
export type AgentGateLabels = {
  scopeGroup?: string;
  scopes?: Partial<Record<AgentGateScope, string>>;
  allow?: string;
  deny?: string;
  undo?: string;
  allowedTitle?: string;
  deniedTitle?: string;
  allowedOnce?: string;
  allowedSession?: string;
  deniedDescription?: string;
};

export type AgentGateProps = {
  title?: string;
  description?: string;
  icon?: ReactNode;
  labels?: AgentGateLabels;
  decision?: AgentGateDecision;
  defaultScope?: AgentGateScope;
  showScope?: boolean;
  reversible?: boolean;
  onDecision?: (decision: AgentGateDecision, scope: AgentGateScope) => void;
  onScopeChange?: (scope: AgentGateScope) => void;
  width?: number;
  radius?: number;
  duration?: number;
  folderColor?: string;
  surfaceColor?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
};

const scopes: readonly AgentGateScope[] = ["once", "session"];
const defaultLabels = {
  scopeGroup: "Access duration",
  scopes: { once: "Just once", session: "This session" },
  allow: "Allow",
  deny: "Deny",
  undo: "Undo decision",
  allowedTitle: "Access allowed",
  deniedTitle: "Access denied",
  allowedOnce: "For this request only",
  allowedSession: "Until this session ends",
  deniedDescription: "No access granted",
} as const satisfies Required<AgentGateLabels>;

/**
 * React Bits AgentGate (JS + CSS variant), typed for this project.
 * Permission prompt with scope selection, allow/deny, receipt and undo.
 * Controlled when `decision` is passed; uncontrolled otherwise.
 */
export default function AgentGate({
  title = "Read project files?",
  description = "Atlas wants to read your project notes.",
  icon,
  labels,
  decision: controlled,
  defaultScope = "once",
  showScope = true,
  reversible = true,
  onDecision,
  onScopeChange,
  width = 348,
  radius = 22,
  duration = 320,
  folderColor = "#ffbf4a",
  surfaceColor = "light-dark(#f5f5f6, #19191b)",
  color = "light-dark(#18181b, #fafafa)",
  className = "",
  style,
}: AgentGateProps = {}) {
  const text = {
    scopeGroup: labels?.scopeGroup ?? defaultLabels.scopeGroup,
    scopes: { ...defaultLabels.scopes, ...labels?.scopes },
    allow: labels?.allow ?? defaultLabels.allow,
    deny: labels?.deny ?? defaultLabels.deny,
    undo: labels?.undo ?? defaultLabels.undo,
    allowedTitle: labels?.allowedTitle ?? defaultLabels.allowedTitle,
    deniedTitle: labels?.deniedTitle ?? defaultLabels.deniedTitle,
    allowedOnce: labels?.allowedOnce ?? defaultLabels.allowedOnce,
    allowedSession: labels?.allowedSession ?? defaultLabels.allowedSession,
    deniedDescription:
      labels?.deniedDescription ?? defaultLabels.deniedDescription,
  };
  const [local, setLocal] = useState<AgentGateDecision>(null);
  const [selected, setSelected] = useState<AgentGateScope>(defaultScope);
  const [responded, setResponded] = useState(false);
  const decision = controlled === undefined ? local : controlled;
  const scope = showScope ? selected : "once";
  const settled = decision !== null;
  const allowed = decision === "allow";
  const group = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const reduce = useReducedMotion();
  const time = reduce ? 0 : Math.max(duration, 0) / 1000;
  const spring: Transition = time
    ? { type: "spring", duration: time, bounce: 0.12 }
    : { duration: 0 };
  const fade: Transition = { duration: time * 0.55 };

  const choose = (next: AgentGateScope) => {
    if (next === scope) return;
    setSelected(next);
    onScopeChange?.(next);
  };

  const focusTarget = useRef<AgentGateDecision | undefined>(undefined);
  useLayoutEffect(() => {
    if (focusTarget.current === undefined || focusTarget.current !== decision) {
      return;
    }
    focusTarget.current = undefined;
    (
      group.current?.querySelector<HTMLElement>(
        settled
          ? '[data-agent-gate-undo]'
          : '[aria-checked="true"],button[data-deny]',
      ) ?? group.current
    )?.focus({ preventScroll: true });
  }, [decision, settled]);

  const respond = (next: AgentGateDecision) => {
    focusTarget.current = next;
    setResponded(true);
    if (controlled === undefined) setLocal(next);
    onDecision?.(next, scope);
  };

  const sealIcon = allowed ? Tick02Icon : Cancel01Icon;

  return (
    <div
      ref={group}
      className={`agent-gate ${className}`}
      role="group"
      tabIndex={-1}
      aria-labelledby={titleId}
      style={
        {
          "--ag-bg": surfaceColor,
          "--ag-ink": color,
          "--ag-folder": folderColor,
          "--ag-radius": `${radius}px`,
          width,
          ...style,
        } as CSSProperties
      }
    >
      <div className="agent-gate__header">
        <div className="agent-gate__art" aria-hidden="true">
          {icon ?? (
            <motion.svg
              width="50"
              height="50"
              viewBox="0 0 52 52"
              initial={false}
              animate={{ rotate: settled ? 0 : -5 }}
              transition={spring}
            >
              <path
                fill="currentColor"
                d="M4 13a5 5 0 015-5h10c4 0 4 5 8 5h16a5 5 0 015 5v21a5 5 0 01-5 5H9a5 5 0 01-5-5Z"
              />
              <path
                fill="#000"
                opacity=".16"
                d="M4 13a5 5 0 015-5h10c4 0 4 5 8 5h16a5 5 0 015 5v21a5 5 0 01-5 5H9a5 5 0 01-5-5Z"
              />
              <motion.g
                initial={false}
                animate={{
                  y: settled ? 2 : scope === "session" ? -5 : 0,
                  rotate: settled ? 0 : scope === "session" ? 7 : -3,
                }}
                transition={spring}
              >
                <rect
                  x="8"
                  y="16"
                  width="36"
                  height="24"
                  rx="3"
                  fill="#ffefc9"
                  transform="rotate(-4 26 28)"
                />
                <rect
                  x="10"
                  y="15"
                  width="33"
                  height="23"
                  rx="3"
                  fill="white"
                  transform="rotate(5 26 27)"
                />
                <path
                  d="M15 19h12m-12 3h19"
                  stroke="#cbcbd0"
                  strokeLinecap="round"
                />
              </motion.g>
              <motion.path
                initial={false}
                animate={{
                  scaleY: settled ? 1.26 : scope === "session" ? 0.91 : 1,
                }}
                transition={spring}
                style={{ originY: 1 }}
                fill="currentColor"
                d="M3 25a4 4 0 014-4h13c4 0 4-3 8-3h17a4 4 0 014 4l-1.6 17a6 6 0 01-6 5H10.6a6 6 0 01-6-5Z"
              />
            </motion.svg>
          )}
          <AnimatePresence initial={false}>
            {settled && (
              <motion.span
                className="agent-gate__seal"
                style={{ background: allowed ? "#149766" : "#df554e" }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={spring}
              >
                <HugeiconsIcon icon={sealIcon} size={14} strokeWidth={2.8} />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="agent-gate__copy" role="status" aria-atomic="true">
          <motion.div
            key={decision ?? "ask"}
            initial={
              reduce || !responded ? false : { opacity: 0, y: 4 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={fade}
          >
            <div className="agent-gate__title" id={titleId}>
              {settled
                ? allowed
                  ? text.allowedTitle
                  : text.deniedTitle
                : title}
            </div>
            <div className="agent-gate__description">
              {settled
                ? allowed
                  ? scope === "once"
                    ? text.allowedOnce
                    : text.allowedSession
                  : text.deniedDescription
                : description}
            </div>
          </motion.div>
        </div>
        {settled && reversible && (
          <motion.button
            type="button"
            className="agent-gate__tap agent-gate__undo"
            aria-label={text.undo}
            data-agent-gate-undo=""
            onClick={() => respond(null)}
            initial={{ opacity: 0, rotate: reduce ? 0 : 40 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={spring}
          >
            <HugeiconsIcon
              icon={Undo02Icon}
              size={18}
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </motion.button>
        )}
      </div>
      <motion.div
        initial={false}
        animate={{ height: settled ? 0 : "auto", opacity: settled ? 0 : 1 }}
        transition={{ ...spring, opacity: fade }}
        className="agent-gate__clip"
        inert={settled}
      >
        {showScope && (
          <div
            role="radiogroup"
            aria-label={text.scopeGroup}
            aria-orientation="horizontal"
            className="agent-gate__switch"
          >
            <motion.div
              className="agent-gate__selection"
              aria-hidden="true"
              initial={false}
              animate={{ x: scope === "once" ? "0%" : "100%" }}
              transition={spring}
            />
            {scopes.map((option) => (
              <button
                type="button"
                key={option}
                role="radio"
                className="agent-gate__tap agent-gate__option"
                data-scope={option}
                aria-checked={scope === option}
                tabIndex={scope === option ? 0 : -1}
                onClick={() => choose(option)}
                onKeyDown={(event) => {
                  if (
                    ![
                      "ArrowRight",
                      "ArrowLeft",
                      "ArrowUp",
                      "ArrowDown",
                      "Home",
                      "End",
                    ].includes(event.key)
                  ) {
                    return;
                  }
                  event.preventDefault();
                  const next =
                    event.key === "Home"
                      ? "once"
                      : event.key === "End"
                        ? "session"
                        : scope === "once"
                          ? "session"
                          : "once";
                  choose(next);
                  group.current
                    ?.querySelector<HTMLElement>(`[data-scope="${next}"]`)
                    ?.focus();
                }}
              >
                <HugeiconsIcon
                  icon={option === "once" ? Clock01Icon : Chat01Icon}
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                {text.scopes[option]}
              </button>
            ))}
          </div>
        )}
        <div className="agent-gate__actions">
          <button
            type="button"
            data-deny=""
            className="agent-gate__tap agent-gate__deny"
            onClick={() => respond("deny")}
          >
            {text.deny}
          </button>
          <button
            type="button"
            className="agent-gate__tap agent-gate__allow"
            onClick={() => respond("allow")}
          >
            {text.allow}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
