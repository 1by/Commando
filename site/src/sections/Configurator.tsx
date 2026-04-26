'use client';
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { EngineModel } from '@/three/EngineModel';
import { Embers } from '@/three/Particles';
import { copy } from '@/content/copy';
import { SectionFrame } from '@/components/SectionFrame';
import { useDevice } from '@/hooks/useDevice';

export function Configurator() {
  const { mobile, reducedMotion } = useDevice();
  const [trim, setTrim] = useState(copy.configurator.trims[1]);

  return (
    <SectionFrame id="configurator" eyebrow={copy.configurator.eyebrow}>
      <div className="relative h-full min-h-screen flex flex-col px-4 md:px-12 py-24">
        <h2 className="font-display text-[10vw] md:text-[5vw] leading-[0.95]">
          {copy.configurator.h2}
        </h2>

        <div className="mt-10 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 relative aspect-[4/3] md:aspect-[16/10] bg-black border border-white/10 overflow-hidden">
            <Canvas
              dpr={mobile ? [1, 1.5] : [1, 2]}
              camera={{ position: [0, 0.4, 4.0], fov: 38 }}
              gl={{ antialias: !mobile }}
            >
              <color attach="background" args={['#0A0A0B']} />
              <ambientLight intensity={0.2} />
              <spotLight position={[5, 4, 3]} intensity={1.6} angle={0.6} penumbra={0.7} color="#FFE7C7" />
              <spotLight position={[-4, 2, -3]} intensity={1} angle={0.7} penumbra={0.7} color="#7DD3FC" />
              <Environment preset="warehouse" />
              <EngineModel idleVibrate={!reducedMotion} spin={!reducedMotion} />
              {!reducedMotion && trim.id === 'tcr' && <Embers count={mobile ? 40 : 120} />}
              <EffectComposer enableNormalPass={false}>
                <Bloom intensity={trim.id === 'tcr' ? 0.8 : 0.4} luminanceThreshold={0.55} mipmapBlur />
                <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} radialModulation={false} modulationOffset={0} />
                <Vignette offset={0.2} darkness={0.7} />
              </EffectComposer>
            </Canvas>
            <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.3em] text-bone/60">
              {trim.name} CONFIGURATION
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {copy.configurator.trims.map((t) => {
              const active = trim.id === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTrim(t)}
                  className={`w-full text-left p-5 md:p-6 border transition-all ${
                    active ? 'border-race bg-race/5' : 'border-white/10 hover:border-bone/40'
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <div className="font-display text-2xl md:text-3xl">{t.name}</div>
                    <div className="font-mono text-xs tracking-[0.2em] text-bone/50">
                      {t.hp} HP / {t.torque} LB-FT
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-bone/70 leading-relaxed">{t.blurb}</p>
                  <div className="mt-3 grid grid-cols-3 gap-3 font-mono text-[10px] tracking-[0.2em]">
                    <div><span className="text-bone/40 block">REDLINE</span><span className="text-plasma">{t.redline.toLocaleString()} RPM</span></div>
                    <div><span className="text-bone/40 block">BOOST</span><span className="text-plasma">{t.boost} PSI</span></div>
                    <div><span className="text-bone/40 block">HP</span><span className="text-plasma">{t.hp}</span></div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
