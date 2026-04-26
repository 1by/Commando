'use client';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { copy } from '@/content/copy';
import { SectionFrame } from '@/components/SectionFrame';
import { useDevice } from '@/hooks/useDevice';

function MaterialSphere({ color, metal = 1, rough = 0.2 }: { color: string; metal?: number; rough?: number }) {
  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color={color} metalness={metal} roughness={rough} envMapIntensity={1.6} />
    </mesh>
  );
}

function MiniCanvas({ color }: { color: string }) {
  const { mobile } = useDevice();
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 3], fov: 35 }}
      gl={{ antialias: !mobile }}
    >
      <ambientLight intensity={0.3} />
      <spotLight position={[3, 4, 3]} intensity={1.5} angle={0.6} penumbra={0.6} />
      <Environment preset="warehouse" />
      <MaterialSphere color={color} />
      <EffectComposer enableNormalPass={false}>
        <Bloom intensity={0.3} luminanceThreshold={0.6} />
        <Vignette offset={0.2} darkness={0.5} />
      </EffectComposer>
    </Canvas>
  );
}

export function Materials() {
  const colors = ['#9aa0a6', '#A8884F', '#7DD3FC'];
  return (
    <SectionFrame id="materials" eyebrow={copy.materials.eyebrow}>
      <div className="relative h-full min-h-screen flex flex-col justify-center px-4 md:px-12 py-24">
        <h2 className="font-display text-[10vw] md:text-[5vw] leading-[0.95] whitespace-pre-line max-w-4xl">
          {copy.materials.h2}
        </h2>
        <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {copy.materials.cards.map((c, i) => (
            <div key={c.name} className="group relative bg-ink/60 border border-white/10 p-6 hover:border-race/60 transition-colors">
              <div className="w-full aspect-square mb-5 bg-black">
                <MiniCanvas color={colors[i]} />
              </div>
              <div className="font-mono text-[10px] tracking-[0.3em] text-bone/50 mb-2">0{i + 1} / 03</div>
              <div className="font-display text-xl md:text-2xl">{c.name}</div>
              <p className="mt-3 text-bone/70 text-sm leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
