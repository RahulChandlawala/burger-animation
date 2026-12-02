"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import {
  BottomBun,
  Cheese,
  Crown,
  Lettuce,
  Patty,
  Pickle,
  Sauce,
  TomatoSlice,
} from "../burger/ingredients";
import { layersAt } from "./steps";

/** Height of each layer once stacked, in the same order as the steps. */
const layers: { y: number; content: ReactNode }[] = [
  { y: -0.8, content: <BottomBun /> },
  { y: -0.4, content: <Patty /> },
  { y: -0.17, content: <Cheese /> },
  { y: -0.11, content: <Sauce /> },
  { y: 0, content: <Lettuce /> },
  {
    y: 0.14,
    content: (
      <>
        <TomatoSlice position={[-0.5, 0, 0.25]} />
        <TomatoSlice position={[0.55, 0.01, -0.2]} />
        <Pickle position={[0.45, 0.1, 0.55]} />
        <Pickle position={[-0.6, 0.1, -0.35]} />
        <Pickle position={[0.2, 0.09, -0.7]} />
      </>
    ),
  },
  { y: 0.46, content: <Crown /> },
];

const DROP_HEIGHT = 4.5;

function Stack({ progress }: { progress: RefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const stack = useRef<THREE.Group>(null);
  const shown = useRef(0);
  const { width, height } = useThree((state) => state.viewport);
  const wide = width > height;
  const scale = wide ? Math.min(0.95, width / 9) : width / 4.6;

  useFrame(({ clock }, delta) => {
    // Glide towards the scroll position, so wheel steps don't look jumpy.
    shown.current = THREE.MathUtils.damp(
      shown.current,
      progress.current,
      7,
      delta,
    );
    const landed = layersAt(shown.current);

    stack.current?.children.forEach((layer, i) => {
      const fall = THREE.MathUtils.clamp(landed - i, 0, 1);
      layer.visible = fall > 0;
      const remaining = Math.pow(1 - fall, 2);
      layer.position.y = layers[i].y + remaining * DROP_HEIGHT;
      layer.rotation.set(remaining * 0.6, remaining * 2, remaining * -0.4);
    });

    if (root.current) {
      root.current.rotation.y =
        shown.current * Math.PI * 1.5 + Math.sin(clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group
      // Beside the text on wide screens, between the text on tall ones.
      position={[wide ? width * 0.2 : 0, wide ? -0.35 : -0.15, 0]}
      rotation={[0.3, 0, 0]}
      scale={scale}
    >
      <group position={[0, -1.12, 0]}>
        <mesh>
          <cylinderGeometry args={[2.15, 1.9, 0.16, 72]} />
          <meshStandardMaterial color="#f6f0e4" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.085, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.85, 0.035, 12, 96]} />
          <meshStandardMaterial color="#f0592b" roughness={0.4} />
        </mesh>
      </group>
      <group ref={root}>
        <group ref={stack}>
          {layers.map((layer, i) => (
            <group key={i} position={[0, layer.y, 0]}>
              {layer.content}
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

export default function AnatomyScene({
  progress,
  active,
}: {
  progress: RefObject<number>;
  /** Rendering pauses while the section is off screen. */
  active: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 35 }}
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.9} />
      <hemisphereLight args={["#fff6e0", "#0f5456", 0.8]} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <directionalLight position={[-4, 1, -3]} intensity={1.2} />
      <Stack progress={progress} />
    </Canvas>
  );
}
