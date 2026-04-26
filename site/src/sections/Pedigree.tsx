'use client';
import { copy } from '@/content/copy';
import { SectionFrame } from '@/components/SectionFrame';

export function Pedigree() {
  return (
    <SectionFrame id="pedigree" eyebrow={copy.pedigree.eyebrow}>
      <div className="relative h-full min-h-screen flex flex-col justify-center px-4 md:px-12 py-24">
        <h2 className="font-display text-[10vw] md:text-[5vw] leading-[0.95] whitespace-pre-line">
          {copy.pedigree.h2}
        </h2>
        <p className="mt-6 max-w-2xl text-bone/70 text-base md:text-lg leading-relaxed">
          {copy.pedigree.body}
        </p>

        <div className="mt-12 md:mt-20 relative">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-bone/10" />
          <div className="overflow-x-auto pb-6 -mx-4 md:mx-0 px-4 md:px-0 scrollbar-hide">
            <div className="flex gap-6 md:gap-10 min-w-max">
              {copy.pedigree.timeline.map((t, i) => (
                <div key={t.year} className="relative w-[260px] md:w-[300px] flex-shrink-0 pt-8">
                  <div className="absolute left-0 top-0 w-2 h-2 bg-race rounded-full -translate-y-1/2" style={{ top: '50%' }} />
                  <div className="font-display text-4xl md:text-5xl">{t.year}</div>
                  <div className="font-mono text-[10px] tracking-[0.3em] text-bone/50 mt-2">{t.tag}</div>
                  <p className="mt-3 text-sm text-bone/70 leading-relaxed">{t.note}</p>
                  <div className="mt-4 font-mono text-[10px] tracking-[0.3em] text-bone/30">EVO {String(i + 1).padStart(2, '0')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
