'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { copy } from '@/content/copy';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useDevice } from '@/hooks/useDevice';

function Cylinder({ progress }: { progress: number }) {
  const piston = useRef<THREE.Mesh>(null);
  const intakeValve = useRef<THREE.Mesh>(null);
  const exhValve = useRef<THREE.Mesh>(null);
  const flash = useRef<THREE.PointLight>(null);
  const sparkRef = useRef<THREE.Points>(null);

  // 0..1 maps to 4 strokes (0=intake, .25=comp, .5=power, .75=exhaust)
  useFrame((_, dt) => {
    const p = progress;
    // piston travel: 0..1 -> down/up cycles. Two full strokes per 4-stroke cycle.
    const pistonY = -Math.cos(p * Math.PI * 4) * 0.35; // 4 strokes => 2 full sin cycles
    if (piston.current) piston.current.position.y = pistonY;

    // intake valve open during 0..0.25
    const inOpen = p < 0.25 ? Math.sin((p / 0.25) * Math.PI) : 0;
    if (intakeValve.current) intakeValve.current.position.y = 0.55 - inOpen * 0.08;

    // exhaust valve open during 0.75..1
    const exOpen = p > 0.75 ? Math.sin(((p - 0.75) / 0.25) * Math.PI) : 0;
    if (exhValve.current) exhValve.current.position.y = 0.55 - exOpen * 0.08;

    // power stroke spark at p=0.5 ± 0.02
    const ignite = p > 0.49 && p < 0.55;
    if (flash.current) {
      flash.current.intensity += ((ignite ? 6 : 0) - flash.current.intensity) * 0.4;
    }
    if (sparkRef.current) {
      const mat = sparkRef.current.material as THREE.PointsMaterial;
      mat.opacity += ((ignite ? 1 : 0) - mat.opacity) * 0.3;
      const arr = (sparkRef.current.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        if (ignite) {
          arr[i * 3] += (Math.random() - 0.5) * dt * 1.5;
          arr[i * 3 + 1] += Math.random() * dt * 1.5;
          arr[i * 3 + 2] += (Math.random() - 0.5) * dt * 1.5;
        } else {
          arr[i * 3] = (Math.random() - 0.5) * 0.1;
          arr[i * 3 + 1] = 0.4;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
        }
      }
      (sparkRef.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  });

  const sparkPositions = useMemo(() => {
    const a = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      a[i * 3] = (Math.random() - 0.5) * 0.1;
      a[i * 3 + 1] = 0.4;
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    }
    return a;
  }, []);

  return (
    <group>
      {/* Cylinder bore (cutaway) */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 1.6, 32, 1, true, -Math.PI * 0.7, Math.PI * 1.4]} />
        <meshStandardMaterial color="#3a3a3e" metalness={0.9} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.18, 32]} />
        <meshStandardMaterial color="#2c2c30" metalness={0.85} roughness={0.5} />
      </mesh>
      {/* Piston */}
      <mesh ref={piston} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.34, 32]} />
        <meshStandardMaterial color="#9aa0a6" metalness={1} roughness={0.25} />
      </mesh>
      {/* Connecting rod hint */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[0.06, 0.5, 0.14]} />
        <meshStandardMaterial color="#9aa0a6" metalness={1} roughness={0.3} />
      </mesh>
      {/* Crank */}
      <mesh position={[0, -0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.4, 24]} />
        <meshStandardMaterial color="#9aa0a6" metalness={1} roughness={0.3} />
      </mesh>
      {/* Intake valve */}
      <mesh ref={intakeValve} position={[-0.18, 0.55, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
        <meshStandardMaterial color="#A8884F" metalness={1} roughness={0.3} />
      </mesh>
      {/* Exhaust valve */}
      <mesh ref={exhValve} position={[0.18, 0.55, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
        <meshStandardMaterial color="#A8884F" metalness={1} roughness={0.3} />
      </mesh>
      {/* Spark plug */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.18, 12]} />
        <meshStandardMaterial color="#1c1c1f" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Spark + flash */}
      <pointLight ref={flash} position={[0, 0.4, 0]} color="#FF8B4F" intensity={0} distance={3} />
      <points ref={sparkRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparkPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.04} color="#FFD27D" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </points>
    </group>
  );
}

export function Combustion() {
  const { mobile, reducedMotion } = useDevice();
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  // Map page progress to cylinder cycle progress (0..1)
  const cycle = Math.max(0, Math.min(1, (progress - 0.1) / 0.8));
  const stepIdx = Math.min(3, Math.floor(cycle * 4));

  return (
    <section id="combustion" ref={ref} className="relative w-full" style={{ height: '300vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden border-t border-white/5">
        <div className="absolute top-6 left-4 md:top-8 md:left-8 z-20 font-mono text-[10px] md:text-xs tracking-[0.25em] text-bone/60">
          <span className="inline-block w-3 h-px bg-bone/60 align-middle mr-2" />
          {copy.combustion.eyebrow}
        </div>

        <div className="absolute inset-0">
          <Canvas
            dpr={mobile ? [1, 1.5] : [1, 2]}
            camera={{ position: [2.4, 0.2, 2.4], fov: 50 }}
            gl={{ antialias: !mobile }}
          >
            <color attach="background" args={['#070708']} />
            <ambientLight intensity={0.25} />
            <spotLight position={[3, 4, 3]} intensity={1.5} angle={0.6} penumbra={0.6} />
            <Environment preset="warehouse" />
            <Cylinder progress={reducedMotion ? 0 : cycle} />
            <EffectComposer enableNormalPass={false}>
              <Bloom intensity={0.7} luminanceThreshold={0.5} mipmapBlur />
              <Vignette offset={0.25} darkness={0.7} />
            </EffectComposer>
          </Canvas>
        </div>

        {/* text overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end md:justify-center px-4 md:px-12 pb-12 md:pb-0">
          <h2 className="font-display text-4xl md:text-6xl leading-tight whitespace-pre-line max-w-2xl">
            {copy.combustion.h2}
          </h2>
          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl">
            {copy.combustion.steps.map((s, i) => (
              <div
                key={s.name}
                className={`border-l-2 pl-4 py-2 transition-all duration-500 ${
                  i === stepIdx ? 'border-race text-bone' : 'border-bone/15 text-bone/40'
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.3em] mb-1">
                  0{i + 1} — {s.name}
                </div>
                <div className="text-xs md:text-sm leading-relaxed">{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
