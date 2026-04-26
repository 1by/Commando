'use client';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { EngineModel } from '@/three/EngineModel';
import { Embers, Dust } from '@/three/Particles';
import { copy } from '@/content/copy';
import { useDevice } from '@/hooks/useDevice';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export function Hero() {
  const { mobile, reducedMotion } = useDevice();
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const rotation = progress * 0.6;

  return (
    <section ref={ref} className="relative w-full h-[100vh] overflow-hidden">
      <div className="absolute inset-0">
        <Canvas
          dpr={mobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.4, 4.2], fov: 38 }}
          gl={{ antialias: !mobile, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#0A0A0B']} />
          <ambientLight intensity={0.18} />
          <spotLight position={[5, 6, 4]} intensity={2.4} angle={0.6} penumbra={0.8} color="#FFE7C7" castShadow={false} />
          <spotLight position={[-6, -3, 4]} intensity={1.2} angle={0.7} penumbra={0.8} color="#7DD3FC" />
          <pointLight position={[0, 0, 3]} intensity={0.6} color="#FF3B1F" />
          <Environment preset="warehouse" />
          <group rotation={[0, rotation, 0]}>
            <EngineModel idleVibrate={!reducedMotion} spin={!reducedMotion && !mobile} />
          </group>
          {!reducedMotion && <Embers count={mobile ? 80 : 240} />}
          {!reducedMotion && <Dust count={mobile ? 40 : 120} />}
          <EffectComposer enableNormalPass={false}>
            <Bloom intensity={0.6} luminanceThreshold={0.55} luminanceSmoothing={0.4} mipmapBlur />
            <ChromaticAberration offset={new THREE.Vector2(0.0009, 0.0009)} radialModulation={false} modulationOffset={0} />
            <Vignette eskil={false} offset={0.2} darkness={0.7} />
          </EffectComposer>
          {!mobile && <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />}
        </Canvas>
      </div>

      {/* radial glow behind */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,59,31,0.18),transparent_55%)]" />

      {/* hero text */}
      <div className="relative z-10 h-full flex flex-col justify-end md:justify-center px-4 md:px-12 pb-16 md:pb-0">
        <div className="font-mono text-[10px] md:text-xs tracking-[0.35em] text-race mb-4 md:mb-6">
          {copy.hero.eyebrow}
        </div>
        <h1 className="font-display text-[12vw] md:text-[6.4vw] leading-[0.92] tracking-tight whitespace-pre-line">
          {copy.hero.h1}
        </h1>
        <p className="mt-5 md:mt-8 max-w-xl text-bone/70 text-sm md:text-base leading-relaxed">
          {copy.hero.sub}
        </p>
        <div className="mt-8 md:mt-12 flex items-center gap-3 text-bone/50 font-mono text-[10px] tracking-[0.25em]">
          <span className="block w-8 h-px bg-bone/40" />
          <span className="animate-pulse">{copy.hero.scrollHint.toUpperCase()} ↓</span>
        </div>
      </div>
    </section>
  );
}
