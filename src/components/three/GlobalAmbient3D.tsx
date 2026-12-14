"use client";

import { useRef, useMemo, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  getIsLightTheme,
  isWebGLSupported,
  subscribeTheme,
} from "@/lib/utils/webgl";

const ORBITAL_WORLDS = [
  { pos: [-4.5, 2.2, -5] as [number, number, number], scale: 0.75, speed: 0.35 },
  { pos: [4.8, -1.8, -7] as [number, number, number], scale: 1.05, speed: -0.25 },
  { pos: [-3.2, -3.4, -9] as [number, number, number], scale: 0.6, speed: 0.4 },
  { pos: [3.6, 3.1, -11] as [number, number, number], scale: 0.85, speed: -0.3 },
  { pos: [0.4, -0.5, -13] as [number, number, number], scale: 1.35, speed: 0.18 },
];

function MultiverseScene({
  pointerRef,
  scrollRef,
  reducedMotion,
  isLight,
  isMobile,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isLight: boolean;
  isMobile: boolean;
}) {
  const universeRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const portalARef = useRef<THREE.Mesh>(null);
  const portalBRef = useRef<THREE.Mesh>(null);
  const portalCRef = useRef<THREE.Mesh>(null);
  const worldRefs = useRef<(THREE.Mesh | null)[]>([]);

  const colors = isLight
    ? {
        primary: "#4D7C0F",
        secondary: "#171719",
        tertiary: "#52525B",
        stars: "#171719",
        ringOpacityA: 0.42,
        ringOpacityB: 0.3,
        ringOpacityC: 0.25,
        worldOpacity: 0.34,
        starOpacity: 0.6,
      }
    : {
        primary: "#C5F467",
        secondary: "#F5F3EF",
        tertiary: "#8C8C94",
        stars: "#F5F3EF",
        ringOpacityA: 0.28,
        ringOpacityB: 0.18,
        ringOpacityC: 0.16,
        worldOpacity: 0.24,
        starOpacity: 0.55,
      };

  const starPositions = useMemo(() => {
    const count = isMobile ? 220 : 650;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = i * 2.39996;
      const r = 1.8 + ((i * 29) % 100) / 8;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.sin(theta) * r * 0.75;
      positions[i * 3 + 2] = -((i * 19) % 100) * 0.22 + 2;
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion || !universeRef.current) return;

    const t = state.clock.elapsedTime;
    const targetX = pointerRef.current.y * 0.22;
    const targetY = pointerRef.current.x * 0.28 + t * 0.03;
    const targetZ = scrollRef.current * 4.2;

    universeRef.current.rotation.x = THREE.MathUtils.lerp(
      universeRef.current.rotation.x,
      targetX,
      delta * 1.8
    );
    universeRef.current.rotation.y = THREE.MathUtils.lerp(
      universeRef.current.rotation.y,
      targetY,
      delta * 1.8
    );
    universeRef.current.position.z = THREE.MathUtils.lerp(
      universeRef.current.position.z,
      targetZ,
      delta * 2.2
    );

    if (portalARef.current) {
      portalARef.current.rotation.z += delta * 0.12;
      portalARef.current.rotation.x = Math.sin(t * 0.25) * 0.35 + 0.6;
    }
    if (portalBRef.current) {
      portalBRef.current.rotation.z -= delta * 0.09;
      portalBRef.current.rotation.y = Math.cos(t * 0.2) * 0.4 + 0.5;
    }
    if (portalCRef.current) {
      portalCRef.current.rotation.x += delta * 0.07;
      portalCRef.current.rotation.z -= delta * 0.06;
    }

    worldRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = ORBITAL_WORLDS[idx];
      mesh.rotation.x += delta * cfg.speed * 0.6;
      mesh.rotation.y += delta * cfg.speed;
      mesh.position.y = cfg.pos[1] + Math.sin(t * 0.6 + idx) * 0.35;
    });

    if (starsRef.current) {
      starsRef.current.rotation.z += delta * 0.015;
    }
  });

  return (
    <group ref={universeRef}>
      {/* Dimensional Portal Rings */}
      <mesh ref={portalARef} position={[0, 0, -6]} rotation={[0.6, 0.3, 0]}>
        <torusGeometry args={[4.4, 0.028, 12, isMobile ? 56 : 120]} />
        <meshBasicMaterial
          color={colors.primary}
          transparent
          opacity={colors.ringOpacityA}
        />
      </mesh>

      <mesh ref={portalBRef} position={[0, 0, -9]} rotation={[-0.5, 0.7, 0.4]}>
        <torusGeometry args={[6.2, 0.022, 12, isMobile ? 56 : 120]} />
        <meshBasicMaterial
          color={colors.secondary}
          transparent
          opacity={colors.ringOpacityB}
        />
      </mesh>

      <mesh ref={portalCRef} position={[0, 0, -12]} rotation={[0.9, -0.4, 0.2]}>
        <torusGeometry args={[8.4, 0.022, 12, isMobile ? 56 : 120]} />
        <meshBasicMaterial
          color={colors.tertiary}
          transparent
          opacity={colors.ringOpacityC}
        />
      </mesh>

      {/* Parallel Polyhedral Worlds */}
      {ORBITAL_WORLDS.map((w, i) => {
        const worldColor =
          i % 3 === 0
            ? colors.primary
            : i % 3 === 1
            ? colors.secondary
            : colors.tertiary;
        return (
          <mesh
            key={i}
            ref={(el) => {
              worldRefs.current[i] = el;
            }}
            position={w.pos}
            scale={w.scale}
          >
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial
              color={worldColor}
              wireframe
              transparent
              opacity={colors.worldOpacity}
            />
          </mesh>
        );
      })}

      {/* Deep Multiverse Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={colors.stars}
          size={0.06}
          transparent
          opacity={colors.starOpacity}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function GlobalAmbient3D() {
  const pathname = usePathname();
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [contextLost, setContextLost] = useState(false);
  const [isMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 768;
  });
  const isLight = useSyncExternalStore(
    subscribeTheme,
    getIsLightTheme,
    () => false
  );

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

  if (!webglAvailable || contextLost) return null;
  // On mobile homepage, HeroOrb already owns the single WebGL context so we avoid dual-context GPU crashes.
  if (isMobile && pathname === "/") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Canvas
        dpr={isMobile ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 55 }}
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
        <MultiverseScene
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
          isLight={isLight}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
