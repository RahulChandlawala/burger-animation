"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import {
  BottomBun,
  Cheese,
  Crown,
  Lettuce,
  Patty,
  Pickle,
  TomatoSlice,
} from "./ingredients";

export type Motion = {
  /** Current rotation and rotational speed around the vertical axis. */
  angle: number;
  spin: number;
  dragging: boolean;
  /** 1 is fully exploded, 0 is stacked. Driven by a spring. */
  spread: number;
  spreadSpeed: number;
  /** Keeps the burger stacked and still while the loading screen is up. */
  held: boolean;
};

/** Advances the spin and the spring by one frame. */
function step(m: Motion, delta: number) {
  if (m.held) return;
  if (!m.dragging) {
    // Ease back to a slow idle spin after a flick.
    m.spin = THREE.MathUtils.damp(m.spin, 0.3, 1.8, delta);
    m.angle += m.spin * delta;
  }
  m.spreadSpeed += ((1 - m.spread) * 60 - m.spreadSpeed * 6) * delta;
  m.spread = Math.max(m.spread + m.spreadSpeed * delta, 0);
}

type LayerProps = {
  stacked: number;
  exploded: number;
  tilt: [number, number, number];
  motion: RefObject<Motion>;
  children: ReactNode;
};

function Layer({ stacked, exploded, tilt, motion, children }: LayerProps) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    const group = ref.current;
    if (!group) return;
    const spread = motion.current.spread;
    const bob = Math.sin(clock.elapsedTime * 1.4 + exploded * 3) * 0.035;
    group.position.y =
      THREE.MathUtils.lerp(stacked, exploded, spread) + bob * spread;
    group.rotation.set(tilt[0] * spread, tilt[1], tilt[2] * spread);
    const scale = THREE.MathUtils.damp(
      group.scale.x,
      hovered ? 1.14 : 1,
      10,
      delta,
    );
    group.scale.setScalar(scale);
  });

  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {children}
    </group>
  );
}

export default function Burger({ motion }: { motion: RefObject<Motion> }) {
  const ref = useRef<THREE.Group>(null);
  const width = useThree((state) => state.viewport.width);
  const scale = Math.min(0.78, width / 4.1);

  useFrame(({ pointer }, rawDelta) => {
    // Cap the step so the spring stays stable after a dropped frame.
    const delta = Math.min(rawDelta, 1 / 30);
    step(motion.current, delta);

    const group = ref.current;
    if (!group) return;
    group.rotation.y = motion.current.angle;
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      0.16 - pointer.y * 0.12,
      4,
      delta,
    );
    group.rotation.z = THREE.MathUtils.damp(
      group.rotation.z,
      -0.08 - pointer.x * 0.08,
      4,
      delta,
    );
  });

  return (
    <group ref={ref} position={[0, -0.45, 0]} scale={scale}>
      <Layer motion={motion} stacked={-0.8} exploded={-1.75} tilt={[0, 0, 0]}>
        <BottomBun />
      </Layer>

      <Layer
        motion={motion}
        stacked={-0.42}
        exploded={-1.03}
        tilt={[0.06, 0, -0.05]}
      >
        <Patty />
      </Layer>

      <Layer
        motion={motion}
        stacked={-0.18}
        exploded={-0.5}
        tilt={[-0.05, 0.6, 0.07]}
      >
        <Cheese />
      </Layer>

      <Layer
        motion={motion}
        stacked={-0.06}
        exploded={0.05}
        tilt={[0.09, 0, 0.04]}
      >
        <Lettuce />
      </Layer>

      <Layer
        motion={motion}
        stacked={0.08}
        exploded={0.56}
        tilt={[-0.08, 0, -0.06]}
      >
        <TomatoSlice position={[-0.5, 0, 0.25]} />
        <TomatoSlice position={[0.55, 0.02, -0.2]} />
      </Layer>

      <Layer
        motion={motion}
        stacked={0.2}
        exploded={0.98}
        tilt={[0.12, 0, 0.08]}
      >
        <Pickle position={[0.45, 0, 0.55]} />
        <Pickle position={[-0.6, 0.04, -0.35]} />
        <Pickle position={[0.2, -0.02, -0.7]} />
      </Layer>

      <Layer
        motion={motion}
        stacked={0.42}
        exploded={1.55}
        tilt={[0.16, 0, -0.12]}
      >
        <Crown />
      </Layer>
    </group>
  );
}
