"use client";

import * as THREE from "three";
import { bottomBun, cheese, lettuce, patty, seeds, topBun } from "./geometry";

export function BottomBun() {
  return (
    <mesh geometry={bottomBun}>
      <meshStandardMaterial color="#e9a449" roughness={0.65} />
    </mesh>
  );
}

export function Patty() {
  return (
    <mesh geometry={patty}>
      <meshStandardMaterial color="#5a2713" roughness={0.75} />
    </mesh>
  );
}

export function Cheese() {
  return (
    <mesh geometry={cheese}>
      <meshStandardMaterial color="#ffb31a" roughness={0.4} />
    </mesh>
  );
}

export function Lettuce() {
  return (
    <mesh geometry={lettuce}>
      <meshStandardMaterial color="#8fce3c" roughness={0.55} />
    </mesh>
  );
}

const blobs = [
  { color: "#d8261a", x: -0.35, z: 0.15, r: 0.72 },
  { color: "#d8261a", x: 0.75, z: -0.4, r: 0.38 },
  { color: "#ffc61a", x: 0.4, z: 0.55, r: 0.46 },
  { color: "#ffc61a", x: -0.7, z: -0.6, r: 0.3 },
];

/** Splashes of ketchup and mustard. */
export function Sauce() {
  return blobs.map((b) => (
    <mesh key={b.x} position={[b.x, 0, b.z]} scale={[b.r, 0.075, b.r * 0.85]}>
      <sphereGeometry args={[1, 32, 16]} />
      <meshStandardMaterial color={b.color} roughness={0.25} />
    </mesh>
  ));
}

export function TomatoSlice({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.62, 0.62, 0.13, 40]} />
        <meshStandardMaterial color="#e8352c" roughness={0.35} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.3, 0.062, Math.sin(a) * 0.3]}
            rotation={[0, -a, 0]}
            scale={[1.3, 0.12, 0.75]}
          >
            <sphereGeometry args={[0.14, 16, 12]} />
            <meshStandardMaterial color="#ff8b6b" roughness={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}

export function Pickle({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.34, 0.34, 0.09, 28]} />
        <meshStandardMaterial color="#3f6b1f" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 0.09, 28]} />
        <meshStandardMaterial color="#a8c64a" roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Places every sesame seed once the mesh exists. */
function placeSeeds(mesh: THREE.InstancedMesh | null) {
  if (!mesh) return;
  const matrix = new THREE.Matrix4();
  const size = new THREE.Vector3(1, 0.45, 0.55);
  seeds.forEach((seed, i) => {
    matrix.compose(seed.position, seed.rotation, size);
    mesh.setMatrixAt(i, matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

export function Crown() {
  return (
    <>
      <mesh geometry={topBun}>
        <meshStandardMaterial color="#e8993a" roughness={0.5} />
      </mesh>
      <instancedMesh
        ref={placeSeeds}
        args={[undefined, undefined, seeds.length]}
      >
        <sphereGeometry args={[0.062, 10, 8]} />
        <meshStandardMaterial color="#fff0c9" roughness={0.5} />
      </instancedMesh>
    </>
  );
}
