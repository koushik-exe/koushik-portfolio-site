import type * as THREE_NS from "three";

export type RibbonClampOptions = {
  /** Shared brushed-metal material owned by the lanyard scene. */
  metal: THREE_NS.MeshStandardMaterial;
  /** Shared dark accent material owned by the lanyard scene. */
  accent: THREE_NS.MeshStandardMaterial;
  /** Actual world width of the ribbon strap at rest (default 0.234). */
  strapWidth: number;
};

export type RibbonClampMetrics = {
  /** Sanitised ribbon width used for every derived dimension. */
  strapWidth: number;
  /** Sheet-metal wall thickness of the folded sleeve. */
  thickness: number;
  /** Z-axis clearance from the ribbon plane to the inner jaw walls. */
  clearance: number;
  /** Outer radius of the rolled top captured by the header rule. */
  rollRadius: number;
  /** X-axis clearance between the ribbon edge and the inner cavity. */
  edgeClearance: number;
  /** Thickness of each folded side cheek. */
  cheekThickness: number;
  /** Overall outer width across both folded side cheeks. */
  outerWidth: number;
  /** Overall height from the top roll tangency down to the sleeve mouth. */
  height: number;
  /** Depth below the top roll where the ribbon leaves the clamp. */
  mouthDepth: number;
  /** Dome-head rivet radius. */
  rivetRadius: number;
  /** Horizontal offset of each rivet from the centreline. */
  rivetOffsetX: number;
  /** Rivet vertical position (negative: below the top-roll tangency). */
  rivetY: number;
  /** Half-width of the sleeve opening (ribbon half-width + edge clearance). */
  innerHalfWidth: number;
  /** Half of the outer width. */
  halfWidth: number;
  /** Centre X of each folded side cheek. */
  cheekHalfX: number;
  /** Alias for the centre X of each cheek plate. */
  cheekCenterX: number;
};

export type RibbonClampRig = {
  group: THREE_NS.Group;
  metrics: RibbonClampMetrics;
  dispose: () => void;
};

const DEFAULT_STRAP_WIDTH = 0.234;
const MIN_STRAP_WIDTH = 0.05;
const MAX_STRAP_WIDTH = 1.5;
const EDGE_CLEARANCE = 0.003;
const MOUTH_INSET = 0.004;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const sanitizeWidth = (strapWidth: number): number =>
  Number.isFinite(strapWidth) && strapWidth > 0
    ? clamp(strapWidth, MIN_STRAP_WIDTH, MAX_STRAP_WIDTH)
    : DEFAULT_STRAP_WIDTH;

/**
 * Derives every folded-clamp dimension from the actual ribbon width.
 *
 * Local frame: origin at the top-roll tangency with the header rule, +X across
 * the ribbon, +Y up toward the rule, +Z toward the viewer. All geometry lies
 * below the origin (y <= 0).
 */
export function ribbonClampMetrics(strapWidth: number): RibbonClampMetrics {
  const w = sanitizeWidth(strapWidth);
  const thickness = clamp(0.055 * w, 0.009, 0.022);
  const clearance = clamp(0.028 * w, 0.005, 0.01);
  const rollRadius = clearance + thickness;
  const cheekThickness = clamp(0.9 * thickness, 0.008, 0.02);
  const outerWidth = w + 2 * EDGE_CLEARANCE + 2 * cheekThickness;
  const height = clamp(0.72 * w, 0.15, 0.32);
  const mouthDepth = height - MOUTH_INSET;
  const rivetRadius = clamp(0.055 * w, 0.008, 0.016);
  const rivetOffsetX = Math.max(0.22 * w, 0.045);
  const rivetY = -0.42 * height;
  const innerHalfWidth = w / 2 + EDGE_CLEARANCE;
  const halfWidth = outerWidth / 2;
  const cheekHalfX = halfWidth - cheekThickness / 2;

  return {
    strapWidth: w,
    thickness,
    clearance,
    rollRadius,
    edgeClearance: EDGE_CLEARANCE,
    cheekThickness,
    outerWidth,
    height,
    mouthDepth,
    rivetRadius,
    rivetOffsetX,
    rivetY,
    innerHalfWidth,
    halfWidth,
    cheekHalfX,
    cheekCenterX: cheekHalfX,
  };
}

// Cross-width crown stamped into the sheet-metal sleeve. 0 would keep the old
// flat extrusion (whose front jaw reflected the dark studio backdrop as a
// uniform grey slab); ~0.6 bows the front/back jaws and roll so the same flat
// metal reads as formed steel catching the side lights.
const SLEEVE_CROWN = 0.62;

const fluteHalfHeight = (m: RibbonClampMetrics) =>
  Math.max(0.0055, 0.05 * m.height);
const lipBand = (m: RibbonClampMetrics) => Math.min(0.014, m.height * 0.12);
const lipDepth = (m: RibbonClampMetrics) => Math.min(0.0024, m.thickness * 0.22);

