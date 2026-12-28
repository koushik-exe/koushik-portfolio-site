import * as THREE from "three";
import { describe, expect, it, vi } from "vitest";

import {
  createRibbonClamp,
  ribbonClampMetrics,
  type RibbonClampMetrics,
} from "./ribbon-clamp";

const WIDTHS = [0.144, 0.18, 0.234, 0.36, 0.5, 0.72] as const;

describe("ribbonClampMetrics", () => {
  it("derives the expected dimensions at the default ribbon width", () => {
    const m = ribbonClampMetrics(0.234);
    expect(m.strapWidth).toBeCloseTo(0.234, 6);
    expect(m.thickness).toBeCloseTo(0.055 * 0.234, 6);
    expect(m.clearance).toBeCloseTo(0.028 * 0.234, 6);
    expect(m.rollRadius).toBeCloseTo(m.clearance + m.thickness, 6);
    expect(m.edgeClearance).toBe(0.003);
    expect(m.cheekThickness).toBeCloseTo(0.9 * m.thickness, 6);
    expect(m.outerWidth).toBeCloseTo(
      0.234 + 2 * 0.003 + 2 * m.cheekThickness,
      6,
    );
    expect(m.height).toBeCloseTo(0.72 * 0.234, 6);
    expect(m.mouthDepth).toBeCloseTo(m.height - 0.004, 6);
    expect(m.rivetRadius).toBeCloseTo(0.055 * 0.234, 6);
    expect(m.rivetOffsetX).toBeCloseTo(0.22 * 0.234, 6);
    expect(m.rivetY).toBeCloseTo(-0.42 * m.height, 6);
    expect(m.innerHalfWidth).toBeCloseTo(0.234 / 2 + 0.003, 6);
    expect(m.halfWidth).toBeCloseTo(m.outerWidth / 2, 6);
    expect(m.cheekHalfX).toBeCloseTo(m.halfWidth - m.cheekThickness / 2, 6);
    expect(m.cheekCenterX).toBe(m.cheekHalfX);
  });

  it("keeps the ribbon inside the cavity and the roll radius positive", () => {
    for (const w of WIDTHS) {
      const m = ribbonClampMetrics(w);
      expect(m.strapWidth).toBeCloseTo(w, 6);
      expect(m.innerHalfWidth).toBeGreaterThan(w / 2);
      expect(m.clearance).toBeGreaterThan(0);
      expect(m.thickness).toBeGreaterThan(0);
      expect(m.rollRadius).toBeGreaterThan(m.clearance);
      expect(m.outerWidth).toBeGreaterThan(m.innerHalfWidth * 2);
      expect(m.cheekHalfX).toBeGreaterThan(m.innerHalfWidth);
      expect(m.cheekHalfX).toBeLessThan(m.halfWidth);
      expect(m.height).toBeGreaterThanOrEqual(0.15);
      expect(m.mouthDepth).toBeLessThan(m.height);
      expect(m.rivetY).toBeLessThan(0);
      expect(m.rivetOffsetX + m.rivetRadius).toBeLessThan(m.halfWidth);
      for (const value of Object.values(m)) {
        expect(Number.isFinite(value)).toBe(true);
      }
    }
  });

  it("scales the hardware with wider ribbons", () => {
    const widths = WIDTHS.map((w) => ribbonClampMetrics(w));
    for (let i = 1; i < widths.length; i++) {
      expect(widths[i].outerWidth).toBeGreaterThan(widths[i - 1].outerWidth);
      expect(widths[i].height).toBeGreaterThanOrEqual(widths[i - 1].height);
      expect(widths[i].innerHalfWidth).toBeGreaterThan(
        widths[i - 1].innerHalfWidth,
      );
      expect(widths[i].rivetOffsetX).toBeGreaterThanOrEqual(
        widths[i - 1].rivetOffsetX,
      );
    }
  });

  it("falls back safely for invalid widths and keeps extreme values finite", () => {
    const fallback = ribbonClampMetrics(0.234);
    for (const bad of [
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
      0,
      -0.2,
    ]) {
      expect(ribbonClampMetrics(bad)).toEqual(fallback);
    }
    const huge = ribbonClampMetrics(Number.MAX_VALUE);
    const tiny = ribbonClampMetrics(Number.MIN_VALUE);
    expect(huge.strapWidth).toBe(1.5);
    expect(tiny.strapWidth).toBe(0.05);
    for (const m of [huge, tiny]) {
      for (const value of Object.values(m)) {
        expect(Number.isFinite(value)).toBe(true);
      }
      expect(m.outerWidth).toBeGreaterThan(m.strapWidth);
      expect(m.height).toBeGreaterThanOrEqual(0.15);
    }
  });
});

