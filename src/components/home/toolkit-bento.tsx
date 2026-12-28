"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { Database, Search, Sheet, Table2, Terminal } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { coreTools } from "@/lib/toolkit";

import MagicBento, {
  type MagicBentoItem,
} from "./magic-bento/magic-bento";

/** Inline CSS custom properties (`--h`, `--i`, `--x`, ...) for the scene classes. */
const cssVars = (values: Record<string, string | number>): CSSProperties =>
  values as unknown as CSSProperties;

/* -------------------------------------------------------------------------- */
/* SQL — decorative line chart (illustration only, no values or axes)          */
/* -------------------------------------------------------------------------- */

const QUERY_LINE =
  "M0 58 C16 56 24 44 40 46 C56 48 66 34 84 36 C100 38 108 22 126 26 C144 30 154 16 172 18 C188 20 204 8 220 5";
const QUERY_AREA = `${QUERY_LINE} L220 70 L0 70 Z`;

function QueryVisual() {
  return (
    <div className="magic-bento__chart">
      <div className="magic-bento__figure">
        <span className="magic-bento__figure-value">Query</span>
        <span className="magic-bento__figure-note">databases</span>
      </div>
      <div className="magic-bento__plot">
        <svg viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true">
          <path className="magic-bento__chart-area" d={QUERY_AREA} />
          <path
            className="magic-bento__chart-line"
            d={QUERY_LINE}
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Excel — decorative bars (same heights as the library's artwork, no metric)  */
/* -------------------------------------------------------------------------- */

const BAR_HEIGHTS = [42, 58, 49, 71, 63, 88, 76] as const;
const BAR_PEAK = Math.max(...BAR_HEIGHTS);

function SpreadsheetVisual() {
  return (
    <div className="magic-bento__bars">
      <div className="magic-bento__figure">
        <span className="magic-bento__figure-value">Advanced</span>
        <span className="magic-bento__figure-note">spreadsheets</span>
      </div>
      <div className="magic-bento__bars-plot">
        {BAR_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className="magic-bento__bar"
            data-peak={height === BAR_PEAK ? "" : undefined}
            style={cssVars({ "--h": height / 100, "--i": index })}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Python — three published workflow verbs as steps (no trigger, no timings)   */
/* -------------------------------------------------------------------------- */

/**
 * "Clean" and "Automate" are `workflowSteps` verbs (`src/lib/toolkit.ts`);
 * "Report" is a FileFlow stage (`src/lib/home.ts`), the published Python project.
 */
const SCRIPT_STEPS = ["Clean", "Automate", "Report"] as const;

function ScriptingVisual() {
  return (
    <div
      className="magic-bento__steps magic-bento__well"
      style={cssVars({ "--n": SCRIPT_STEPS.length })}
    >
      <span className="magic-bento__rail" aria-hidden="true">
        <span className="magic-bento__rail-fill" />
      </span>
      {SCRIPT_STEPS.map((step, index) => (
        <div
          key={step}
          className="magic-bento__step"
          style={cssVars({ "--i": index })}
        >
          <span className="magic-bento__status">
            <span className="magic-bento__pending" />
            <span className="magic-bento__spinner" />
            <span className="magic-bento__done">
              <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} />
            </span>
          </span>
          {step}
          <span className="magic-bento__step-time">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PostgreSQL — hub with the rest of the stack as outer nodes (no text)        */
/* -------------------------------------------------------------------------- */

const HUB_NODES = [
  { icon: Search, x: "17%", y: "24%" },
  { icon: Table2, x: "83%", y: "24%" },
  { icon: Terminal, x: "17%", y: "78%" },
  { icon: Sheet, x: "83%", y: "78%" },
] as const;

function HubVisual() {
  return (
    <div className="magic-bento__hub">
      <svg
        className="magic-bento__hub-links"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {HUB_NODES.map((node) => (
          <line
            key={`${node.x}-${node.y}`}
            x1={parseFloat(node.x)}
            y1={parseFloat(node.y)}
            x2={50}
            y2={51}
            pathLength={1}
          />
        ))}
      </svg>
      {HUB_NODES.map((node, index) => (
        <span
          key={`packet-${node.x}-${node.y}`}
          className="magic-bento__packet"
          style={cssVars({ "--x": node.x, "--y": node.y, "--i": index })}
        />
      ))}
      {HUB_NODES.map((node, index) => {
        const NodeIcon = node.icon;
        return (
          <span
            key={`${node.x}-${node.y}`}
            className="magic-bento__hub-node magic-bento__tile"
            style={cssVars({
              "--x": node.x,
              "--y": node.y,
              "--s": "26px",
              "--i": index + 1,
            })}
          >
            <NodeIcon size={13} strokeWidth={1.8} aria-hidden="true" />
          </span>
        );
      })}
      <span
        className="magic-bento__hub-node magic-bento__tile"
        style={cssVars({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 })}
      >
        <Database size={16} strokeWidth={1.8} aria-hidden="true" />
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                      */
/* -------------------------------------------------------------------------- */

type ToolName = (typeof coreTools)[number]["name"];

/** Header icon and scene per published tool. Copy stays in `coreTools`. */
const toolArt: Record<ToolName, { icon: ReactNode; visual: ReactNode }> = {
  SQL: {
    icon: <Search size={16} strokeWidth={1.8} aria-hidden="true" />,
    visual: <QueryVisual />,
  },
  Excel: {
    icon: <Table2 size={16} strokeWidth={1.8} aria-hidden="true" />,
    visual: <SpreadsheetVisual />,
  },
  Python: {
    icon: <Terminal size={16} strokeWidth={1.8} aria-hidden="true" />,
    visual: <ScriptingVisual />,
  },
  PostgreSQL: {
    icon: <Database size={16} strokeWidth={1.8} aria-hidden="true" />,
    visual: <HubVisual />,
  },
};

/** Built once: stable identity keeps MagicBento's sync effect from re-running. */
const toolkitItems: MagicBentoItem[] = coreTools.map((tool) => ({
  id: tool.glyph,
  label: tool.category,
  title: tool.name,
  description: tool.detail,
  icon: toolArt[tool.name].icon,
  visual: toolArt[tool.name].visual,
}));

/**
 * Home "Toolkit" cards: the four published core skills as MagicBento tiles.
 * The scenes reuse MagicBento's own artwork classes so they inherit its motion;
 * every scene is decorative and the caption says so (honesty, rank 2).
 */
export function ToolkitBento() {
  return (
    <>
      <MagicBento
        className="toolkit-bento"
        items={toolkitItems}
        columns={4}
        rowHeight={260}
        gap={12}
        radius={20}
        enableBorderGlow
        enableSpotlight
        spotlightRadius={300}
        clickEffect
        enableStars
        enableTilt
        enableMagnetism
      />
      <p className="mt-3 font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
        Illustrative artwork · not live data
      </p>
    </>
  );
}
