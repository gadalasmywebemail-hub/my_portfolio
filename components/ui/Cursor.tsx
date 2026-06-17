"use client";

import { useEffect, useRef } from "react";

/**
 * Custom neon cursor: a precise dot + a lagging glow ring that swells
 * over interactive elements. Disabled on coarse pointers (CSS restores
 * the native cursor there).
 */
export function Cursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on devices with a precise pointer; touch keeps the native cursor.
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (wrapRef.current) wrapRef.current.style.display = "block";

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      const t = e.target as HTMLElement;
      const interactive = !!t.closest("a, button, [data-cursor]");
      ring.dataset.active = interactive ? "true" : "false";
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] hidden"
    >
      <div
        ref={dotRef}
        className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-neon-cyan"
        style={{ boxShadow: "0 0 10px 2px rgba(45,226,230,0.9)" }}
      />
      <div
        ref={ringRef}
        data-active="false"
        className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-neon-cyan/60 transition-[width,height,opacity,background-color] duration-300 data-[active=true]:scale-150 data-[active=true]:bg-neon-violet/10 data-[active=true]:border-neon-violet/70"
        style={{ boxShadow: "0 0 18px rgba(45,226,230,0.25)" }}
      />
    </div>
  );
}
