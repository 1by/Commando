'use client';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { EngineModel } from '@/three/EngineModel';
import { Dust } from '@/three/Particles';
import { parts } from '@/content/parts';
import { copy } from '@/content/copy';
import { useDevice } from '@/hooks/useDevice';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export function Exploded() {
  const { mobile, reducedMotion } = useDevice();
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  // Compute active part: the page is divided into N segments + 1 (intro), and each part has a focus zone.
  const N = parts.length;
  const intro = 0.05;
  const tail = 0.05;
  const usable = 1 - intro - tail;
  const seg = usable / N;
  const activeIdx = progress < intro ? -1 : progress > 1 - tail ? N - 1 : Math.min(N - 1, Math.floor((progress - intro) / seg));
  const explodeAmount = Math.min(1, Math.max(0, (progress - 0.02) / 0.18));
  const active = activeIdx >= 0 ? parts[activeIdx] : null;

  return (
    <section id="anatomy" ref={ref} className="relative w-full" style={{ height: `${300 + N * 60}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden border-t border-white/5">
        <div className="absolute top-6 left-4 md:top-8 md:left-8 z-20 font-mono text-[10px] md:text-xs tracking-[0.25em] text-bone/60">
          <span className="inline-block w-3 h-px bg-bone/60 align-middle mr-2" />
          {copy.exploded.eyebrow}
        </div>

        {/* canvas */}
        <div className="absolute inset-0">
          <Canvas
            dpr={mobile ? [1, 1.5] : [1, 2]}
            camera={{ position: [3.5, 1.2, 4.5], fov: 42 }}
            gl={{ antialias: !mobile }}
          >
            <color attach="background" args={['#0A0A0B']} />
            <ambientLight intensity={0.2} />
            <spotLight position={[6, 4, 3]} intensity={1.8} angle={0.7} penumbra={0.6} color="#FFE7C7" />
            <spotLight position={[-4, 2, -3]} intensity={1.0} angle={0.7} penumbra={0.7} color="#7DD3FC" />
            <Environment preset="warehouse" />
            <EngineModel
              explodeAmount={explodeAmount}
              activeId={active?.id ?? null}
              idleVibrate={!reducedMotion}
              spin={false}
            />
            {!reducedMotion && <Dust count={mobile ? 40 : 120} />}
            <EffectComposer enableNormalPass={false}>
              <Bloom intensity={0.4} luminanceThreshold={0.6} mipmapBlur />
              <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} radialModulation={false} modulationOffset={0} />
              <Vignette offset={0.2} darkness={0.7} />
            </EffectComposer>
          </Canvas>
        </div>

        {/* heading overlay */}
        <div className="pointer-events-none absolute top-20 md:top-24 right-4 md:right-12 max-w-md z-20 text-right">
          <h2 className="font-display text-3xl md:text-5xl leading-tight whitespace-pre-line">
            {copy.exploded.h2}
          </h2>
          <p className="mt-3 text-bone/60 text-sm">{copy.exploded.sub}</p>
        </div>

        {/* part card */}
        <div className="pointer-events-none absolute bottom-6 md:bottom-12 left-4 md:left-12 right-4 md:right-auto md:w-[480px] z-20">
          <div
            key={active?.id ?? 'none'}
            className="bg-ink/70 backdrop-blur-md border border-white/10 p-5 md:p-7 transition-all duration-500"
            style={{ opacity: active ? 1 : 0.4, transform: active ? 'translateY(0)' : 'translateY(8px)' }}
          >
            <div className="font-mono text-[10px] tracking-[0.3em] text-race mb-3">
              {active?.index ?? 'SCROLL TO DISASSEMBLE →'}
            </div>
            <div className="font-display text-xl md:text-2xl leading-tight">
              {active?.name ?? 'EA888.3 — Twenty-two parts.'}
            </div>
            {active && (
              <>
                <div className="mt-1 text-bone/60 text-sm">{active.headline}</div>
                <p className="mt-4 text-bone/80 text-sm leading-relaxed">{active.body}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] md:text-xs">
                  {active.specs.map((s) => (
                    <div key={s.label} className="text-bone/60">
                      <span className="block text-bone/40">{s.label}</span>
                      <span className="text-plasma">{s.value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* progress dots */}
        <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 flex-col gap-1.5">
          {parts.map((p, i) => (
            <div
              key={p.id}
              className={`w-1 h-4 rounded-full transition-all ${i === activeIdx ? 'bg-race h-6' : 'bg-bone/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
