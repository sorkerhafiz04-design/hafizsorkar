"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GlobeContent({ onDragStart, onDragEnd }: { onDragStart: () => void; onDragEnd: () => void }) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const markerRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  const radius = 2.0;

  // Convert Bangladesh coordinates (23.6850° N, 90.3563° E) to 3D Cartesian coordinates
  const lat = 23.685;
  const lon = 90.3563;
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const markerX = -(radius * Math.sin(phi) * Math.sin(theta));
  const markerY = radius * Math.cos(phi);
  const markerZ = radius * Math.sin(phi) * Math.cos(theta);

  // Position for the beam (pointing outward from marker)
  const markerPosition = new THREE.Vector3(markerX, markerY, markerZ);
  const beamDirection = markerPosition.clone().normalize();
  
  // Calculate orientation of the beam cylinder
  const arrowHelper = new THREE.ArrowHelper(beamDirection, new THREE.Vector3(0, 0, 0));
  const beamRotation = arrowHelper.rotation.clone();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Constant slow orbital rotation of the globe
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y = t * 0.12;
    }

    // Pulse coordinate marker
    if (markerRef.current) {
      const scale = 1 + Math.sin(t * 5.0) * 0.25;
      markerRef.current.scale.set(scale, scale, scale);
    }

    // Fade beam glow in and out
    if (beamRef.current) {
      const material = beamRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.5 + Math.sin(t * 3.0) * 0.25;
    }
  });

  return (
    <group ref={globeGroupRef}>
      {/* 1. Core Sphere (Dark Glassy Surface) */}
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color="#060919"
          roughness={0.15}
          metalness={0.9}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* 2. Grid/Wireframe Overlay */}
      <mesh>
        <sphereGeometry args={[radius + 0.02, 32, 32]} />
        <meshBasicMaterial
          color="#7C3AED"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* 3. Dotted Landmass Representation */}
      <mesh>
        <sphereGeometry args={[radius + 0.01, 48, 48]} />
        <meshBasicMaterial
          color="#00E5FF"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* 4. Pulsing marker for Bangladesh */}
      <group position={[markerX, markerY, markerZ]}>
        {/* Pulsing Core */}
        <mesh ref={markerRef}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        {/* Outer glowing halo */}
        <mesh scale={2.0}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.3} />
        </mesh>
      </group>

      {/* 5. Glowing light beam shooting from Bangladesh coordinates */}
      <group
        position={[
          markerX + beamDirection.x * 0.7,
          markerY + beamDirection.y * 0.7,
          markerZ + beamDirection.z * 0.7,
        ]}
        rotation={[beamRotation.x, beamRotation.y, beamRotation.z]}
      >
        <mesh ref={beamRef}>
          <cylinderGeometry args={[0.02, 0.04, 1.4, 12]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
}

export default function InteractiveGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-[320px] md:h-[450px] relative rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing pointer-events-auto"
    >
      {/* Bangladesh Label overlay */}
      <div className="absolute top-4 left-4 z-10 bg-slate-950/80 border border-white/10 px-3.5 py-2 rounded-xl backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-ping" />
          <span className="text-xs font-mono text-[#00E5FF]">LIVE MARKER</span>
        </div>
        <p className="text-sm font-bold font-heading mt-1">Bangladesh</p>
        <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5">23.6850° N, 90.3563° E</p>
      </div>

      <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.0} color="#00E5FF" />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#7C3AED" />
        <GlobeContent
          onDragStart={() => {}}
          onDragEnd={() => {}}
        />
      </Canvas>
    </div>
  );
}
