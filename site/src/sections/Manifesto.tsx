'use client';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { Airflow } from '@/three/Particles';
import { copy } from '@/content/copy';
import { SectionFrame } from '@/components/SectionFrame';
import { useDevice } from '@/hooks/useDevice';

export function Manifesto() {
  const { mobile, reducedMotion } = useDevice();
  return (
    <SectionFrame id="manifesto" eyebrow={copy.manifesto.eyebrow}>
      <div className="absolute inset-0">
        <Canvas
          dpr={mobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 3], fov: 55 }}
          gl={{ antialias: !mobile }}
        >
          <color attach="background" args={['#070708']} />
          <ambientLight intensity={0.4} />
          {!reducedMotion && <Airflow count={mobile ? 40 : 100} />}
          <EffectComposer enableNormalPass={false}>
            <Bloom intensity={0.45} luminanceThreshold={0.3} mipmapBlur />
            <Vignette offset={0.3} darkness={0.6} />
          </EffectComposer>
        </Canvas>
      </div>
      <div className="relative z-10 h-full min-h-screen flex items-center px-4 md:px-12 py-24">
        <div className="max-w-4xl">
          <h2 className="font-display text-[10vw] md:text-[5.4vw] leading-[0.95] whitespace-pre-line">
            {copy.manifesto.h2}
          </h2>
          <p className="mt-8 md:mt-12 text-bone/75 text-base md:text-lg leading-relaxed max-w-2xl">
            {copy.manifesto.body}
          </p>
          <blockquote className="mt-12 md:mt-16 border-l-2 border-race pl-6 md:pl-8 italic text-bone/90 text-lg md:text-2xl max-w-xl font-display">
            “{copy.manifesto.pull}”
          </blockquote>
        </div>
      </div>
    </SectionFrame>
  );
}
