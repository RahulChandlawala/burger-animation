import * as THREE from "three";

/** Seeded random numbers, so the burger looks the same on every load. */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Spins a 2D outline of [radius, height] points into a solid. */
function lathe(points: [number, number][]) {
  const curve = new THREE.SplineCurve(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
  );
  const outline = curve.getPoints(48);
  outline.forEach((p) => (p.x = Math.max(p.x, 0)));
  return new THREE.LatheGeometry(outline, 64);
}

function deform(
  geometry: THREE.BufferGeometry,
  move: (v: THREE.Vector3) => void,
) {
  const position = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    move(v);
    position.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export const bottomBun = lathe([
  [0, -0.24],
  [0.95, -0.23],
  [1.24, -0.1],
  [1.27, 0.08],
  [1.14, 0.21],
  [0, 0.22],
]);

export const patty = deform(
  lathe([
    [0, -0.2],
    [1.05, -0.19],
    [1.31, -0.07],
    [1.31, 0.08],
    [1.08, 0.19],
    [0, 0.2],
  ]),
  (v) => {
    const a = Math.atan2(v.z, v.x);
    const bump = 1 + 0.025 * Math.sin(a * 11) + 0.018 * Math.sin(a * 23 + 2);
    v.x *= bump;
    v.z *= bump;
    v.y += 0.018 * Math.sin(v.x * 13) * Math.cos(v.z * 11);
  },
);

export const cheese = deform(
  new THREE.BoxGeometry(2.15, 0.07, 2.15, 32, 1, 32),
  (v) => {
    // Droop whatever hangs over the edge of the patty.
    const overhang = Math.max(Math.hypot(v.x, v.z) - 1.02, 0);
    v.y -= overhang * overhang * 1.5 + overhang * 0.12;
    const pull = 1 - overhang * 0.16;
    v.x *= pull;
    v.z *= pull;
  },
);

export const lettuce = deform(
  new THREE.CylinderGeometry(1.38, 1.38, 0.06, 96, 4),
  (v) => {
    const a = Math.atan2(v.z, v.x);
    const edge = Math.hypot(v.x, v.z) / 1.38;
    v.y += edge * edge * (0.12 * Math.sin(a * 9) + 0.05 * Math.sin(a * 17));
    const ruffle = 1 + 0.06 * edge * Math.sin(a * 13);
    v.x *= ruffle;
    v.z *= ruffle;
  },
);

const crownOutline: [number, number][] = [
  [0, -0.2],
  [1.1, -0.19],
  [1.3, -0.04],
  [1.24, 0.24],
  [0.92, 0.55],
  [0.48, 0.72],
  [0, 0.76],
];

export const topBun = lathe(crownOutline);

/** Positions and angles of the sesame seeds on the crown. */
export const seeds = (() => {
  const random = seeded(7);
  const up = new THREE.Vector3(0, 1, 0);
  const outline = topBun.parameters.points.filter(
    (p) => p.y > 0.28 && p.x > 0.08,
  );
  return Array.from({ length: 70 }, () => {
    const i = Math.floor(random() * outline.length);
    const p = outline[i];
    const angle = random() * Math.PI * 2;
    const position = new THREE.Vector3(
      Math.cos(angle) * p.x,
      p.y + 0.012,
      Math.sin(angle) * p.x,
    );
    // Approximate surface normal of the dome.
    const normal = new THREE.Vector3(
      position.x / 1.69,
      (position.y + 0.1) / 0.7,
      position.z / 1.69,
    ).normalize();
    const rotation = new THREE.Quaternion()
      .setFromUnitVectors(up, normal)
      .multiply(
        new THREE.Quaternion().setFromAxisAngle(up, random() * Math.PI),
      );
    return { position, rotation };
  });
})();