describe("createRibbonClamp", () => {
  const build = (strapWidth = 0.234) => {
    const metal = new THREE.MeshStandardMaterial({ color: "#d9dce2" });
    const accent = new THREE.MeshStandardMaterial({ color: "#15171c" });
    const rig = createRibbonClamp(THREE, { metal, accent, strapWidth });
    return { metal, accent, rig };
  };

  it("builds the seven named hardware meshes with shared materials", () => {
    const { metal, accent, rig } = build();
    expect(rig.group.name).toBe("lanyard-ribbon-clamp");
    const meshes: THREE.Mesh[] = [];
    rig.group.traverse((object) => {
      if (object instanceof THREE.Mesh) meshes.push(object);
    });
    expect(meshes.map((m) => m.name)).toEqual([
      "sleeve",
      "cheekL",
      "cheekR",
      "rivetL",
      "rivetR",
      "washerL",
      "washerR",
    ]);
    expect(meshes.every((m) => !m.castShadow)).toBe(true);
    expect(meshes.filter((m) => m.material === metal)).toHaveLength(5);
    expect(meshes.filter((m) => m.material === accent)).toHaveLength(2);
    expect(rig.group.userData.ribbonClamp).toEqual(rig.metrics);
    rig.dispose();
  });

  it("keeps all geometry below the rule with the measured envelope", () => {
    for (const strapWidth of [0.144, 0.234, 0.72]) {
      const { rig } = build(strapWidth);
      const { metrics } = rig;
      const bounds = new THREE.Box3().setFromObject(rig.group);
      expect(bounds.min.y).toBeLessThan(-metrics.height * 0.95);
      expect(bounds.min.y).toBeGreaterThan(-metrics.height - 0.01);
      // Top roll tangency sits at y = 0 (bevel is compensated).
      expect(bounds.max.y).toBeLessThan(0.0005);
      expect(bounds.max.x).toBeLessThanOrEqual(metrics.halfWidth + 0.003);
      expect(bounds.min.x).toBeGreaterThanOrEqual(-metrics.halfWidth - 0.003);
      // The sleeve is crowned across its width and the domed rivets sit proud
      // of the front jaw, so depth exceeds the bare top-roll radius.
      const depthAllowance =
        metrics.rollRadius * 0.7 + metrics.rivetRadius;
      expect(bounds.max.z).toBeLessThanOrEqual(
        metrics.rollRadius + depthAllowance,
      );
      expect(bounds.min.z).toBeGreaterThanOrEqual(
        -metrics.rollRadius - depthAllowance,
      );
      rig.dispose();
    }
  });

  it("disposes only its own geometries and is idempotent", () => {
    const { metal, accent, rig } = build();
    const geometries = new Set<THREE.BufferGeometry>();
    rig.group.traverse((object) => {
      if (object instanceof THREE.Mesh) geometries.add(object.geometry);
    });
    expect(geometries.size).toBe(4);
    const geoDisposers = Array.from(geometries, (geometry) =>
      vi.spyOn(geometry, "dispose"),
    );
    const metalDispose = vi.spyOn(metal, "dispose");
    const accentDispose = vi.spyOn(accent, "dispose");

    rig.dispose();
    for (const spy of geoDisposers) expect(spy).toHaveBeenCalledTimes(1);
    expect(metalDispose).not.toHaveBeenCalled();
    expect(accentDispose).not.toHaveBeenCalled();
    expect(rig.group.parent).toBeNull();

    rig.dispose();
    for (const spy of geoDisposers) expect(spy).toHaveBeenCalledTimes(1);
  });

  it("has a single metrics record matching the pure helper", () => {
    const { rig } = build(0.36);
    const expected: RibbonClampMetrics = ribbonClampMetrics(0.36);
    expect(rig.metrics).toEqual(expected);
    rig.dispose();
  });
});
