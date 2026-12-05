import { describe, expect, it } from "vitest";

import { grainientPresets, type GrainientPreset } from "./background-presets";

const HEX = /^#[0-9a-f]{6}$/i;

const channelToLinear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const [r, g, b] = [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ].map(channelToLinear);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

const toLinearRgb = (hex: string) =>
  [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ].map(channelToLinear);

const oklab = ([r, g, b]: number[]) => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const fromOklab = ([L, a, b]: number[]) => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((value) => Math.min(1, Math.max(0, value)));
};

/**
 * Mirrors the shader's final two colour operations. Silk shading is omitted on
 * purpose: in both themes it moves a stop toward the lighter (light) or darker
 * (dark) base, which raises contrast, so this is the conservative case.
 */
const renderedStop = (
  hex: string,
  contrastValue: number,
  saturation: number,
) => {
  const [L, a, b] = oklab(toLinearRgb(hex));
  return fromOklab([
    (L - 0.55) * contrastValue + 0.55,
    a * saturation,
    b * saturation,
  ]);
};

const linearLuminance = ([r, g, b]: number[]) =>
  0.2126 * r + 0.7152 * g + 0.0722 * b;

const contrastLinear = (a: number[], b: number[]) => {
  const first = linearLuminance(a);
  const second = linearLuminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

const themes = [
  {
    name: "light",
    preset: grainientPresets.light,
    background: "#F4F0E6",
    foreground: "#17191E",
    mutedForeground: "#565A63",
    // Mirrors globals.css. The status and input values are the 3.5
    // surface-safe tokens, not the lighter chart primitives.
    accents: ["#1D4ED8", "#B42318", "#0C6B80", "#8F5505"],
    inputBorder: "#817B6F",
  },
  {
    name: "dark",
    preset: grainientPresets.dark,
    background: "#070A12",
    foreground: "#ECEDEF",
    mutedForeground: "#A3A9B5",
    accents: ["#9DBBFF", "#F97066", "#5EEAD4", "#F5C97B"],
    inputBorder: "#5F6B7C",
  },
] as const;

const within = (value: number, min: number, max: number) =>
  value >= min && value <= max;

describe("grainient presets", () => {
  it.each(themes)("$name uses 2-8 valid hex colours", ({ preset }) => {
    expect(preset.colors.length).toBeGreaterThanOrEqual(2);
    expect(preset.colors.length).toBeLessThanOrEqual(8);
    for (const color of preset.colors) {
      expect(color).toMatch(HEX);
    }
  });

  it.each(themes)(
    "$name starts at the page background",
    ({ preset, background }) => {
      expect(preset.colors[0].toLowerCase()).toBe(background.toLowerCase());
    },
  );

  it.each(themes)(
    "$name keeps body text at WCAG AA on every stop",
    ({ preset, foreground }) => {
      for (const color of preset.colors) {
        expect(contrast(color, foreground)).toBeGreaterThanOrEqual(4.5);
      }
    },
  );

  it.each(themes)(
    "$name keeps muted text at WCAG AA on every stop",
    ({ preset, mutedForeground }) => {
      for (const color of preset.colors) {
        expect(contrast(color, mutedForeground)).toBeGreaterThanOrEqual(4.5);
      }
    },
  );

  it.each(themes)(
    "$name stays at WCAG AA after the shader contrast and saturation",
    ({ preset, foreground, mutedForeground }) => {
      const fg = toLinearRgb(foreground);
      const muted = toLinearRgb(mutedForeground);

      for (const color of preset.colors) {
        const rendered = renderedStop(
          color,
          preset.contrast,
          preset.saturation,
        );
        expect(contrastLinear(rendered, fg)).toBeGreaterThanOrEqual(4.5);
        expect(contrastLinear(rendered, muted)).toBeGreaterThanOrEqual(4.5);
      }
    },
  );

  it.each(themes)(
    "$name keeps link, destructive and status text at WCAG AA after the shader",
    ({ preset, accents }) => {
      for (const color of preset.colors) {
        const rendered = renderedStop(
          color,
          preset.contrast,
          preset.saturation,
        );
        for (const accent of accents) {
          expect(
            contrastLinear(rendered, toLinearRgb(accent)),
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    },
  );

  it.each(themes)(
    "$name keeps the input border above the 3:1 interface target",
    ({ preset, inputBorder }) => {
      const border = toLinearRgb(inputBorder);
      for (const color of preset.colors) {
        const rendered = renderedStop(
          color,
          preset.contrast,
          preset.saturation,
        );
        expect(contrastLinear(rendered, border)).toBeGreaterThanOrEqual(3);
      }
    },
  );

  it.each(themes)("$name stays inside every component clamp", ({ preset }) => {
    const values: Array<[keyof GrainientPreset, number, number]> = [
      ["angle", 0, 360],
      ["bands", 1, 8],
      ["speed", 0, Number.POSITIVE_INFINITY],
      ["flow", 0, 3],
      ["scale", 0.25, 3],
      ["softness", 0, 1],
      ["silk", 0, 1],
      ["grainAmount", 0, 0.5],
      ["grainSize", 0.5, 4],
      ["contrast", 0.2, 2],
      ["saturation", 0, 2],
      ["variation", 0, Number.POSITIVE_INFINITY],
      ["stir", 0, 2],
      ["dpr", 1, 2],
    ];

    for (const [key, min, max] of values) {
      const value = preset[key];
      expect(typeof value).toBe("number");
      expect(within(value as number, min, max)).toBe(true);
    }
  });
});
