import type * as THREE_NS from "three";

export type HangerMaterialsOptions = {
  metal: THREE_NS.MeshStandardMaterial;
  accent: THREE_NS.MeshStandardMaterial;
  /** Actual world width of the ribbon strap (0.36 * strapWidth setting; default 0.234, range ~0.144–0.72). */
  strapWidth: number;
  /** Card ring dimensions, torus radius 0.095, tube 0.0135. */
  ring: { radius: number; tube: number };
};

type ProfilePoint = readonly [radius: number, height: number];
type Vec3Tuple = readonly [x: number, y: number, z: number];

/** Where the ribbon enters the crown roller and where its hidden end sits. */
export const HANGER_FIT = { reach: 0.318, tuck: 0.276 } as const;

/**
 * Locked D-carabiner / oval quick-link gate hanger for the lanyard strap.
 *
 * Stack, bottom to top (clampGroup local coordinates, origin at the top of the
 * card hang point, +Y up toward the strap, +Z toward the viewer):
 *   1. Oval quick-link eye in the XY plane. Its opening (≈0.040 × 0.048) is
 *      larger than the card ring tube and straddles the ring's top arc.
 *   2. Dark swivel drum + silver swivel stem (forged lug into the frame).
 *   3. D frame: straight spine on -X, round shoulders on top/bottom, closed on
 *      the right by a straight gate bar. Hinge barrel (along Z), dark step band,
 *      ribbed screw-lock collar and domed latch nose all sit on the gate axis.
 *   4. Dark saddle block over the frame apex, carrying a horizontal ribbed
 *      crown roller (axis X) with dark flanged end caps. The ribbon enters the
 *      roller at `reach` and its hidden end sits at `tuck` inside the roller.
 */
