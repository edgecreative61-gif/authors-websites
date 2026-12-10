"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const N = 28; // smoke puffs kept alive at once

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const frag = /* glsl */ `
varying vec2 vUv; uniform float uTime; uniform float uAspect; uniform vec4 uPuff[${N}];
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<4;i++){ v += a*noise(p); p *= 2.0; a *= 0.5; } return v; }
void main(){
  vec2 uv = vUv;
  vec2 q = vec2(uv.x * uAspect, uv.y);
  float f = fbm(uv * vec2(2.5, 1.6) * 1.2 + vec2(uTime*0.02, uTime*0.012));
  vec3 col = mix(vec3(0.03, 0.035, 0.045), vec3(0.2, 0.21, 0.25), f * 0.55);

  float smoke = 0.0; float warm = 0.0;
  for (int i = 0; i < ${N}; i++) {
    vec4 p = uPuff[i];            // x, y, birth time, seed
    if (p.z < 0.0) continue;
    float age = uTime - p.z;
    if (age < 0.0 || age > 3.2) continue;
    float life = 1.0 - age / 3.2;
    vec2 c = vec2(p.x * uAspect, p.y + age * 0.035);
    c.x += sin(age * 1.3 + p.w * 6.28) * 0.02 * age;
    vec2 d = q - c;
    float warp = fbm(d * 7.0 + p.w * 10.0 + age * 0.35) - 0.5;
    float r = 0.09 + age * 0.12;
    float dist = length(d) + warp * r * 0.9;
    float m = (1.0 - smoothstep(r * 0.1, r, dist)) * life;
    smoke += m; warm += m * (1.0 - smoothstep(0.0, 0.9, age));
  }
  smoke = clamp(smoke, 0.0, 1.0);
  col += vec3(0.62, 0.64, 0.7) * smoke * 0.55 + vec3(0.55, 0.08, 0.08) * warm * 0.22;
  col *= 1.0 - smoothstep(0.35, 1.2, distance(uv, vec2(0.5)));
  gl_FragColor = vec4(col, 1.0);
}`;

function Smoke() {
  const { viewport, size, gl } = useThree();
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uAspect: { value: 1 },
    uPuff: { value: Array.from({ length: N }, () => new THREE.Vector4(0, 0, -1, 0)) },
  }), []);
  const state = useRef({ i: 0, last: new THREE.Vector2(-9, -9), moved: 0, t: 0 });

  const spawn = (x: number, y: number, t: number) => {
    const s = state.current;
    uniforms.uPuff.value[s.i].set(x, y, t, Math.random());
    s.i = (s.i + 1) % N;
  };

  useEffect(() => {
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      const s = state.current;
      const dx = x - s.last.x, dy = y - s.last.y;
      if (Math.hypot(dx * uniforms.uAspect.value, dy) > 0.035) {
        spawn(x, y, uniforms.uTime.value);
        s.last.set(x, y);
        s.moved = uniforms.uTime.value;
      }
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl]);

  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
    uniforms.uAspect.value = size.width / size.height;
    const s = state.current;
    const t = uniforms.uTime.value;
    // idle: a slow wisp wanders across the scene when nobody is moving a cursor
    if (t - s.moved > 2.5 && t - s.t > 0.28) {
      s.t = t;
      spawn(0.5 + Math.sin(t * 0.35) * 0.32, 0.45 + Math.sin(t * 0.52 + 1) * 0.18, t);
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

export default function FogScene() {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 5], fov: 50 }} frameloop={reduce ? "demand" : "always"} aria-hidden="true" gl={{ antialias: false, powerPreference: "high-performance" }}>
      <Smoke />
    </Canvas>
  );
}
