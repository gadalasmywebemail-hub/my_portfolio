export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-black/30 backdrop-blur-sm">
      <div className="holo-divider absolute inset-x-0 top-0" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-emerald-400" />
          <p className="hud-label text-[10px] text-white/40">
            © {year} SRIKANTH GADALA — ALL SYSTEMS NOMINAL
          </p>
        </div>
        <p className="hud-label text-[10px] text-white/25">
          BUILT WITH{" "}
          <span className="text-neon-cyan/60">NEXT.JS</span> ·{" "}
          <span className="text-neon-violet/60">THREE.JS</span> ·{" "}
          <span className="text-neon-magenta/60">TAILWIND</span>
        </p>
      </div>
    </footer>
  );
}
