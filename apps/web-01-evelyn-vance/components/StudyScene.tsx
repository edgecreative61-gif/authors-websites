"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { books } from "@/lib/data";

/** Loads a texture on the client and disposes it on unmount. Falls back to colour if the image is missing. */
function useTex(url: string) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    let dead = false;
    let t: THREE.Texture | null = null;
    new THREE.TextureLoader().load(
      `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${url}`,
      (x) => {
        if (dead) return x.dispose();
        x.colorSpace = THREE.SRGBColorSpace;
        x.anisotropy = 4;
        t = x;
        setTex(x);
      },
      undefined,
      () => {},
    );
    return () => {
      dead = true;
      t?.dispose();
    };
  }, [url]);
  return tex;
}

function Book({ i, x, url, color }: { i: number; x: number; url: string; color: string }) {
  const g = useRef<THREE.Group>(null);
  const [hot, setHot] = useState(false);
  const tex = useTex(url);
  useFrame((s, dt) => {
    const m = g.current;
    if (!m) return;
    m.position.y = Math.sin(s.clock.elapsedTime * 0.8 + i) * 0.07 + (hot ? 0.14 : 0);
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, (hot ? -0.4 : 0) - x * 0.05, 6, dt);
    m.scale.setScalar(THREE.MathUtils.damp(m.scale.x, hot ? 1.08 : 1, 6, dt));
  });
  return (
    <group position={[x, 0, 0]}>
      <group
        ref={g}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHot(true);
        }}
        onPointerOut={() => setHot(false)}
      >
        <mesh>
          <boxGeometry args={[1.25, 1.85, 0.26]} />
          <meshStandardMaterial attach="material-0" color="#f1e8d4" />
          <meshStandardMaterial attach="material-1" color={color} roughness={0.7} />
          <meshStandardMaterial attach="material-2" color="#f1e8d4" />
          <meshStandardMaterial attach="material-3" color="#f1e8d4" />
          <meshStandardMaterial key={tex ? "tex" : "flat"} attach="material-4" map={tex ?? undefined} color={tex ? "#ffffff" : color} roughness={0.55} />
          <meshStandardMaterial attach="material-5" color={color} />
        </mesh>
      </group>
    </group>
  );
}

function Dust({ count = 160 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const p = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 4;
      sp[i] = 0.05 + Math.random() * 0.15;
    }
    return { p, sp };
  }, [count]);
  useFrame((s, dt) => {
    const pts = ref.current;
    if (!pts) return;
    const a = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = a.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += data.sp[i] * dt;
      arr[i * 3] += Math.sin(s.clock.elapsedTime * 0.6 + i) * 0.0015;
      if (arr[i * 3 + 1] > 2.5) arr[i * 3 + 1] = -2.5;
    }
    a.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.p, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#ffe2b0" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Pulls the camera back on narrow screens so all four books stay in frame. */
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const a = size.width / size.height;
    camera.position.set(0, 1.1, a < 0.8 ? 14 : a < 1.3 ? 10 : 7.4);
    camera.lookAt(0, -0.15, 0);
  }, [camera, size]);
  return null;
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, s.pointer.x * 0.3, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * 0.08, 3, dt);
  });
  return <group ref={g}>{children}</group>;
}

export default function StudyScene() {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const xs = [-2.85, -0.95, 0.95, 2.85];
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.1, 7.6], fov: 38 }} frameloop={reduce ? "demand" : "always"} aria-label="Four Evelyn Vance hardcovers on a wooden study stage" gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.1} color="#ffe9c9" />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffd9a0" />
      <pointLight position={[-4, 2, 3]} intensity={12} color="#ffb77a" />
      <FitCamera />
      <Rig>
        <mesh position={[0, -1.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[4.4, 64]} />
          <meshStandardMaterial color="#a97a4c" roughness={0.8} />
        </mesh>
        {books.map((b, i) => (
          <Book key={b.slug} i={i} x={xs[i]} url={b.image} color={b.color} />
        ))}
        <Dust />
      </Rig>
    </Canvas>
  );
}
