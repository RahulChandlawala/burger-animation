"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, type PointerEvent } from "react";
import { markSceneReady, useRevealed } from "../loader/store";
import Burger, { type Motion } from "./Burger";
import styles from "./BurgerScene.module.css";
import Crumbs from "./Crumbs";

export default function BurgerScene() {
  // Starts stacked with a fast spin, so the burger bursts open on load.
  const motion = useRef<Motion>({
    angle: 0,
    spin: 5,
    dragging: false,
    spread: 0,
    spreadSpeed: 0,
    held: true,
  });
  const drag = useRef({ x: 0, time: 0, travelled: 0 });
  const revealed = useRevealed();

  useEffect(() => {
    motion.current.held = !revealed;
  }, [revealed]);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, time: e.timeStamp, travelled: 0 };
    motion.current.dragging = true;
    motion.current.spin = 0;
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!motion.current.dragging) return;
    const dx = e.clientX - drag.current.x;
    const seconds = Math.max(e.timeStamp - drag.current.time, 8) / 1000;
    motion.current.angle += dx * 0.01;
    motion.current.spin = Math.max(-12, Math.min(12, (dx * 0.01) / seconds));
    drag.current.x = e.clientX;
    drag.current.time = e.timeStamp;
    drag.current.travelled += Math.abs(dx);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    motion.current.dragging = false;
    // A press that barely moved counts as a click.
    if (drag.current.travelled < 6) motion.current.spreadSpeed = -9;
    // Holding still before letting go cancels the flick.
    else if (e.timeStamp - drag.current.time > 80) motion.current.spin = 0;
  }

  return (
    <div
      className={styles.stage}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        motion.current.dragging = false;
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 9], fov: 35 }}
        dpr={[1, 2]}
        onCreated={markSceneReady}
      >
        <ambientLight intensity={0.9} />
        <hemisphereLight args={["#fff6e0", "#7a1028", 0.8]} />
        <directionalLight position={[3, 5, 4]} intensity={2.2} />
        <directionalLight position={[-4, 1, -3]} intensity={1.2} />
        <Burger motion={motion} />
        <Crumbs />
        <ContactShadows
          position={[0, -2.45, 0]}
          opacity={0.35}
          scale={8}
          blur={2.6}
          far={4}
          color="#3a0410"
        />
      </Canvas>
    </div>
  );
}
