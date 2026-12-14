"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AmbientLattice({
  pointerRef,
  scrollRef,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution
      const angle = i * 2.39996;
      const radius = 3.2 + ((i * 17) % 100) / 16;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (((i * 31) % 100) / 100 - 0.5) * 14;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 3;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const targetX = pointerRef.current.y * 0.18 + scrollRef.current * 0.35;
    const targetY =
      pointerRef.current.x * 0.22 + state.clock.elapsedTime * 0.04;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 1.8
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 1.8
    );

    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.025;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Subtle large wireframe icosahedron */}
      <mesh position={[0, 0, -4]} scale={6.5}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#C5F467"
          wireframe
          transparent
          opacity={0.07}
        />
      </mesh>

      {/* Secondary architectural torus */}
      <mesh position={[0, 0, -5]} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[5.5, 0.015, 12, 96]} />
        <meshBasicMaterial color="#8C8C94" transparent opacity={0.14} />
      </mesh>

      {/* Floating spatial particle field */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#C5F467"
          size={0.06}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function GlobalAmbient3D() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const [webglAvailable] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      return false;
    }
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = window.scrollY / maxScroll;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!webglAvailable) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <AmbientLattice
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