/** Outer front-jaw surface in the YZ plane before the cross-width crown. */
function frontJawZ(m: RibbonClampMetrics, y: number): number {
  const { rollRadius: R, thickness: p, height: H } = m;
  const half = fluteHalfHeight(m);
  let inset = 0;
  for (const centerY of [-0.62 * H, -0.78 * H]) {
    const d = Math.abs(y - centerY) / half;
    if (d < 1) {
      const c = Math.cos((d * Math.PI) / 2);
      inset += c * c * Math.min(0.0048, p * 0.45);
    }
  }
  const t = clamp((y + H) / lipBand(m), 0, 1);
  const wave = Math.sin(Math.PI * t);
  return R - inset + wave * wave * lipDepth(m);
}

/** Final front-jaw Z at a point, including the cross-width crown. */
function frontSurfaceZ(m: RibbonClampMetrics, x: number, y: number): number {
  const u = clamp(x / m.innerHalfWidth, -1, 1);
  const spread = 1 + SLEEVE_CROWN * (1 - u * u);
  return frontJawZ(m, y) * spread;
}

/**
 * Closed C-section profile in the (z, y) plane, ordered so that sweeping along
 * +X with the index winding used below leaves every face pointing out of the
 * steel (or into the ribbon cavity on the inner walls).
 */
function sleeveProfile(m: RibbonClampMetrics): Array<readonly [number, number]> {
  const { rollRadius: R, clearance: g, height: H } = m;
  const profile: Array<readonly [number, number]> = [];
  const push = (z: number, y: number) => {
    const last = profile[profile.length - 1];
    if (last && Math.hypot(z - last[0], y - last[1]) < 1e-6) return;
    profile.push([z, y]);
  };

  // Outer front jaw from the mouth up to the roll tangent.
  const frontSteps = 28;
  for (let i = 0; i <= frontSteps; i++) {
    const y = -H + ((H - R) * i) / frontSteps;
    push(frontJawZ(m, y), y);
  }
  // Outer roll: front tangent → top → back tangent.
  const rollSteps = 24;
  for (let i = 1; i <= rollSteps; i++) {
    const angle = (Math.PI * i) / rollSteps;
    push(R * Math.cos(angle), -R + R * Math.sin(angle));
  }
  // Outer back jaw down to the mouth.
  const backSteps = 8;
  for (let i = 1; i <= backSteps; i++) {
    push(-R, -R - ((H - R) * i) / backSteps);
  }
  // Back bottom rim across to the inner back jaw, then climb it.
  push(-g, -H);
  const innerSteps = 8;
  for (let i = 1; i <= innerSteps; i++) {
    push(-g, -H + ((H - R) * i) / innerSteps);
  }
  // Inner bore of the roll: back tangent → top → front tangent.
  for (let i = 1; i <= rollSteps; i++) {
    const angle = Math.PI - (Math.PI * i) / rollSteps;
    push(g * Math.cos(angle), -R + g * Math.sin(angle));
  }
  // Inner front jaw back down to the mouth. The closing wrap carries the front
  // bottom rim across to the outer front corner.
  for (let i = 1; i <= innerSteps; i++) {
    push(g, -R - ((H - R) * i) / innerSteps);
  }
  return profile;
}

/**
 * Sweeps the folded C-section across the ribbon width with a stamped crown.
 * The mesh is indexed so vertex normals blend around the profile and across X,
 * giving the flat metal real curved reflections and a soft rolled top.
 */
