import type * as THREE_NS from "three";

/**
 * Archival dossier metal top for the lanyard card.
 *
 * Card-local coordinates: origin at the card centre, +Y up (top edge at
 * height / 2 = +1.125), +Z toward the front face, +X toward the card's right.
 * The card body reaches z = ±(thickness / 2 + bevel) = ±0.016 and the painted
 * texture planes sit at z = ±faceOffset = ±0.0185, so every metal part is
 * built to sit proud of the texture planes (front and back alike).
 *
 * Parts (7 meshes, ~1.9k triangles, only options.metal / options.accent):
 *   1. Top cap: a C-clamp section swept along the top edge, both rounded
 *      corners and a short drop down each side, with front and back lips.
 *   2. + 3. Paired corner guards (accent): wider, prouder clamps over the two
 *      top corners, extending onto the top edge and down the sides.
 *   4. + 5. Bold rectangular slot liner, front and back: raised inner collar,
 *      chamfered plate and outer bevel around slot { x, y, w, h }.
 *   6. Slot sleeve (accent): a rectangular tube lining the die-cut opening
 *      through the card thickness so the hole reads as a finished metal port.
 *   7. D-ring shackle (metal): straight top bar + rounded top corners,
 *      vertical sides and an elliptical bottom that passes through the slot.
 *      It replaces the old hanging ring: the top-bar centreline passes through
 *      (0, ring.y + ring.radius, 0) = (0, 1.165, 0), the mesh is tilted
 *      rotation.y = PI/2 - 0.7, and group.userData.replaceRing is true.
 *
 * Nothing covers face art below y ≈ 0.93 (topY - 0.195) except the slot rim,
 * whose outer half-width stays inside |x| ≤ 0.28.
 */
export type TagTopOptions = {
  metal: THREE_NS.MeshStandardMaterial;
  accent: THREE_NS.MeshStandardMaterial;
  slot: { x: number; y: number; w: number; h: number };
  width: number;
  height: number;
  thickness: number;
  bevel: number;
  cornerRadius: number;
  faceOffset: number;
  ring: { radius: number; tube: number; y: number };
};

type PathSample = {
  /** Point on the card / slot outline in the XY plane. */
  x: number;
  y: number;
  /** Outward unit normal in the XY plane. */
  nx: number;
  ny: number;
};

type ProfilePoint = {
  /** Distance outward from the path (may be negative = inward). */
  r: number;
  /** Absolute z in card-local coordinates. */
  z: number;
};

type LoopPoint = { x: number; y: number };

// Budgets and fallbacks (the defaults the lanyard passes in).
const MAX_TRIANGLES = 2500;
const MAX_MESHES = 10;
const HANG_TILT = Math.PI / 2 - 0.7;

const num = (value: number | undefined, fallback: number): number =>
  typeof value === "number" && Number.isFinite(value) ? value : fallback;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/** Sample the cap outline clockwise: left side drop → left corner → top → right corner → right side drop. */
function buildCapPath(
  halfW: number,
  topY: number,
  radius: number,
  sideDrop: number,
  arcSegments: number,
): PathSample[] {
  const out: PathSample[] = [];
  const cx = halfW - radius;
  const cy = topY - radius;
  const ySide = topY - radius - sideDrop;

  out.push({ x: -halfW, y: ySide, nx: -1, ny: 0 });
  for (let k = 1; k <= arcSegments; k++) {
    const theta = Math.PI - (k / arcSegments) * (Math.PI / 2);
    out.push({
      x: -cx + radius * Math.cos(theta),
      y: cy + radius * Math.sin(theta),
      nx: Math.cos(theta),
      ny: Math.sin(theta),
    });
  }
  out.push({ x: cx, y: topY, nx: 0, ny: 1 });
  for (let k = 1; k <= arcSegments; k++) {
    const theta = Math.PI / 2 - (k / arcSegments) * (Math.PI / 2);
    out.push({
      x: cx + radius * Math.cos(theta),
      y: cy + radius * Math.sin(theta),
      nx: Math.cos(theta),
      ny: Math.sin(theta),
    });
  }
  out.push({ x: halfW, y: ySide, nx: 1, ny: 0 });
  return out;
}

/**
 * Open path for one corner guard, always traversed with the outward normal on
 * the left so the shared sweep winding stays valid for both corners.
 */