export function createHanger(
  THREE: typeof THREE_NS,
  options: HangerMaterialsOptions,
): THREE_NS.Group {
  const { metal, accent, strapWidth, ring } = options;
  const group = new THREE.Group();
  group.name = "lanyard-hanger";

  const HALF_PI = Math.PI / 2;

  const lathe = (
    profile: readonly ProfilePoint[],
    segments: number,
  ): THREE_NS.LatheGeometry =>
    new THREE.LatheGeometry(
      profile.map(
        ([radius, height]) =>
          new THREE.Vector2(Math.max(radius, 0), height),
      ),
      segments,
    );

  const place = (
    geometry: THREE_NS.BufferGeometry,
    material: THREE_NS.MeshStandardMaterial,
    position: Vec3Tuple,
    rotation?: Vec3Tuple,
  ): THREE_NS.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    if (rotation) {
      mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
    }
    mesh.castShadow = false;
    group.add(mesh);
    return mesh;
  };

  // ---------------------------------------------------------------------------
  // 1. Oval interlock link — XY plane, passes around the card ring (top y = 0)
  //    Outer envelope: x ±0.040, y -0.0186…0.0794. Hole: ≈0.040 × 0.048.
  // ---------------------------------------------------------------------------
  const linkRadius = 0.029;
  const linkTube = Math.min(0.0105, Math.max(0.009, ring.tube * 0.73));
  const link = place(
    new THREE.TorusGeometry(linkRadius, linkTube, 12, 32),
    metal,
    [0, 0.0304, 0],
  );
  link.scale.set(1.04, 1.26, 1);

  // ---------------------------------------------------------------------------
  // 2. Swivel drum (dark) + swivel stem (metal) feeding the frame bottom
  // ---------------------------------------------------------------------------
  place(
    lathe(
      [
        [0, 0],
        [0.022, 0],
        [0.029, 0.005],
        [0.034, 0.01],
        [0.034, 0.021],
        [0.03, 0.027],
        [0.024, 0.032],
        [0, 0.032],
      ],
      28,
    ),
    accent,
    [0, 0.066, 0],
  );

  place(
    lathe(
      [
        [0, 0],
        [0.025, 0],
        [0.0295, 0.004],
        [0.0295, 0.01],
        [0.023, 0.017],
        [0.021, 0.03],
        [0.0255, 0.036],
        [0.0255, 0.043],
        [0.018, 0.046],
        [0, 0.046],
      ],
      26,
    ),
    metal,
    [0, 0.094, 0],
  );

  // ---------------------------------------------------------------------------
  // 3. D frame — open C tube: straight spine at x ≈ -0.066, rounded shoulders,
  //    both ends tucked inside the gate hardware on the right (x = gateX).
  // ---------------------------------------------------------------------------
  const gateX = 0.062;
  const frameRadius = 0.019;
  const framePoints: ReadonlyArray<readonly [number, number]> = [
    [gateX, 0.216],
    [gateX, 0.228],
    [gateX - 0.012, 0.238],
    [gateX - 0.036, 0.245],
    [-0.004, 0.246],
    [-0.034, 0.242],
    [-0.055, 0.23],
    [-0.065, 0.208],
    [-0.066, 0.186],
    [-0.065, 0.164],
    [-0.058, 0.145],
    [-0.04, 0.131],
    [-0.012, 0.124],
    [0.018, 0.125],
    [0.044, 0.134],
    [0.058, 0.144],
    [gateX, 0.152],
    [gateX, 0.158],
  ];
  const frameCurve = new THREE.CatmullRomCurve3(
    framePoints.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    false,
    "centripetal",
  );
  place(
    new THREE.TubeGeometry(frameCurve, 48, frameRadius, 10, false),
    metal,
    [0, 0, 0],
  );

  // ---------------------------------------------------------------------------
  // 4. Gate column on the right side of the D
  //    Gate bar spans y 0.1225–0.2515; every end is buried in hardware below.
  // ---------------------------------------------------------------------------
  place(
    new THREE.CapsuleGeometry(0.0175, 0.094, 4, 14),
    metal,
    [gateX, 0.187, 0],
  );

  // Hinge barrel (along Z): spans x 0.039–0.085, y 0.120–0.166, z ±0.040.
  place(
    new THREE.CapsuleGeometry(0.023, 0.034, 4, 18),
    metal,
    [gateX, 0.143, 0],
    [HALF_PI, 0, 0],
  );

  // Dark step band sitting on the hinge, y 0.156–0.172, r 0.029.
  place(
    lathe(
      [
        [0, 0],
        [0.026, 0],
        [0.029, 0.0035],
        [0.029, 0.0125],
        [0.026, 0.016],
        [0, 0.016],
      ],
      22,
    ),
    accent,
    [gateX, 0.156, 0],
  );

  // Screw-lock collar: 3 bold ribs (base r 0.0255, peak r 0.0315), y 0.170–0.231.
  const collarBase = 0.0255;
  const collarPeak = 0.0315;
  const ribCount = 3;
  const ribMargin = 0.005;
  const ribPitch = 0.017;
  const ribHalf = 0.0056;
  const ribChamfer = 0.0018;
  const collarHeight = ribMargin * 2 + ribPitch * ribCount; // 0.061
  const collarProfile: Array<[number, number]> = [
    [0, 0],
    [collarBase, 0],
  ];
  for (let i = 0; i < ribCount; i++) {
    const center = ribMargin + (i + 0.5) * ribPitch;
    collarProfile.push(
      [collarBase, center - ribHalf - ribChamfer],
      [collarPeak, center - ribHalf],
      [collarPeak, center + ribHalf],
      [collarBase, center + ribHalf + ribChamfer],
    );
  }
  collarProfile.push([collarBase, collarHeight], [0, collarHeight]);
  place(lathe(collarProfile, 28), metal, [gateX, 0.17, 0]);

  // Domed latch nose: spans y 0.2135–0.2585, swallows the gate bar top and the
  // upper frame shoulder.
  place(new THREE.SphereGeometry(0.0225, 18, 12), metal, [gateX, 0.236, 0]);

  // ---------------------------------------------------------------------------
  // 5. Top crown — dark saddle + horizontal ribbed roller + dark flanged caps
  // ---------------------------------------------------------------------------
  const crownY = 0.296;

  // Saddle pill along X over the frame apex: x ±0.052, y 0.216–0.268, z ±0.026.
  place(
    new THREE.CapsuleGeometry(0.026, 0.052, 4, 20),
    accent,
    [0, 0.242, 0],
    [0, 0, HALF_PI],
  );

  // Ribbed roller along X. Length = 1.25 * strapWidth (≥ 1.2 * strapWidth so it
  // covers the ribbon across X at every strap setting).
  const crownLength = Math.max(0.12, strapWidth * 1.25);
  const barrelPeak = 0.0415;
  const barrelValley = 0.036;
  const grooveCount = Math.min(
    12,
    Math.max(3, Math.round(crownLength / 0.048)),
  );
  const land = Math.min(0.012, crownLength * 0.07);
  const period = (crownLength - land * 2) / grooveCount;
  const grooveWidth = Math.min(0.022, period * 0.52);
  const valleyFlat = grooveWidth * 0.4;
  const barrelProfile: Array<[number, number]> = [
    [0, 0],
    [barrelPeak, 0],
  ];
  for (let i = 0; i < grooveCount; i++) {
    const center = land + (i + 0.5) * period;
    barrelProfile.push(
      [barrelPeak, center - grooveWidth / 2],
      [barrelValley, center - valleyFlat / 2],
      [barrelValley, center + valleyFlat / 2],
      [barrelPeak, center + grooveWidth / 2],
    );
  }
  barrelProfile.push([barrelPeak, crownLength], [0, crownLength]);
  place(
    lathe(barrelProfile, 28),
    metal,
    [-crownLength / 2, crownY, 0],
    [0, 0, -HALF_PI],
  );

  // Flanged end caps (radius 0.044, 0.020 thick including a raised hub).
  const capProfile: ProfilePoint[] = [
    [0, 0],
    [0.039, 0],
    [0.044, 0.0045],
    [0.044, 0.011],
    [0.0395, 0.0155],
    [0.03, 0.0155],
    [0.027, 0.02],
    [0, 0.02],
  ];
  const capGeometry = lathe(capProfile, 24);
  place(capGeometry, accent, [crownLength / 2, crownY, 0], [0, 0, -HALF_PI]);
  place(capGeometry, accent, [-crownLength / 2, crownY, 0], [0, 0, HALF_PI]);

  // ---------------------------------------------------------------------------
  // Ribbon hide points: both stay inside the roller where its valley radius
  // (0.036) still leaves enough Z thickness across the ribbon width.
  group.userData.hanger = { ...HANGER_FIT };

  return group;
}
