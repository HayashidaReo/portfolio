import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { ShaderMaterial } from "three";
import fragmentShader from "./fire.frag?raw";
const vertexShader =
  "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
type Props = { onReady: () => void; onFail: () => void };
function Fire({
  onReady,
  onFail,
  low,
  reduce,
}: Props & { low: boolean; reduce: () => void }) {
  const material = useRef<ShaderMaterial>(null);
  const counter = useRef({ elapsed: 0, frames: 0, slow: 0 });
  const [finePointer] = useState(() =>
    matchMedia("(hover:hover) and (pointer:fine)"),
  );
  const pendingFrame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(pendingFrame.current), []);
  useFrame(({ pointer }, delta) => {
    const shader = material.current;
    if (!shader) return;
    const u = shader.uniforms;
    if (u.time.value === 0)
      pendingFrame.current = requestAnimationFrame(onReady);
    u.time.value += Math.min(delta, 0.05);
    const target = finePointer.matches ? pointer.x : 0;
    u.lean.value += (target - u.lean.value) * (1 - Math.exp(-2.2 * delta));
    const c = counter.current;
    c.elapsed += delta;
    c.frames++;
    if (c.elapsed >= 2) {
      c.slow = c.frames / c.elapsed < (low ? 24 : 45) ? c.slow + 1 : 0;
      if (c.slow >= 2) {
        if (low) onFail();
        else reduce();
        c.slow = 0;
      }
      c.elapsed = 0;
      c.frames = 0;
    }
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={{ time: { value: 0 }, lean: { value: 0 } }}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}
export default function FlameCanvas({
  onReady,
  onFail,
  active,
}: Props & { active: boolean }) {
  const events = useRef<AbortController | null>(null);
  useEffect(() => () => events.current?.abort(), []);
  const [low, setLow] = useState(false);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, alpha: false }}
      dpr={low ? 0.65 : 1.25}
      onCreated={({ gl, pointer }) => {
        events.current?.abort();
        events.current = new AbortController();
        const { signal } = events.current;
        gl.domElement.addEventListener(
          "pointerleave",
          () => pointer.set(0, 0),
          { signal },
        );
        gl.domElement.addEventListener("webglcontextlost", onFail, {
          once: true,
          signal,
        });
      }}
    >
      <Fire
        onReady={onReady}
        onFail={onFail}
        low={low}
        reduce={() => setLow(true)}
      />
    </Canvas>
  );
}