function buildGuardPath(
  side: -1 | 1,
  halfW: number,
  topY: number,
  radius: number,
  sideDrop: number,
  topLength: number,
  arcSegments: number,
): PathSample[] {
  const out: PathSample[] = [];
  const cx = halfW - radius;
  const cy = topY - radius;
  const ySide = topY - radius - sideDrop;

  if (side < 0) {
    out.push({ x: -halfW, y: ySide, nx: -1, ny: 0 });
    for (let k = 1; k <= arcSegments; k++) {
      const theta = Math.PI - (k / arcSegments) * (Math.PI / 2);
      out.push({
        x: -cx + radius * Math.cos(theta),
        y: cy + radius * Math.sin(theta),
        nx: Math.cos(theta),
        ny: Math.sin(theta),
      });
    }
    out.push({ x: -cx + topLength, y: topY, nx: 0, ny: 1 });
  } else {
    out.push({ x: cx - topLength, y: topY, nx: 0, ny: 1 });
    for (let k = 1; k <= arcSegments; k++) {
      const theta = Math.PI / 2 - (k / arcSegments) * (Math.PI / 2);
      out.push({
        x: cx + radius * Math.cos(theta),
        y: cy + radius * Math.sin(theta),
        nx: Math.cos(theta),
        ny: Math.sin(theta),
      });
    }
    out.push({ x: halfW, y: ySide, nx: 1, ny: 0 });
  }
  return out;
}

/** Closed clockwise rounded-rectangle loop (outward normal on the left). */
function buildSlotPath(
  halfW: number,
  halfH: number,
  corner: number,
  arcSegments: number,
): PathSample[] {
  const out: PathSample[] = [];
  const cw = halfW - corner;
  const ch = halfH - corner;

  // Top edge, left → right.
  out.push({ x: -cw, y: halfH, nx: 0, ny: 1 });
  out.push({ x: cw, y: halfH, nx: 0, ny: 1 });
  // Top-right corner, 90° → 0°.
  for (let k = 1; k <= arcSegments; k++) {
    const theta = Math.PI / 2 - (k / arcSegments) * (Math.PI / 2);
    out.push({
      x: cw + corner * Math.cos(theta),
      y: ch + corner * Math.sin(theta),
      nx: Math.cos(theta),
      ny: Math.sin(theta),
    });
  }
  // Right edge, top → bottom.
  out.push({ x: halfW, y: -ch, nx: 1, ny: 0 });
  // Bottom-right corner, 0° → -90°.
  for (let k = 1; k <= arcSegments; k++) {
    const theta = -(k / arcSegments) * (Math.PI / 2);
    out.push({
      x: cw + corner * Math.cos(theta),
      y: -ch + corner * Math.sin(theta),
      nx: Math.cos(theta),
      ny: Math.sin(theta),
    });
  }
  // Bottom edge, right → left.
  out.push({ x: -cw, y: -halfH, nx: 0, ny: -1 });
  // Bottom-left corner, -90° → -180°.
  for (let k = 1; k <= arcSegments; k++) {
    const theta = -Math.PI / 2 - (k / arcSegments) * (Math.PI / 2);
    out.push({
      x: -cw + corner * Math.cos(theta),
      y: -ch + corner * Math.sin(theta),
      nx: Math.cos(theta),
      ny: Math.sin(theta),
    });
  }
  // Left edge, bottom → top.
  out.push({ x: -halfW, y: ch, nx: -1, ny: 0 });
  // Top-left corner, 180° → 90°; the final quarter-segment closes back to the
  // first top-edge sample.
  for (let k = 1; k < arcSegments; k++) {
    const theta = Math.PI - (k / arcSegments) * (Math.PI / 2);
    out.push({
      x: -cw + corner * Math.cos(theta),
      y: ch + corner * Math.sin(theta),
      nx: Math.cos(theta),
      ny: Math.sin(theta),
    });
  }
  return out;
}

function offsetPath(
  path: readonly PathSample[],
  dx: number,
  dy: number,
): PathSample[] {
  return path.map((p) => ({ x: p.x + dx, y: p.y + dy, nx: p.nx, ny: p.ny }));
}

