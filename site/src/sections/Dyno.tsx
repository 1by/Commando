'use client';
import { useEffect, useState } from 'react';
import { copy } from '@/content/copy';
import { SectionFrame } from '@/components/SectionFrame';
import { useScrollProgress } from '@/hooks/useScrollProgress';

// Synthesize hp + torque curves
function curve(rpm: number, kind: 'hp' | 'tq') {
  const x = rpm;
  if (kind === 'hp') {
    // rises near-linear, plateaus near 6,500
    return Math.min(350, Math.max(0, ((x - 1500) / 5000) * 350 - Math.max(0, (x - 6800) / 600) * 30));
  }
  // torque plateaus from 2,800 to 5,800
  const base = x < 2800 ? (x - 1200) / 1600 * 310 : x > 5800 ? 310 - (x - 5800) / 1400 * 80 : 310;
  return Math.max(0, Math.min(310, base));
}

export function Dyno() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const draw = Math.max(0, Math.min(1, (progress - 0.15) / 0.55));

  const W = 600;
  const H = 240;
  const minR = 1500;
  const maxR = 7200;
  const points = 60;

  const hpPath = Array.from({ length: points + 1 }, (_, i) => {
    const t = i / points;
    const rpm = minR + t * (maxR - minR);
    const v = curve(rpm, 'hp');
    return `${(t * W).toFixed(2)},${(H - (v / 350) * H).toFixed(2)}`;
  }).join(' ');

  const tqPath = Array.from({ length: points + 1 }, (_, i) => {
    const t = i / points;
    const rpm = minR + t * (maxR - minR);
    const v = curve(rpm, 'tq');
    return `${(t * W).toFixed(2)},${(H - (v / 350) * H).toFixed(2)}`;
  }).join(' ');

  return (
    <SectionFrame id="dyno" eyebrow={copy.dyno.eyebrow}>
      <div ref={ref} className="relative h-full min-h-screen flex flex-col justify-center px-4 md:px-12 py-24 scanline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-7xl mx-auto w-full">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[10vw] md:text-[5vw] leading-[0.95] whitespace-pre-line">
              {copy.dyno.h2}
            </h2>
            <p className="mt-6 text-bone/70 text-base md:text-lg leading-relaxed max-w-md">
              {copy.dyno.body}
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {copy.dyno.tiles.map((t) => (
                <div key={t.label} className="border-l-2 border-plasma pl-4">
                  <div className="font-mono text-[10px] tracking-[0.3em] text-bone/60">{t.label}</div>
                  <div className="font-display text-3xl md:text-4xl mt-1">
                    <RolledNumber value={t.value} progress={draw} />
                    <span className="text-bone/50 text-base ml-1 font-mono">{t.unit}</span>
                  </div>
                  {t.note && <div className="text-xs text-bone/40 mt-1">{t.note}</div>}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative bg-ink/60 border border-white/10 p-4 md:p-6">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-bone/50 mb-3">
                <span>RPM 1,500 → 7,200</span>
                <span className="flex gap-3">
                  <span className="flex items-center gap-1.5"><span className="block w-3 h-px bg-race" /> HP</span>
                  <span className="flex items-center gap-1.5"><span className="block w-3 h-px bg-plasma" /> TQ</span>
                </span>
              </div>
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
                {/* grid */}
                {Array.from({ length: 6 }).map((_, i) => (
                  <line key={`h${i}`} x1={0} x2={W} y1={(H / 5) * i} y2={(H / 5) * i} stroke="#E8E6E1" strokeOpacity={0.06} />
                ))}
                {Array.from({ length: 8 }).map((_, i) => (
                  <line key={`v${i}`} y1={0} y2={H} x1={(W / 7) * i} x2={(W / 7) * i} stroke="#E8E6E1" strokeOpacity={0.06} />
                ))}
                {/* curves */}
                <PathDraw points={tqPath} stroke="#7DD3FC" progress={draw} />
                <PathDraw points={hpPath} stroke="#FF3B1F" progress={draw} />
              </svg>
              <div className="absolute right-4 bottom-4 font-mono text-[10px] tracking-[0.3em] text-bone/30">
                DYNO RUN — SAE J1349
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}

function PathDraw({ points, stroke, progress }: { points: string; stroke: string; progress: number }) {
  const [length, setLength] = useState(0);
  const [pathRef, setPathRef] = useState<SVGPolylineElement | null>(null);
  useEffect(() => {
    if (pathRef) setLength(pathRef.getTotalLength());
  }, [pathRef]);
  const dashOffset = length * (1 - progress);
  return (
    <polyline
      ref={setPathRef}
      points={points}
      fill="none"
      stroke={stroke}
      strokeWidth={2}
      strokeDasharray={length}
      strokeDashoffset={dashOffset}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ filter: `drop-shadow(0 0 6px ${stroke})` }}
    />
  );
}

function RolledNumber({ value, progress }: { value: string; progress: number }) {
  const num = parseFloat(value.replace(/,/g, ''));
  if (isNaN(num)) return <>{value}</>;
  const v = num * progress;
  const display = num >= 1000 ? Math.round(v).toLocaleString() : v.toFixed(value.includes('.') ? 1 : 0);
  return <>{display}</>;
}
