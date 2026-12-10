"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const frag = /* glsl */ `
varying vec2 vUv; uniform float uTime; uniform vec2 uMouse; uniform float uAspect;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.0; a *= 0.5; } return v; }
void main(){
  vec2 uv = vUv;
  vec2 p = uv * vec2(2.2 * uAspect, 1.6);
  // two slow layers of fog drifting in opposite directions
  float a = fbm(p + vec2(uTime * 0.025, 0.0) + fbm(p * 0.8 + uTime * 0.02));
  float b = fbm(p * 1.4 - vec2(uTime * 0.018, uTime * 0.006) + 7.0);
  float fog = smoothstep(0.25, 0.9, a * 0.65 + b * 0.5);
  vec3 col = mix(vec3(0.03, 0.035, 0.045), vec3(0.3, 0.31, 0.36), fog * 0.6);
  // a soft, wide red glow that follows the cursor like a street lamp behind glass
  vec2 d = (uv - uMouse) * vec2(uAspect, 1.0);
  float glow = exp(-dot(d, d) * 5.5);
  col += vec3(0.55, 0.08, 0.08) * glow * (0.35 + fog * 0.5);
  col *= 1.0 - smoothstep(0.35, 1.25, distance(uv, vec2(0.5)));
  gl_FragColor = vec4(col, 1.0);
}`;

function Fog() {
  const { viewport, size } = useThree();
  const target = useRef(new THREE.Vector2(0.62, 0.5));
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uAspect: { value: 1 }, uMouse: { value: new THREE.Vector2(0.62, 0.5) } }), []);
  useEffect(() => {
    const move = (e: PointerEvent) => target.current.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight);
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
    uniforms.uAspect.value = size.width / size.height;
    uniforms.uMouse.value.lerp(target.current, 1 - Math.pow(0.001, dt));
  });
  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

/** A few dim dust motes catching the light. Small and slow so they never compete with the headline. */
function Dust({ count = 45 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const sprite = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255,225,210,.9)");
    grad.addColorStop(1, "rgba(255,225,210,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => sprite.dispose(), [sprite]);
  const data = useMemo(() => {
    const p = new Float32Array(count * 3);
    const v = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 12;
      p[i * 3 + 1] = (Math.random() - 0.5) * 7;
      p[i * 3 + 2] = Math.random();
      v[i] = 0.015 + Math.random() * 0.03;
    }
    return { p, v };
  }, [count]);
  useFrame((s, dt) => {
    const pts = ref.current;
    if (!pts) return;
    const a = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = a.array as Float32Array;
    const top = viewport.height / 2 + 0.3;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += data.v[i] * dt;
      arr[i * 3] += Math.sin(s.clock.elapsedTime * 0.2 + i) * 0.0008;
      if (arr[i * 3 + 1] > top) arr[i * 3 + 1] = -top;
    }
    a.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.p, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} size={0.07} transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

export default function FogScene() {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 50 }} frameloop={reduce ? "demand" : "always"} aria-hidden="true" gl={{ antialias: false, powerPreference: "high-performance" }}>
      <Fog />
      <Dust />
    </Canvas>
  );
}
