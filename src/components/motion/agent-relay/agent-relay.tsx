"use client";

import { Check, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";

import "./agent-relay.css";

const segments = [0.36, 0.22, 0.11, 0.04] as const;

const navigationKeys = new Set([
  "ArrowDown",
  "ArrowRight",
  "ArrowUp",
  "ArrowLeft",
  "Home",
  "End",
]);

export type RelayOption = {
  id: string;
  name: string;
  /** Short secondary line under the name, such as the tools a step uses. */
  task?: string;
  /** CSS colour or token used for the option mark and selected tint. */
  color?: string;
  icon?: ReactNode;
  disabled?: boolean;
};

export type AgentRelayProps = {
  agents: readonly RelayOption[];
  /** Visible label under (or beside, when stacked) the source hub. */
  label?: string;
  /** Accessible name for the radio group. */
  groupLabel: string;
  /** Id of a visible note that describes the illustration. */
  describedBy?: string;
  /** Selected id when controlled. */
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  spacing?: number;
  /** Signal travel time in ms. Zero skips the pulse. */
  duration?: number;
  showTasks?: boolean;
  colored?: boolean;
  disabled?: boolean;
  /** Cycle through the options automatically while the relay is visible. */
  autoPlay?: boolean;
  /** Time each stage stays selected before auto-play advances, in ms. */
  autoPlayInterval?: number;
  className?: string;
  style?: CSSProperties;
};

type TintStyle = CSSProperties & { "--ar-tint": string };
type RootStyle = TintStyle & {
  "--ar-gap": string;
  "--ar-option-height": string;
};

function tintStyle(color: string | undefined): TintStyle {
  return { "--ar-tint": color ?? "var(--foreground)" };
}

/** Fallback glyphs from the React Bits source, used when an option has no icon. */
function DefaultMark({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {index % 3 === 0 ? (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x="10.65"
              y="1"
              width="2.7"
              height="7.9"
              rx="1.35"
              transform={`rotate(${i * 36} 12 12)`}
            />
          ))}
        </>
      ) : index % 3 === 1 ? (
        <path d="M12 12A10 10 0 0 1 2 2h10zm0 0a10 10 0 0 1 10-10v10zm0 0a10 10 0 0 1 10 10H12zm0 0A10 10 0 0 1 2 22V12z" />
      ) : (
        <path d="m1 18 7-13h4l-7 13zm6 0 7-13h4l-7 13zm6 0 5.2-9.6L23 18z" />
      )}
    </svg>
  );
}

/**
 * React Bits AgentRelay (JS + CSS variant), adapted for this project.
 *
 * A source hub sends a signal along one wire to the selected recipient. The
 * project rewrite adds typed options, bridged theme tokens, a 2px focus ring,
 * a labelled radio group, a stacked layout for narrow containers, and a pulse
 * that runs after a user choice or an auto-play step, skips offscreen starts,
 * and cleans up on unmount, selection change, leaving the viewport, hidden tab
 * or reduced motion.
 *
 * Auto-play is opt-in. While enabled it advances through the options when the
 * relay is visible, pauses on pointer hover, keyboard focus inside the radio
 * group, hidden tabs, offscreen positions and reduced motion, and stops when
 * the user picks a stage until they press the visible Play control.
 */
