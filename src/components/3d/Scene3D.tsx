"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ── Mouse tracker (normalized -1..1) ── */
function useMouseNormalized() {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return mouse;
}

/* ── Starfield ── */
function Stars({ count = 2000 }: { count?: number }) {
  const ref     = useRef<THREE.Points>(null);
  const mouse   = useMouseNormalized();
  const [pos]   = useState(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3]     = (Math.random() - 0.5) * 100;
      a[i * 3 + 1] = (Math.random() - 0.5) * 100;
      a[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    return a;
  });

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    /* slow cosmic drift */
    ref.current.rotation.y = t * 0.008 + mouse.current.x * 0.04;
    ref.current.rotation.x = t * 0.004 + mouse.current.y * 0.025;
  });

  return (
    <Points ref={ref} positions={pos} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#7dd3fc"   /* soft sky-blue */
        size={0.07}
        sizeAttenuation
        depthWrite={false}
        opacity={0.65}
      />
    </Points>
  );
}

/* ── Accent star cluster (cyan / violet mix) ── */
function AccentStars() {
  const ref   = useRef<THREE.Points>(null);
  const mouse = useMouseNormalized();
  const count = 500;
  const [pos] = useState(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3]     = (Math.random() - 0.5) * 60;
      a[i * 3 + 1] = (Math.random() - 0.5) * 60;
      a[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return a;
  });

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = -t * 0.012 - mouse.current.x * 0.05;
    ref.current.rotation.x = t * 0.006  + mouse.current.y * 0.03;
  });

  return (
    <Points ref={ref} positions={pos} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#a78bfa"   /* violet */
        size={0.09}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  );
}

/* ── Floating wireframe geometry ── */
function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse    = useMouseNormalized();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.35) * 0.4;
    /* subtle mouse parallax */
    groupRef.current.rotation.y = t * 0.06 + mouse.current.x * 0.12;
    groupRef.current.rotation.x = t * 0.03 + mouse.current.y * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Torus knot — left */}
      <mesh position={[-7, 2.5, -14]} scale={1.4}>
        <torusKnotGeometry args={[1, 0.28, 140, 18]} />
        <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.12} />
      </mesh>

      {/* Icosahedron — right */}
      <mesh position={[7, -2, -11]} scale={1.7}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Octahedron — bottom-left */}
      <mesh position={[-4, -5, -15]} scale={1.2}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.09} />
      </mesh>

      {/* Extra — dodecahedron top-right */}
      <mesh position={[5, 5, -18]} scale={1.5}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#f0abfc" wireframe transparent opacity={0.07} />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 65 }}
        gl={{ antialias: false, alpha: true }}
      >
        <Stars count={2200} />
        <AccentStars />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
