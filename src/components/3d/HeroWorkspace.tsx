"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WorkspaceContent() {
  const groupRef = useRef<THREE.Group>(null);
  const laptopRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Set up procedural rising code particles
  const particleCount = 120;
  const [positions] = useState(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2.2;     // X width of keyboard
      pos[i * 3 + 1] = Math.random() * 2;           // Y height
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1.5; // Z depth
    }
    return pos;
  });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Orbit group rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12;
      groupRef.current.rotation.x = 0.25 + Math.sin(t * 0.2) * 0.05; // slight bobbing angle
    }

    // Bobbing laptop mesh
    if (laptopRef.current) {
      laptopRef.current.position.y = Math.sin(t * 1.2) * 0.06;
    }

    // Animate rising particles
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i);
        y += 0.006;
        if (y > 2.0) {
          y = 0; // reset to laptop keyboard height
        }
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.4, 0]}>
      {/* 3D Laptop Object */}
      <group ref={laptopRef}>
        {/* Base Platform */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.2, 0.08, 2.2]} />
          <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.8} />
        </mesh>

        {/* Trackpad area */}
        <mesh position={[0, 0.045, 0.65]}>
          <boxGeometry args={[0.8, 0.005, 0.55]} />
          <meshStandardMaterial color="#020617" roughness={0.4} />
        </mesh>

        {/* Screen Hinge & Display Panel */}
        <group position={[0, 0.04, -1.05]} rotation={[0.35, 0, 0]}>
          {/* Lid shell */}
          <mesh position={[0, 1.0, -0.03]}>
            <boxGeometry args={[3.2, 2.0, 0.06]} />
            <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.8} />
          </mesh>

          {/* Screen surface with cyan glow */}
          <mesh position={[0, 1.0, 0.002]}>
            <planeGeometry args={[3.0, 1.85]} />
            <meshStandardMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={0.65}
              roughness={0.1}
            />
          </mesh>

          {/* Transparent Dark overlay simulating IDE */}
          <mesh position={[0, 1.0, 0.01]}>
            <planeGeometry args={[2.95, 1.8]} />
            <meshBasicMaterial color="#030712" transparent opacity={0.88} />
          </mesh>
        </group>
      </group>

      {/* Holographic Wireframe Sphere */}
      <mesh scale={2.5}>
        <sphereGeometry args={[1, 24, 12]} />
        <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.06} />
      </mesh>

      {/* Orbiting Flat Neon Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
        <torusGeometry args={[2.3, 0.015, 8, 48]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.25} />
      </mesh>

      <mesh rotation={[Math.PI / 2 + 0.25, 0.3, 0]} position={[0, 0.25, 0]}>
        <torusGeometry args={[2.6, 0.01, 8, 48]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.2} />
      </mesh>

      {/* Rising Matrix-like Data Stream Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00E5FF"
          size={0.04}
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroWorkspace() {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.0} color="#00E5FF" />
        <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#7C3AED" />
        <WorkspaceContent />
      </Canvas>
    </div>
  );
}
