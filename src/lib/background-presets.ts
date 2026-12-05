/**
 * Grainient page-surface presets.
 *
 * The two palettes are hand-authored per theme instead of using the component's
 * `lightMode` transform: that transform lifts every stop toward white and
 * reverses the tints, which would erase this site's warm paper and navy.
 *
 * Colour rules (see DESIGN.md 2.9):
 * - The first stop is the theme `--background`, so the canvas edges blend into
 *   the CSS fallback underneath.
 * - The ramps are mirrored around the centre: the cool blue reaches both sides
 *   and the warm paper (light) or navy fold (dark) sits in the middle. A
 *   one-directional ramp put all the blue on the right and left the left side
 *   visually empty.
 * - Every stop stays on the same side of the text colour, so body and muted
 *   text keep WCAG AA contrast wherever a wave lands. The measured worst stops
 *   are `#E3EAF5` (light) and `#16233C` (dark).
 * - Light keeps warm paper and a cool daylight wash; dark keeps blue and teal
 *   ink with a navy fold.
 *
 * `background-presets.test.ts` verifies the hex values, contrast and clamps.
 */
export type GrainientPreset = {
  colors: string[];
  type: "linear" | "radial";
  angle: number;
  bands: number;
  speed: number;
  flow: number;
  scale: number;
  softness: number;
  silk: number;
  grainAmount: number;
  grainSize: number;
  grainAnimated: boolean;
  contrast: number;
  saturation: number;
  variation: number;
  interactive: boolean;
  stir: number;
  clickSwirl: boolean;
  intro: boolean;
  lightMode: boolean;
  dpr: number;
};

export const grainientPresets = {
  light: {
    colors: [
      "#F4F0E6", // --background: warm paper, the fallback match
      "#E3EAF5", // pale signal blue, left cool band
      "#FBF8F1", // warm ivory centre
      "#F1F3F8", // neutral daylight
      "#E3EAF5", // pale signal blue, right cool band
      "#F4F0E6", // paper return, mirrors the opening edge
    ],
    type: "linear",
    angle: 112, // the old CSS beam ran at 112deg
    bands: 1,
    speed: 1,
    flow: 0.7,
    scale: 1.55,
    softness: 0.95,
    silk: 0.2,
    grainAmount: 0.035,
    grainSize: 1.1,
    grainAnimated: true,
    contrast: 0.95,
    saturation: 0.8,
    variation: 3,
    interactive: true,
    stir: 0.5,
    clickSwirl: false,
    intro: true,
    lightMode: false,
    dpr: 1.25,
  },
  dark: {
    colors: [
      "#070A12", // --background: night page, the fallback match
      "#0A1424", // blue ink
      "#0E2230", // teal counter-light
      "#16233C", // navy fold, brightest stop, centre
      "#0E2230", // teal counter-light, mirrored
      "#070A12", // night return, mirrors the opening edge
    ],
    type: "linear",
    angle: 112,
    bands: 1,
    speed: 1.1,
    flow: 0.75,
    scale: 1.35,
    softness: 1,
    silk: 0.32,
    grainAmount: 0.06,
    grainSize: 1.35,
    grainAnimated: true,
    contrast: 1.1,
    saturation: 1.15,
    variation: 7,
    interactive: true,
    stir: 0.5,
    clickSwirl: false,
    intro: true,
    lightMode: false,
    dpr: 1.25,
  },
} satisfies Record<"light" | "dark", GrainientPreset>;
