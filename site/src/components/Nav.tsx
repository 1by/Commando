'use client';
export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 backdrop-blur-md bg-ink/40 border-b border-white/5">
      <div className="flex items-center gap-2">
        <span className="block w-2 h-2 bg-race rounded-full animate-pulse" />
        <span className="font-mono text-xs tracking-[0.3em]">EA888.3 / TCR</span>
      </div>
      <div className="hidden md:flex items-center gap-6 text-xs font-mono tracking-widest text-bone/70">
        <a href="#anatomy" className="hover:text-bone transition">ANATOMY</a>
        <a href="#combustion" className="hover:text-bone transition">COMBUSTION</a>
        <a href="#dyno" className="hover:text-bone transition">DYNO</a>
        <a href="#configurator" className="hover:text-bone transition">BUILD</a>
        <a href="#specs" className="hover:text-bone transition">SPECS</a>
      </div>
      <a
        href="#configurator"
        className="text-[10px] md:text-xs font-mono tracking-[0.2em] px-3 py-2 border border-bone/30 rounded-full hover:bg-bone hover:text-ink transition"
      >
        CONFIGURE →
      </a>
    </nav>
  );
}
