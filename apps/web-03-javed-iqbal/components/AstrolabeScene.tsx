"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const GOLD = "#d4af37";

/** Soft round sprite so points render as dots, not squares. Disposed on unmount. */
function useDot() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const g = c.getContext("2d")!;
    const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Shifts the astrolabe right on wide screens so it sits beside the headline. */
function Offset({ children }: { children: React.ReactNode }) {
  const { size } = useThree();
  return <group position={[size.width / size.height > 1.3 ? 2.4 : 0, 0, 0]}>{children}</group>;
}

function Ring({ r, tube = 0.035, speed, axis }: { r: number; tube?: number; speed: number; axis: "x" | "y" | "z" }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation[axis] += dt * speed;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[r, tube, 16, 140]} />
      <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.28} emissive="#5a4310" emissiveIntensity={0.5} />
    </mesh>
  );
}

function Ticks({ count = 72, r = 2.45 }: { count?: number; r?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const long = i % 6 === 0;
      o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      o.rotation.set(0, 0, a);
      o.scale.set(long ? 2.2 : 1, 1, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, [count, r]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.12, 0.018, 0.03]} />
      <meshStandardMaterial color="#f0cf6a" metalness={0.8} roughness={0.3} />
    </instancedMesh>
  );
}

function Astrolabe() {
  const g = useRef<THREE.Group>(null);
  const hand = useRef<THREE.Mesh>(null);
  useFrame((s, dt) => {
    if (g.current) g.current.rotation.z += dt * 0.05;
    if (hand.current) hand.current.rotation.z -= dt * 0.35;
  });
  return (
    <group ref={g} rotation={[0.5, 0.3, 0]}>
      <Ring r={2.5} tube={0.05} speed={0} axis="z" />
      <Ticks />
      <Ring r={1.9} speed={0.2} axis="z" />
      <Ring r={1.5} speed={-0.35} axis="y" />
      <Ring r={1.1} speed={0.5} axis="x" />
      <mesh>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} emissive="#8a6a14" emissiveIntensity={0.7} flatShading />
      </mesh>
      <mesh ref={hand}>
        <boxGeometry args={[2.3, 0.04, 0.04]} />
        <meshStandardMaterial color="#f0cf6a" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Stars({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const dot = useDot();
  const pos = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 7 + Math.random() * 10;
      const t = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(ph) * Math.cos(t);
      p[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t);
      p[i * 3 + 2] = r * Math.cos(ph);
    }
    return p;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.012;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial map={dot} alphaTest={0.02} size={0.07} color="#f6e8bd" transparent opacity={0.85} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** A trail of golden points following a looping flight path, like a falcon crossing the night. */
function FalconTrail({ n = 90 }: { n?: number }) {
  const ref = useRef<THREE.Points>(null);
  const dot = useDot();
  const hist = useRef<THREE.Vector3[]>(Array.from({ length: n }, () => new THREE.Vector3(0, 0, 4)));
  const { positions, colors } = useMemo(() => {
    const c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const k = 1 - i / n;
      c[i * 3] = 0.83 * k;
      c[i * 3 + 1] = 0.69 * k;
      c[i * 3 + 2] = 0.22 * k;
    }
    return { positions: new Float32Array(n * 3), colors: c };
  }, [n]);
  useFrame((s) => {
    const t = s.clock.elapsedTime * 0.6;
    const head = hist.current.pop()!;
    head.set(Math.cos(t) * 3.6, Math.sin(t * 1.3) * 1.5 + 0.4, Math.sin(t) * 2.4 + 1);
    hist.current.unshift(head);
    const pts = ref.current;
    if (!pts) return;
    const a = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = a.array as Float32Array;
    hist.current.forEach((v, i) => {
      arr[i * 3] = v.x;
      arr[i * 3 + 1] = v.y;
      arr[i * 3 + 2] = v.z;
    });
    a.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial map={dot} size={0.22} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

export default function AstrolabeScene() {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 7.5], fov: 45 }} frameloop={reduce ? "demand" : "always"} aria-label="A rotating golden astrolabe under a field of stars" gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.8} color="#fff1c9" />
      <pointLight position={[4, 4, 5]} intensity={60} color="#ffe6a0" />
      <pointLight position={[-5, -2, 3]} intensity={25} color="#7fd6b0" />
      <Offset>
        <Astrolabe />
        <FalconTrail />
      </Offset>
      <Stars />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 3} maxPolarAngle={(2 * Math.PI) / 3} />
    </Canvas>
  );
}
