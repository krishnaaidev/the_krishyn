"use client";

import { useRef, useMemo, useState, useEffect, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import {
  getIsLightTheme,
  isWebGLSupported,
  subscribeTheme,
} from "@/lib/utils/webgl";

interface SculpturalCoreProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isLight: boolean;
  isMobile: boolean;
}

function SculpturalCore({
  pointerRef,
  reducedMotion,
  isLight,
  isMobile,
}: SculpturalCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const targetX = pointerRef.current.y * 0.35;
    const targetY = pointerRef.current.x * 0.45;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 2.4
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.14,
      delta * 2.4
    );

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.25;
      ring1Ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.2;
      ring2Ref.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.35) * 0.25;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.25}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group ref={groupRef}>
        {/* Primary organic metallic core */}
        <mesh scale={1.55}>
          <icosahedronGeometry args={[1, isMobile ? 4 : 6]} />
          <MeshDistortMaterial
            color="#1c1c21"
            metalness={0.85}
            roughness={0.22}
            distort={reducedMotion ? 0 : 0.32}
            speed={reducedMotion ? 0 : 1.8}
          />
        </mesh>

        {/* Subtle wireframe cage */}
        <mesh scale={1.72}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color={isLight ? "#4D7C0F" : "#C5F467"}
            wireframe
            transparent
            opacity={isLight ? 0.45 : 0.22}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.25, 0.018, 12, isMobile ? 64 : 96]} />
          <meshStandardMaterial
            color={isLight ? "#4D7C0F" : "#C5F467"}
            emissive={isLight ? "#4D7C0F" : "#C5F467"}
            emissiveIntensity={0.35}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[2.55, 0.012, 12, isMobile ? 64 : 96]} />
          <meshStandardMaterial
            color={isLight ? "#0B0B0D" : "#F5F3EF"}
            transparent
            opacity={isLight ? 0.5 : 0.35}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </group>
    </Float>
  );
}

function StaticFallbackOrb() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-[#C5F467]/30 bg-gradient-to-br from-[#232328] via-[#171719] to-[#0B0B0D] shadow-2xl">
        <div className="absolute inset-6 rounded-full border border-white/10" />
        <div className="absolute inset-12 rounded-full border border-[#C5F467]/40" />
        <div className="absolute -inset-4 rounded-full border border-white/5 rotate-12" />
      </div>
    </div>
  );
}

export function HeroOrb() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const isLight = useSyncExternalStore(
    subscribeTheme,
    getIsLightTheme,
    () => false
  );
  const [contextLost, setContextLost] = useState(false);
  const [isMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 768;
  });
  const [webglAvailable] = useState(() => isWebGLSupported());
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current = { x: nx, y: ny };
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const dpr = useMemo<[number, number]>(
    () => (isMobile ? [1, 1.25] : [1, 1.5]),
    [isMobile]
  );

  if (!webglAvailable || contextLost) {
    return <StaticFallbackOrb />;
  }

  return (
    <div className="h-full w-full touch-pan-y" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: isMobile ? "default" : "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 6, 4]} intensity={2.1} color="#F5F3EF" />
        <directionalLight position={[-4, 3, -4]} intensity={1.1} color="#8C8C94" />
        <pointLight position={[-5, -4, 3]} intensity={1.4} color="#C5F467" />
        <pointLight position={[4, -3, 2]} intensity={0.9} color="#F5F3EF" />
        <SculpturalCore
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          isLight={isLight}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
