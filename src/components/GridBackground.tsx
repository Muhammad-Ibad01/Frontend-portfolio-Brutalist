"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function WireGridPlane() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.rotation.z += delta * 0.04;
    mesh.position.y = Math.sin(performance.now() / 2200) * 0.12;
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2.15, 0, 0]}
      position={[0, -0.6, 0]}
    >
      <planeGeometry args={[28, 28, 56, 56]} />
      <meshBasicMaterial
        color="#ff3d3d"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  );
}

export default function GridBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden
    >
      <Canvas
        camera={{ position: [0, 2.8, 7.5], fov: 48 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        style={{ background: "transparent" }}
      >
        <WireGridPlane />
      </Canvas>
    </div>
  );
}
