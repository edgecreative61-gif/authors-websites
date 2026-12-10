"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

/** Anything wrapped in here bobs gently, bounces on hover and spins when clicked. */
function Bouncy({ position, children, speed = 0.9 }: { position: [number, number, number]; children: React.ReactNode; speed?: number }) {
  const g = useRef<THREE.Group>(null);
  const phase = useMemo(() => Math.random() * 6, []);
  useFrame((s) => {
    if (g.current) g.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * speed + phase) * 0.16;
  });
  useEffect(() => () => void (g.current && (gsap.killTweensOf(g.current.scale), gsap.killTweensOf(g.current.rotation))), []);
  const pop = () => {
    const o = g.current;
    if (!o) return;
    gsap.killTweensOf(o.scale);
    gsap.fromTo(o.scale, { x: 1, y: 1, z: 1 }, { x: 1.3, y: 1.3, z: 1.3, duration: 0.9, ease: "elastic.out(1,0.35)" });
    gsap.to(o.scale, { x: 1, y: 1, z: 1, delay: 1, duration: 0.4 });
  };
  const spin = () => {
    const o = g.current;
    if (!o) return;
    pop();
    gsap.to(o.rotation, { y: o.rotation.y + Math.PI * 2, duration: 1.2, ease: "elastic.out(1,0.5)" });
  };
  return (
    <group
      ref={g}
      position={position}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
        pop();
      }}
      onPointerOut={() => (document.body.style.cursor = "")}
      onClick={spin}
    >
      {children}
    </group>
  );
}

function Cloud() {
  const parts: [number, number, number][] = [
    [0, 0, 0.6],
    [0.6, -0.1, 0.45],
    [-0.6, -0.1, 0.45],
    [0.2, 0.32, 0.42],
  ];
  return (
    <>
      {parts.map(([x, y, r], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <sphereGeometry args={[r, 24, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>
      ))}
    </>
  );
}

function Star() {
  const geo = useMemo(() => {
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + Math.PI / 2;
      const rad = i % 2 ? 0.22 : 0.5;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i) sh.lineTo(x, y);
      else sh.moveTo(x, y);
    }
    sh.closePath();
    return new THREE.ExtrudeGeometry(sh, { depth: 0.15, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color="#ffd166" roughness={0.5} emissive="#ffb703" emissiveIntensity={0.25} />
    </mesh>
  );
}

function Tree() {
  return (
    <>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.5, 12]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>
      {[0, 0.4, 0.78].map((y, i) => (
        <mesh key={y} position={[0, y, 0]}>
          <coneGeometry args={[0.55 - i * 0.14, 0.6, 16]} />
          <meshStandardMaterial color={i % 2 ? "#8fc178" : "#7fb069"} roughness={0.85} />
        </mesh>
      ))}
    </>
  );
}

function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const a = size.width / size.height;
    camera.position.set(0, 0, a < 0.8 ? 14 : a < 1.3 ? 10.5 : 8);
  }, [camera, size]);
  return null;
}

export default function MeadowScene() {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 8], fov: 40 }} frameloop={reduce ? "demand" : "always"} aria-label="Floating clouds, stars and trees. Hover or click them to make them bounce." gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 5, 5]} intensity={2} />
      <FitCamera />
      <Bouncy position={[-3.6, 1.6, 0]}><Cloud /></Bouncy>
      <Bouncy position={[3.4, 2, -0.5]} speed={0.7}><group scale={1.2}><Cloud /></group></Bouncy>
      <Bouncy position={[0.2, 2.5, -1]} speed={1.1}><group scale={0.8}><Cloud /></group></Bouncy>
      <Bouncy position={[-1.8, 0.4, 0.5]} speed={1.2}><Star /></Bouncy>
      <Bouncy position={[2.1, 0.9, 0.3]} speed={1}><group scale={1.3}><Star /></group></Bouncy>
      <Bouncy position={[4.3, -0.6, 0]}><group scale={0.7}><Star /></group></Bouncy>
      <Bouncy position={[-4.4, -1, 0]} speed={0.8}><group scale={1.1}><Tree /></group></Bouncy>
      <Bouncy position={[-2.6, -1.6, 0.4]} speed={0.9}><group scale={0.8}><Tree /></group></Bouncy>
      <Bouncy position={[3.2, -1.7, 0.2]} speed={0.85}><group scale={1}><Tree /></group></Bouncy>
    </Canvas>
  );
}