export default function AgentRelay({
  agents,
  label = "",
  groupLabel,
  describedBy,
  value,
  defaultValue,
  onChange,
  spacing = 12,
  duration = 720,
  showTasks = true,
  colored = true,
  disabled = false,
  autoPlay = false,
  autoPlayInterval = 2800,
  className = "",
  style,
}: AgentRelayProps) {
  const [local, setLocal] = useState<string | undefined>(defaultValue);
  const [interacted, setInteracted] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [autoPaused, setAutoPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardPaused, setKeyboardPaused] = useState(false);
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [pageVisible, setPageVisible] = useState(true);
  const [motionReduced, setMotionReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const pulseRef = useRef<SVGGElement>(null);
  const hubRef = useRef<SVGSVGElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const animationsRef = useRef<Animation[]>([]);

  const usable = agents.filter((agent) => !agent.disabled);
  const requested = value ?? local;
  const selected =
    agents.find((agent) => agent.id === requested && !agent.disabled) ??
    usable[0];
  const selectedId = selected?.id;

  const stopAnimations = useCallback(() => {
    for (const animation of animationsRef.current) animation.cancel();
    animationsRef.current = [];
  }, []);

  useEffect(() => {
    stopAnimations();
    if ((!interacted && !autoPlay) || !selectedId || duration <= 0) return;
    const root = rootRef.current;
    const pulse = pulseRef.current;
    const hub = hubRef.current;
    const target = targetRef.current;
    if (!root || !pulse || !hub || !target) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || document.hidden) return;

    const ms = Math.max(100, duration);
    let started = false;

    const play = () => {
      if (started || media.matches || document.hidden) return;
      started = true;
      const trails = Array.from(
        pulse.querySelectorAll<SVGPathElement>(":scope > path"),
      ).map((path, index) => {
        const len = segments[index] ?? 0;
        return path.animate(
          [
            { strokeDashoffset: String(0.08 + len), opacity: 0 },
            { strokeDashoffset: String(len - 0.31), opacity: 1, offset: 0.26 },
            { strokeDashoffset: String(len - 0.94), opacity: 1, offset: 0.72 },
            { strokeDashoffset: String(len - 1.42), opacity: 0 },
          ],
          { duration: ms, easing: "cubic-bezier(.36,0,.26,1)" },
        );
      });
      const spin = hub.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(90deg)" }],
        { duration: ms * 0.84, easing: "cubic-bezier(.2,.82,.22,1)" },
      );
      const arrival = target.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.9)", offset: 0.28 },
          { transform: "scale(1.09)", offset: 0.58 },
          { transform: "scale(1)" },
        ],
        { delay: ms * 0.5, duration: ms * 0.63 },
      );
      animationsRef.current = [...trails, spin, arrival];
    };

    // Start immediately when visible so a click response is not deferred; the
    // observer starts an offscreen selection on entry and cancels on exit.
    const rect = root.getBoundingClientRect();
    if (
      rect.bottom > 0 &&
      rect.top < window.innerHeight &&
      rect.right > 0 &&
      rect.left < window.innerWidth
    ) {
      play();
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) play();
            else stopAnimations();
          }
        },
        { threshold: 0 },
      );
      observer.observe(root);
    }

    const cancelIfReduced = () => {
      if (media.matches) stopAnimations();
    };
    const cancelIfHidden = () => {
      if (document.hidden) stopAnimations();
    };
    media.addEventListener("change", cancelIfReduced);
    document.addEventListener("visibilitychange", cancelIfHidden);

    return () => {
      observer?.disconnect();
      media.removeEventListener("change", cancelIfReduced);
      document.removeEventListener("visibilitychange", cancelIfHidden);
      stopAnimations();
    };
  }, [selectedId, interacted, autoPlay, duration, stopAnimations]);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !autoPlay ||
      autoPaused ||
      hovered ||
      keyboardPaused ||
      !inView ||
      !pageVisible ||
      motionReduced ||
      disabled ||
      duration <= 0
    ) {
      return;
    }
    const options = agents.filter((agent) => !agent.disabled);
    if (options.length < 2) return;
    const interval = Math.max(1200, autoPlayInterval);
    const id = window.setInterval(() => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.hidden
      ) {
        return;
      }
      const current = options.findIndex((agent) => agent.id === requested);
      const next =
        options[current < 0 ? 0 : (current + 1) % options.length];
      if (!next) return;
      setAnnouncement("");
      if (value === undefined) setLocal(next.id);
      onChange?.(next.id);
    }, interval);
    return () => window.clearInterval(id);
  }, [
    autoPlay,
    autoPaused,
    hovered,
    keyboardPaused,
    inView,
    pageVisible,
    motionReduced,
    disabled,
    duration,
    autoPlayInterval,
    agents,
    requested,
    value,
    onChange,
  ]);

  if (agents.length === 0 || !selected) return null;

  const choose = (agent: RelayOption) => {
    if (disabled || agent.disabled) return;
    // Any deliberate pick takes control, even when it is the stage already shown.
    if (autoPlay) setAutoPaused(true);
    if (selected.id === agent.id) return;
    if (value === undefined) setLocal(agent.id);
    setInteracted(true);
    setAnnouncement(`${agent.name} selected.`);
    onChange?.(agent.id);
  };

  const onOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    agent: RelayOption,
  ) => {
    if (
      !navigationKeys.has(event.key) ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }
    event.preventDefault();
    if (usable.length === 0) return;
    const currentIndex = usable.indexOf(agent);
    let next: RelayOption | undefined;
    if (event.key === "Home") {
      next = usable[0];
    } else if (event.key === "End") {
      next = usable[usable.length - 1];
    } else {
      const delta =
        event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
      const base = currentIndex < 0 ? 0 : currentIndex;
      next = usable[(base + delta + usable.length) % usable.length];
    }
    if (!next) return;
    choose(next);
    const nextIndex = agents.findIndex((entry) => entry.id === next.id);
    refs.current[nextIndex]?.focus();
  };

  const gap = Math.max(0, spacing);
  const optionHeight = showTasks ? 56 : 46;
  const step = optionHeight + gap;
  const total = agents.length * step - gap;
  const wire = (index: number) => {
    const y = index * step + optionHeight / 2;
    return `M0 ${total / 2} C68 ${total / 2} 52 ${y} 120 ${y}`;
  };
  const selectedWire = wire(agents.indexOf(selected));
  const tint = colored ? selected.color : undefined;
  const rootStyle: RootStyle = {
    ...tintStyle(tint),
    "--ar-gap": `${gap}px`,
    "--ar-option-height": `${optionHeight}px`,
    ...style,
  };

  return (
    <div
      ref={rootRef}
      className={`agent-relay ${className}`.trim()}
      style={rootStyle}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        const target = event.target;
        setKeyboardPaused(
          target instanceof Element &&
            target.matches(".agent-relay__option:focus-visible"),
        );
      }}
      onBlurCapture={(event) => {
        const next = event.relatedTarget;
        setKeyboardPaused(
          next instanceof Element &&
            next.matches(".agent-relay__option:focus-visible"),
        );
      }}
    >
      <div
        className="agent-relay__diagram"
        role="radiogroup"
        aria-label={groupLabel}
        aria-describedby={describedBy}
        aria-orientation="vertical"
        aria-disabled={disabled || undefined}
      >
        <div className="agent-relay__source">
          <span className="agent-relay__hub" aria-hidden="true">
            <svg
              ref={hubRef}
              viewBox="0 0 28 28"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {[0, 90, 180, 270].map((angle) => (
                <path
                  key={angle}
                  d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z"
                  transform={`rotate(${angle} 14 14)`}
                />
              ))}
            </svg>
          </span>
          {label ? <span className="agent-relay__label">{label}</span> : null}
        </div>

        <svg
          className="agent-relay__wires"
          viewBox={`0 0 120 ${total}`}
          style={{ height: total }}
          preserveAspectRatio="none"
          aria-hidden="true"
          fill="none"
        >
          {agents.map((agent, index) => (
            <path
              key={agent.id}
              d={wire(index)}
              stroke="currentColor"
              opacity="0.14"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <g strokeWidth="1.6" strokeLinecap="round">
            <path
              d={selectedWire}
              opacity="0.82"
              stroke="var(--ar-tint-strong)"
              vectorEffect="non-scaling-stroke"
            />
            <g ref={pulseRef} stroke="var(--ar-tint-strong)">
              {segments.map((len, index) => (
                <path
                  key={len}
                  d={selectedWire}
                  pathLength={1}
                  stroke={
                    index === segments.length - 1
                      ? "var(--ar-fg)"
                      : undefined
                  }
                  strokeOpacity={
                    index === segments.length - 1
                      ? 0.9
                      : 0.34 + index * 0.25
                  }
                  strokeWidth={4 - index * 0.62}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset="0.45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        </svg>

        <div className="agent-relay__list">
          {agents.map((agent, index) => {
            const active = selected.id === agent.id;
            return (
              <button
                key={agent.id}
                ref={(node) => {
                  refs.current[index] = node;
                }}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                disabled={disabled || Boolean(agent.disabled)}
                className="agent-relay__option"
                style={tintStyle(colored ? agent.color : undefined)}
                onClick={() => choose(agent)}
                onKeyDown={(event) => onOptionKeyDown(event, agent)}
              >
                <span
                  className="agent-relay__mark"
                  ref={active ? targetRef : undefined}
                  aria-hidden="true"
                >
                  {agent.icon ?? <DefaultMark index={index} />}
                </span>
                <span className="agent-relay__text">
                  <span className="agent-relay__name">{agent.name}</span>
                  {showTasks && agent.task ? (
                    <span className="agent-relay__task">{agent.task}</span>
                  ) : null}
                </span>
                <span className="agent-relay__indicator" aria-hidden="true">
                  <Check />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/*
        Toggles the user's auto-play setting; hover, keyboard focus inside the
        radio group, viewport, tab visibility and reduced motion pause on top.
      */}
      {autoPlay && usable.length > 1 ? (
        <div className="agent-relay__controls">
          <button
            type="button"
            className="agent-relay__autoplay"
            disabled={disabled}
            onClick={() => setAutoPaused((paused) => !paused)}
          >
            {autoPaused ? (
              <Play aria-hidden="true" strokeWidth={2} />
            ) : (
              <Pause aria-hidden="true" strokeWidth={2} />
            )}
            <span>{autoPaused ? "Play animation" : "Pause animation"}</span>
          </button>
        </div>
      ) : null}

      <span
        className="agent-relay__sr"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </span>
    </div>
  );
}
