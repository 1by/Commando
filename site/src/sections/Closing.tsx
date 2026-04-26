'use client';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { EngineModel } from '@/three/EngineModel';
import { Embers } from '@/three/Particles';
import { copy } from '@/content/copy';
import { useDevice } from '@/hooks/useDevice';

export function Closing() {
  const { mobile, reducedMotion } = useDevice();
  return (
    <section className="relative w-full min-h-screen overflow-hidden border-t border-white/5">
      <div className="absolute inset-0">
        <Canvas
          dpr={mobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.4, 4.0], fov: 38 }}
          gl={{ antialias: !mobile }}
        >
          <color attach="background" args={['#070708']} />
          <ambientLight intensity={0.2} />
          <spotLight position={[5, 4, 3]} intensity={2.4} angle={0.6} penumbra={0.7} color="#FFE7C7" />
          <pointLight position={[0, 0, 2]} intensity={0.8} color="#FF3B1F" />
          <Environment preset="warehouse" />
          <EngineModel idleVibrate={!reducedMotion} spin={!reducedMotion} />
          {!reducedMotion && <Embers count={mobile ? 80 : 240} />}
          <EffectComposer enableNormalPass={false}>
            <Bloom intensity={0.9} luminanceThreshold={0.4} mipmapBlur />
            <Vignette offset={0.2} darkness={0.8} />
          </EffectComposer>
        </Canvas>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,59,31,0.22),transparent_55%)]" />

      <div className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-4 md:px-12">
        <h2 className="font-display text-[12vw] md:text-[6.4vw] leading-[0.92] whitespace-pre-line">
          {copy.closing.h1}
        </h2>
        <p className="mt-6 max-w-xl text-bone/70 text-base md:text-lg">{copy.closing.sub}</p>
        <div className="pointer-events-auto mt-10 flex flex-col sm:flex-row gap-3">
          <a
            href="#configurator"
            className="px-7 py-4 bg-race text-ink font-mono text-xs tracking-[0.25em] hover:bg-bone transition"
          >
            {copy.closing.cta1.toUpperCase()} →
          </a>
          <a
            href="#specs"
            className="px-7 py-4 border border-bone/30 font-mono text-xs tracking-[0.25em] hover:bg-bone hover:text-ink transition"
          >
            {copy.closing.cta2.toUpperCase()} →
          </a>
        </div>
        <div className="mt-16 font-mono text-[10px] tracking-[0.4em] text-bone/40">
          {copy.closing.footer.toUpperCase()}
        </div>
      </div>
    </section>
  );
}
