'use client';
import { ReactNode } from 'react';

export function SectionFrame({
  id, eyebrow, children, className = '',
}: {
  id?: string; eyebrow?: string; children: ReactNode; className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative w-full min-h-screen overflow-hidden border-t border-white/5 ${className}`}
    >
      {eyebrow && (
        <div className="absolute top-6 left-4 md:top-8 md:left-8 z-20 font-mono text-[10px] md:text-xs tracking-[0.25em] text-bone/60">
          <span className="inline-block w-3 h-px bg-bone/60 align-middle mr-2" />
          {eyebrow}
        </div>
      )}
      {children}
    </section>
  );
}
