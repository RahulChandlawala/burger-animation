"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { seeded } from "./geometry";

const colors = ["#e8352c", "#ffc93c", "#8fce3c", "#e9a449"];

const crumbs = (() => {
  const random = seeded(21);
  return Array.from({ length: 22 }, (_, i) => ({
    // x and y are fractions of the visible area, kept clear of the middle.
    x: (i % 2 ? 1 : -1) * (0.17 + random() * 0.33),
    y: random() * 0.8 - 0.45,
    z: random() * 2 - 1.5,
    size: 0.04 + random() * 0.09,
    squash: 0.35 + random() * 0.65,
    speed: 0.4 + random() * 0.8,
    phase: random() * Math.PI * 2,
    color: colors[i % colors.length],
  }));
})();

/** Bits of topping drifting around the burger. */
export default function Crumbs() {
  const ref = useRef<THREE.Group>(null);
  const { width, height } = useThree((state) => state.viewport);

  useFrame(({ clock, pointer }) => {
    ref.current?.children.forEach((mesh, i) => {
      const c = crumbs[i];
      const t = clock.elapsedTime * c.speed + c.phase;
      mesh.position.set(
        c.x * width - pointer.x * (c.z + 2) * 0.12,
        c.y * height + Math.sin(t) * 0.14 - pointer.y * (c.z + 2) * 0.08,
        c.z,
      );
      mesh.rotation.set(t * 0.5, t * 0.3, c.phase);
    });
  });

  return (
    <group ref={ref}>
      {crumbs.map((c, i) => (
        <mesh key={i} scale={[c.size, c.size * c.squash, c.size]}>
          <sphereGeometry args={[1, 20, 14]} />
          <meshStandardMaterial color={c.color} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}
