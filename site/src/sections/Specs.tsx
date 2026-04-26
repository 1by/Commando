'use client';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { copy } from '@/content/copy';
import { SectionFrame } from '@/components/SectionFrame';
import { EngineModel } from '@/three/EngineModel';
import { useDevice } from '@/hooks/useDevice';

export function Specs() {
  const { mobile, reducedMotion } = useDevice();
  return (
    <SectionFrame id="specs" eyebrow={copy.specs.eyebrow}>
      <div className="relative h-full min-h-screen flex flex-col justify-center px-4 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-7xl w-full">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[10vw] md:text-[5.6vw] leading-[0.95]">{copy.specs.h2}</h2>
            <div className="mt-6 aspect-square max-w-sm border border-white/10 bg-black/40">
              <Canvas
                dpr={mobile ? [1, 1.5] : [1, 2]}
                camera={{ position: [3, 1, 4], fov: 36 }}
                gl={{ antialias: !mobile }}
              >
                <ambientLight intensity={0.3} />
                <spotLight position={[3, 4, 3]} intensity={1.2} />
                <Environment preset="warehouse" />
                <EngineModel idleVibrate={false} spin={!reducedMotion} />
              </Canvas>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-white/10">
              {copy.specs.rows.map(([k, v], i) => (
                <div
                  key={k}
                  className="flex items-center justify-between border-b border-white/10 py-4 group hover:bg-white/[0.02] transition-colors"
                >
                  <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-bone/50 group-hover:text-plasma transition-colors">
                    {String(i + 1).padStart(2, '0')} · {k.toUpperCase()}
                  </div>
                  <div className="font-display text-base md:text-xl">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
