"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HoloCardProps {
  children: ReactNode;
  className?: string;
  glow?: string; // radial spotlight color
  tilt?: number; // max degrees
}

/**
 * Floating glassmorphism card with pointer-tracked 3D tilt + spotlight glow.
 * Tilt is applied via inline transform; spotlight via CSS custom props.
 */
export function HoloCard({
  children,
  className,
  glow = "rgba(45, 226, 230, 0.18)",
  tilt = 7,
}: HoloCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * tilt}deg) rotateY(${
      (px - 0.5) * tilt
    }deg) translateZ(0)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ ["--glow" as string]: glow, transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)" }}
      className={cn(
        "group relative glass-panel holo-border spotlight overflow-hidden",
        className
      )}
    >
      {/* corner brackets */}
      <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-white/20 transition-colors group-hover:border-neon-cyan/70" />
      <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-white/20 transition-colors group-hover:border-neon-cyan/70" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/20 transition-colors group-hover:border-neon-magenta/70" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/20 transition-colors group-hover:border-neon-magenta/70" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