/**
 * Sweep a clockwise (r, z) profile along a path whose outward normal sits on
 * the left of travel. Quads wind so their normals face out of the solid; open
 * paths are closed with triangulated end caps. Indexed + computeVertexNormals
 * gives softly rounded chamfers, and mid-points in the profile hold flat
 * surfaces flat.
 */
function buildSweepGeometry(
  THREE: typeof THREE_NS,
  path: readonly PathSample[],
  profile: readonly ProfilePoint[],
  closed: boolean,
): THREE_NS.BufferGeometry {
  const profileCount = profile.length;
  const sampleCount = path.length;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < sampleCount; i++) {
    const p = path[i];
    for (let j = 0; j < profileCount; j++) {
      const q = profile[j];
      positions.push(p.x + p.nx * q.r, p.y + p.ny * q.r, q.z);
    }
  }

  const segmentCount = closed ? sampleCount : sampleCount - 1;
  for (let s = 0; s < segmentCount; s++) {
    const a = s;
    const b = (s + 1) % sampleCount;
    for (let j = 0; j < profileCount; j++) {
      const j1 = (j + 1) % profileCount;
      const a0 = a * profileCount + j;
      const a1 = a * profileCount + j1;
      const b0 = b * profileCount + j;
      const b1 = b * profileCount + j1;
      indices.push(a0, b0, b1, a0, b1, a1);
    }
  }

  if (!closed) {
    const contour = profile.map((q) => new THREE.Vector2(q.r, q.z));
    const capFaces = THREE.ShapeUtils.triangulateShape(contour, []);
    // Outward normal of the quad strips is T × (N × Z basis normal). At the
    // start cap we want -T, at the end cap +T, so the 2D cross product in the
    // (r, z) basis must be negative for the start and positive for the end.
    const caps: ReadonlyArray<{ sample: number; sign: number }> = [
      { sample: 0, sign: -1 },
      { sample: sampleCount - 1, sign: 1 },
    ];
    for (const cap of caps) {
      const base = cap.sample * profileCount;
      for (const face of capFaces) {
        const [i0, i1, i2] = face;
        const p0 = profile[i0];
        const p1 = profile[i1];
        const p2 = profile[i2];
        const cross =
          (p1.r - p0.r) * (p2.z - p0.z) - (p1.z - p0.z) * (p2.r - p0.r);
        if (cross === 0) continue;
        const flip = Math.sign(cross) !== cap.sign;
        indices.push(
          base + i0,
          base + (flip ? i2 : i1),
          base + (flip ? i1 : i2),
        );
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

/**
 * Planar closed-loop wire tube. The loop is traversed clockwise in the XY
 * plane (outward in-plane normal A = (-ty, tx)); the cross-section is swept
 * with the constant binormal +Z so the tube never twists.
 */
function buildLoopTubeGeometry(
  THREE: typeof THREE_NS,
  loop: readonly LoopPoint[],
  tubeRadius: number,
  radialSegments: number,
): THREE_NS.BufferGeometry {
  const count = loop.length;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < count; i++) {
    const prev = loop[(i + count - 1) % count];
    const cur = loop[i];
    const next = loop[(i + 1) % count];
    let tx = next.x - prev.x;
    let ty = next.y - prev.y;
    const length = Math.hypot(tx, ty) || 1;
    tx /= length;
    ty /= length;
    const ax = -ty;
    const ay = tx;
    for (let j = 0; j < radialSegments; j++) {
      const angle = (j / radialSegments) * Math.PI * 2;
      const along = Math.cos(angle) * tubeRadius;
      const across = Math.sin(angle) * tubeRadius;
      positions.push(cur.x + ax * along, cur.y + ay * along, across);
    }
  }

  for (let i = 0; i < count; i++) {
    const i1 = (i + 1) % count;
    for (let j = 0; j < radialSegments; j++) {
      const j1 = (j + 1) % radialSegments;
      const a0 = i * radialSegments + j;
      const a1 = i * radialSegments + j1;
      const b0 = i1 * radialSegments + j;
      const b1 = i1 * radialSegments + j1;
      indices.push(a0, a1, b1, a0, b1, b0);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

/**
 * D-ring loop centreline in its local XY plane: straight top bar, rounded top
 * corners, vertical sides, elliptical U bottom. Traversed clockwise.
 */
function buildShackleLoop(
  topY: number,
  midY: number,
  bottomY: number,
  halfWidth: number,
  cornerRadius: number,
): LoopPoint[] {
  const out: LoopPoint[] = [];
  const cornerCx = halfWidth - cornerRadius;
  const cornerCy = topY - cornerRadius;
  const ry = midY - bottomY;

  // Straight top bar (the middle sample is the hang point at x = 0).
  out.push({ x: -cornerCx, y: topY });
  out.push({ x: 0, y: topY });
  out.push({ x: cornerCx, y: topY });

  // Top-right corner, 60° → 30° → 0°.
  for (const deg of [60, 30, 0]) {
    const theta = (deg * Math.PI) / 180;
    out.push({
      x: cornerCx + cornerRadius * Math.cos(theta),
      y: cornerCy + cornerRadius * Math.sin(theta),
    });
  }

  // Right side down to the ellipse equator.
  out.push({ x: halfWidth, y: midY });

  // Bottom half-ellipse, 0° → -180° in 12 steps.
  const bottomSegments = 12;
  for (let k = 1; k <= bottomSegments; k++) {
    const theta = -(k / bottomSegments) * Math.PI;
    out.push({ x: halfWidth * Math.cos(theta), y: midY + ry * Math.sin(theta) });
  }

  // Left side up to the top-left corner.
  out.push({ x: -halfWidth, y: cornerCy });

  // Top-left corner, 150° → 120°; the closing segment returns to the first
  // top-bar sample at 90°.
  for (const deg of [150, 120]) {
    const theta = (deg * Math.PI) / 180;
    out.push({
      x: -cornerCx + cornerRadius * Math.cos(theta),
      y: cornerCy + cornerRadius * Math.sin(theta),
    });
  }
  return out;
}

function countTriangles(geometry: THREE_NS.BufferGeometry): number {
  const index = geometry.getIndex();
  if (index) return Math.floor(index.count / 3);
  const position = geometry.getAttribute("position");
  return position ? Math.floor(position.count / 3) : 0;
}

export function createTagTop(
  THREE: typeof THREE_NS,
  options: TagTopOptions,
): THREE_NS.Group {
  const width = Math.max(0.4, num(options.width, 1.6));
  const height = Math.max(0.4, num(options.height, 2.25));
  const thickness = Math.max(0.004, num(options.thickness, 0.018));
  const bevel = Math.max(0.001, num(options.bevel, 0.007));
  const faceOffset = Math.max(0.01, num(options.faceOffset, 0.0185));

  const halfW = width / 2;
  const halfH = height / 2;
  const topY = halfH;
  /** Outer card body face: thickness / 2 + bevel (default 0.016). */
  const bodyHalf = thickness / 2 + bevel;
  /** Texture planes sit here; metal must stay outside this plane (default 0.0185). */
  const faceZ = Math.max(faceOffset, bodyHalf);

  const radius = clamp(
    num(options.cornerRadius, 0.117),
    0.02,
    Math.min(halfW, halfH) * 0.45,
  );

  const slotX = num(options.slot?.x, 0);
  const slotY = num(options.slot?.y, 0.995);
  const slotW = clamp(num(options.slot?.w, 0.34), 0.08, width - 0.1);
  const slotH = clamp(num(options.slot?.h, 0.07), 0.03, 0.4);

  const ringRadius = Math.max(0.02, num(options.ring?.radius, 0.095));
  const ringTube = clamp(num(options.ring?.tube, 0.0135), 0.006, 0.03);
  const ringY = num(options.ring?.y, 1.07);
  /** Centreline top of the replacement shackle: the old ring's hang point. */
  const hangTopY = ringY + ringRadius;

  // -------------------------------------------------------------------------
  // Dimensional design (derived from the card so other sizes still fit).
  // -------------------------------------------------------------------------
  /** Lip outer thickness beyond the card body (0.003 proud of the texture). */
  const capLipOut = Math.max(0.003, faceZ - bodyHalf + 0.003);
  const guardLipOut = capLipOut + 0.0042;
  const capOut = 0.009;
  const guardOut = capOut + 0.0055;
  const capLipIn = 0.036;
  const guardLipIn = 0.06;
  const embed = 0.0006;
  const lipSeatZ = Math.max(0.002, bodyHalf - embed);
  const capZ = bodyHalf + capLipOut;
  const guardZ = bodyHalf + guardLipOut;

  // Nothing may cover face art below y ≈ 0.93 (topY - 0.195).
  const artFloor = topY - 0.195;
  const sideBudget = Math.max(0.008, topY - radius - artFloor);
  const capSideDrop = Math.min(0.05, sideBudget * 0.68);
  const guardSideDrop = Math.min(0.075, sideBudget);
  const guardTopLength = Math.min(0.088, Math.max(0.03, halfW - radius - 0.02));

  // -------------------------------------------------------------------------
  // Profiles (clockwise in the r–z basis: front lip top → outer edge → back
  // lip → notch that receives the card).
  // -------------------------------------------------------------------------
  const capChamfer = 0.0034;
  const capProfile: ProfilePoint[] = [
    { r: -capLipIn, z: capZ },
    { r: 0, z: capZ },
    { r: capOut - capChamfer, z: capZ },
    { r: capOut, z: capZ - capChamfer },
    { r: capOut, z: 0 },
    { r: capOut, z: -capZ + capChamfer },
    { r: capOut - capChamfer, z: -capZ },
    { r: 0, z: -capZ },
    { r: -capLipIn, z: -capZ },
    { r: -capLipIn, z: -lipSeatZ },
    { r: -0.001, z: -lipSeatZ },
    { r: -0.001, z: lipSeatZ },
    { r: -capLipIn, z: lipSeatZ },
  ];

  const guardChamfer = 0.005;
  const guardProfile: ProfilePoint[] = [
    { r: -guardLipIn, z: guardZ },
    { r: 0, z: guardZ },
    { r: guardOut - guardChamfer, z: guardZ },
    { r: guardOut, z: guardZ - guardChamfer },
    { r: guardOut, z: 0 },
    { r: guardOut, z: -guardZ + guardChamfer },
    { r: guardOut - guardChamfer, z: -guardZ },
    { r: 0, z: -guardZ },
    { r: -guardLipIn, z: -guardZ },
    { r: -guardLipIn, z: -lipSeatZ },
    { r: -0.001, z: -lipSeatZ },
    { r: -0.001, z: lipSeatZ },
    { r: -guardLipIn, z: lipSeatZ },
  ];

  // -------------------------------------------------------------------------
  // Slot liner sizing. The rim stays inside |x| ≤ 0.28 so it is the only part
  // allowed to dip below the art floor.
  // -------------------------------------------------------------------------
  const slotHalfW = slotW / 2;
  const slotHalfH = slotH / 2;
  const slotCorner = clamp(0.012, 0.002, slotHalfH * 0.6);
  const maxRimByBudget = 0.28 - Math.abs(slotX) - slotHalfW;
  const rim = clamp(Math.min(0.052, maxRimByBudget), 0.024, 0.052);
  const linerBaseZ = faceZ - 0.0005;
  const linerLipH = 0.0125;
  const linerPlateH = 0.0085;
  const linerEdgeH = 0.004;
  const linerLipW = Math.min(0.006, rim * 0.2);
  const linerInW = Math.min(0.013, rim * 0.3);
  const linerPlateEnd = rim - 0.008;
  const linerPlateMid = (linerInW + linerPlateEnd) / 2;

  const linerLocal: ReadonlyArray<readonly [number, number]> = [
    [0, 0],
    [0, linerLipH],
    [linerLipW, linerLipH],
    [linerInW, linerPlateH],
    [linerPlateMid, linerPlateH],
    [linerPlateEnd, linerPlateH],
    [rim, linerEdgeH],
    [rim, 0],
  ];
  const linerFrontProfile: ProfilePoint[] = linerLocal.map(([r, h]) => ({
    r,
    z: linerBaseZ + h,
  }));
  // Reversing the list restores clockwise winding after mirroring z.
  const linerBackProfile: ProfilePoint[] = [...linerFrontProfile]
    .reverse()
    .map((q) => ({ r: q.r, z: -q.z }));

  const sleeveInner = -0.001;
  const sleeveOuter = Math.min(0.008, rim * 0.3);
  const sleeveHalfZ = linerBaseZ + 0.0006;
  const sleeveProfile: ProfilePoint[] = [
    { r: sleeveInner, z: sleeveHalfZ },
    { r: sleeveOuter, z: sleeveHalfZ },
    { r: sleeveOuter, z: -sleeveHalfZ },
    { r: sleeveInner, z: -sleeveHalfZ },
  ];

  const baseSlotPath = offsetPath(
    buildSlotPath(slotHalfW, slotHalfH, slotCorner, 4),
    slotX,
    slotY,
  );
  const capPath = buildCapPath(halfW, topY, radius, capSideDrop, 6);
  const leftGuardPath = buildGuardPath(
    -1,
    halfW,
    topY,
    radius,
    guardSideDrop,
    guardTopLength,
    5,
  );
  const rightGuardPath = buildGuardPath(
    1,
    halfW,
    topY,
    radius,
    guardSideDrop,
    guardTopLength,
    5,
  );

  // -------------------------------------------------------------------------
  // D-ring shackle path: bottom wire sits clear inside the slot opening so it
  // passes through the card without touching the liner, whatever the tilt
  // lets it cross at z = ±bodyHalf.
  // -------------------------------------------------------------------------
  const slotBottom = slotY - slotHalfH;
  const slotClearance = 0.006;
  const shackleTube = ringTube;
  const shackleHalfW = clamp(slotW * 0.21, 0.05, 0.085);
  const shackleBottomY = slotBottom + slotClearance + shackleTube;
  const loopHeightBudget = Math.max(0.06, hangTopY - shackleBottomY);
  const shackleRy = clamp(
    Math.min(slotH * 0.94, loopHeightBudget * 0.55),
    0.03,
    0.085,
  );
  const shackleMidY = shackleBottomY + shackleRy;
  const shackleCorner = clamp(
    0.024,
    0.006,
    Math.max(
      0.006,
      Math.min(shackleHalfW * 0.4, (hangTopY - shackleMidY) * 0.4),
    ),
  );
  const shackleLoop = buildShackleLoop(
    hangTopY,
    shackleMidY,
    shackleBottomY,
    shackleHalfW,
    shackleCorner,
  );

  // -------------------------------------------------------------------------
  // Assemble the group.
  // -------------------------------------------------------------------------
  const group = new THREE.Group();
  group.name = "lanyard-tag-top";

  const geometries: THREE_NS.BufferGeometry[] = [];
  let meshCount = 0;
  let triangles = 0;

  const addMesh = (
    name: string,
    geometry: THREE_NS.BufferGeometry,
    material: THREE_NS.MeshStandardMaterial,
    rotationY = 0,
  ): void => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    if (rotationY !== 0) mesh.rotation.y = rotationY;
    group.add(mesh);
    geometries.push(geometry);
    meshCount += 1;
    triangles += countTriangles(geometry);
  };

  addMesh(
    "tag-top-cap",
    buildSweepGeometry(THREE, capPath, capProfile, false),
    options.metal,
  );
  addMesh(
    "tag-top-guard-left",
    buildSweepGeometry(THREE, leftGuardPath, guardProfile, false),
    options.accent,
  );
  addMesh(
    "tag-top-guard-right",
    buildSweepGeometry(THREE, rightGuardPath, guardProfile, false),
    options.accent,
  );
  addMesh(
    "tag-top-slot-liner-front",
    buildSweepGeometry(THREE, baseSlotPath, linerFrontProfile, true),
    options.metal,
  );
  addMesh(
    "tag-top-slot-liner-back",
    buildSweepGeometry(THREE, baseSlotPath, linerBackProfile, true),
    options.metal,
  );
  addMesh(
    "tag-top-slot-sleeve",
    buildSweepGeometry(THREE, baseSlotPath, sleeveProfile, true),
    options.accent,
  );
  addMesh(
    "tag-top-shackle",
    buildLoopTubeGeometry(THREE, shackleLoop, shackleTube, 12),
    options.metal,
    HANG_TILT,
  );

  // Contract for the lanyard integration: swap out the old hanging ring, keep
  // the hang point at (0, 1.165, 0), and dispose every geometry we created.
  group.userData.replaceRing = true;
  group.userData.dispose = (): void => {
    for (const geometry of geometries) geometry.dispose();
    geometries.length = 0;
    group.clear();
  };
  group.userData.meshes = meshCount;
  group.userData.triangles = triangles;
  group.userData.budget = { meshes: MAX_MESHES, triangles: MAX_TRIANGLES };
  group.userData.hangPoint = { x: 0, y: hangTopY, z: 0 };

  return group;
}
