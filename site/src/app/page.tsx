import { Nav } from '@/components/Nav';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Hero } from '@/sections/Hero';
import { Manifesto } from '@/sections/Manifesto';
import { Exploded } from '@/sections/Exploded';
import { Combustion } from '@/sections/Combustion';
import { Dyno } from '@/sections/Dyno';
import { Materials } from '@/sections/Materials';
import { Configurator } from '@/sections/Configurator';
import { Pedigree } from '@/sections/Pedigree';
import { Specs } from '@/sections/Specs';
import { Closing } from '@/sections/Closing';

export default function Page() {
  return (
    <main className="relative">
      <SmoothScroll />
      <Nav />
      <Hero />
      <Manifesto />
      <Exploded />
      <Combustion />
      <Dyno />
      <Materials />
      <Configurator />
      <Pedigree />
      <Specs />
      <Closing />
      <footer className="px-4 md:px-12 py-10 border-t border-white/10 text-bone/40 font-mono text-[10px] tracking-[0.3em] flex flex-col md:flex-row justify-between gap-4">
        <span>© EA888.3 / TCR — REFERENCE BUILD</span>
        <span>FORGED · BALANCED · DOCUMENTED</span>
      </footer>
    </main>
  );
}