function buildSleeveGeometry(
  THREE: typeof THREE_NS,
  m: RibbonClampMetrics,
): THREE_NS.BufferGeometry {
  const profile = sleeveProfile(m);
  const xSteps = 18;
  const columns = xSteps + 1;
  const rows = profile.length;
  const positions = new Float32Array(rows * columns * 3);
  const half = m.innerHalfWidth;

  for (let j = 0; j < rows; j++) {
    const [baseZ, y] = profile[j];
    for (let i = 0; i < columns; i++) {
      const x = -half + (2 * half * i) / xSteps;
      const u = x / half;
      const spread = 1 + SLEEVE_CROWN * (1 - u * u);
      const k = (j * columns + i) * 3;
      positions[k] = x;
      positions[k + 1] = y;
      positions[k + 2] = baseZ * spread;
    }
  }

  const indices: number[] = [];
  for (let j = 0; j < rows; j++) {
    const nextRow = (j + 1) % rows;
    for (let i = 0; i < xSteps; i++) {
      const a = j * columns + i;
      const b = a + 1;
      const c = nextRow * columns + i;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

/** Rounded side plate closing one end of the folded C-section. */
function cheekShape(THREE: typeof THREE_NS, m: RibbonClampMetrics) {
  const R = m.rollRadius;
  const H = m.height;
  const corner = Math.min(0.006, H * 0.14);
  const shape = new THREE.Shape();
  const arcSteps = 20;

  shape.moveTo(-R, -H + corner);
  shape.lineTo(-R, -R);
  // Semicircular roll top, left → top → right.
  for (let i = 1; i <= arcSteps; i++) {
    const angle = Math.PI - (Math.PI * i) / arcSteps;
    shape.lineTo(Math.cos(angle) * R, -R + Math.sin(angle) * R);
  }
  shape.lineTo(R, -H + corner);
  // Bottom-right chamfer, flat bottom, bottom-left chamfer.
  shape.quadraticCurveTo(R, -H, R - corner, -H);
  shape.lineTo(-R + corner, -H);
  shape.quadraticCurveTo(-R, -H, -R, -H + corner);
  shape.closePath();
  return shape;
}

/**
 * Folded sheet-metal ribbon crimp for the lanyard's top end.
 *
 * The group origin is the top-roll tangency with the header rule; the sleeve,
 * cheeks, rivets and seat washers all sit at y <= 0. Seven meshes share four
 * geometries and the caller's brushed metal / dark accent materials: no own
 * materials, no textures and no animation state.
 */
export function createRibbonClamp(
  THREE: typeof THREE_NS,
  options: RibbonClampOptions,
): RibbonClampRig {
  const { metal, accent } = options;
  const metrics = ribbonClampMetrics(options.strapWidth);
  const {
    rollRadius: R,
    cheekThickness: s,
    rivetRadius: r,
    rivetOffsetX,
    rivetY,
    innerHalfWidth,
    cheekHalfX,
  } = metrics;

  const group = new THREE.Group();
  group.name = "lanyard-ribbon-clamp";
  group.userData.ribbonClamp = metrics;

  const geometries: THREE_NS.BufferGeometry[] = [];
  const place = (
    geometry: THREE_NS.BufferGeometry,
    material: THREE_NS.Material,
    position: readonly [number, number, number],
    name: string,
  ): THREE_NS.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.position.set(position[0], position[1], position[2]);
    mesh.castShadow = false;
    group.add(mesh);
    return mesh;
  };

  // 1. Folded C-section sleeve: crowned roll, jaw walls, press flutes, hem.
  const sleeveGeometry = buildSleeveGeometry(THREE, metrics);
  geometries.push(sleeveGeometry);
  place(sleeveGeometry, metal, [0, 0, 0], "sleeve");

  // 2. Two folded side cheeks sharing one rounded-plate geometry.
  const cheekGeometry = new THREE.ExtrudeGeometry(cheekShape(THREE, metrics), {
    depth: s,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: Math.min(0.001, s * 0.12),
    bevelSize: Math.min(0.0008, s * 0.1),
    bevelSegments: 2,
    curveSegments: 4,
  });
  const cheekBevel = Math.min(0.0008, s * 0.1);
  cheekGeometry.translate(0, 0, -s / 2);
  cheekGeometry.translate(0, -cheekBevel, 0);
  cheekGeometry.rotateY(Math.PI / 2);
  cheekGeometry.computeVertexNormals();
  geometries.push(cheekGeometry);
  place(cheekGeometry, metal, [-cheekHalfX, 0, 0], "cheekL");
  place(cheekGeometry, metal, [cheekHalfX, 0, 0], "cheekR");

  // 3. Two dome-head rivets, flattened along Z so they read as pressed rivets.
  const rivetGeometry = new THREE.SphereGeometry(
    r,
    16,
    8,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );
  rivetGeometry.rotateX(Math.PI / 2);
  rivetGeometry.scale(1, 1, 0.55);
  rivetGeometry.computeVertexNormals();
  geometries.push(rivetGeometry);
  // Seat the rivets and washers on the crowned jaw and tilt them to follow
  // the local slope at each off-centre position.
  const surfaceZ = (x: number) => frontSurfaceZ(metrics, x, rivetY);
  const yawAt = (x: number) =>
    Math.atan(
      (2 * SLEEVE_CROWN * R * x) / (innerHalfWidth * innerHalfWidth),
    );
  const rivetL = place(
    rivetGeometry,
    metal,
    [-rivetOffsetX, rivetY, surfaceZ(-rivetOffsetX) + 0.0006],
    "rivetL",
  );
  const rivetR = place(
    rivetGeometry,
    metal,
    [rivetOffsetX, rivetY, surfaceZ(rivetOffsetX) + 0.0006],
    "rivetR",
  );
  rivetL.rotation.y = yawAt(-rivetOffsetX);
  rivetR.rotation.y = yawAt(rivetOffsetX);

  // 4. Thin dark seat washers around each rivet, proud of the crowned jaw.
  const washerRadius = r * 1.5;
  const washerThickness = 0.0025;
  const washerGeometry = new THREE.CylinderGeometry(
    washerRadius,
    washerRadius,
    washerThickness,
    24,
  );
  washerGeometry.rotateX(Math.PI / 2);
  washerGeometry.computeVertexNormals();
  geometries.push(washerGeometry);
  const washerSeat = (x: number) =>
    surfaceZ(x) + washerThickness / 2 - 0.0006;
  const washerL = place(
    washerGeometry,
    accent,
    [-rivetOffsetX, rivetY, washerSeat(-rivetOffsetX)],
    "washerL",
  );
  const washerR = place(
    washerGeometry,
    accent,
    [rivetOffsetX, rivetY, washerSeat(rivetOffsetX)],
    "washerR",
  );
  washerL.rotation.y = yawAt(-rivetOffsetX);
  washerR.rotation.y = yawAt(rivetOffsetX);

  let disposed = false;
  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    for (const geometry of geometries) geometry.dispose();
  };

  return { group, metrics, dispose };
}
