"use client";

import { useEffect, useRef } from "react";
import { skillCategories } from "@/data/skills";

const PALETTE = ["#2de2e6", "#4d7cff", "#9d5cff", "#ff3df0", "#2de2e6", "#9d5cff"];

interface Node {
  cat: number;
  label: string;
  isHub: boolean;
  ang: number; // angle offset around hub
  rad: number; // radius from hub
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

/**
 * Interactive constellation of the tech stack. Skill nodes orbit rotating
 * category hubs; the cursor repels nearby nodes and reveals their labels.
 * Canvas 2D — DPR-aware, ResizeObserver-driven, reduced-motion safe.
 */
export function SkillNetwork({ height = 540 }: { height?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const cats = skillCategories;
    const nodes: Node[] = [];
    cats.forEach((c, ci) => {
      nodes.push({ cat: ci, label: c.category, isHub: true, ang: 0, rad: 0, x: 0, y: 0, vx: 0, vy: 0, size: 6 });
      c.skills.forEach((s, si) => {
        nodes.push({
          cat: ci,
          label: s,
          isHub: false,
          ang: (si / c.skills.length) * Math.PI * 2,
          rad: 0,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          size: 3.4,
        });
      });
    });

    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      W = wrap.clientWidth;
      H = height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let t = 0;

    const frame = () => {
      t += reduce ? 0 : 0.0045;
      const cx = W / 2;
      const cy = H / 2;
      const hubR = Math.min(W, H) * 0.3;
      const orbitR = Math.min(W, H) * 0.11;

      // hub home positions (rotating ring)
      const hubPos: { x: number; y: number }[] = [];
      for (let i = 0; i < cats.length; i++) {
        const a = (i / cats.length) * Math.PI * 2 + t * 0.4;
        hubPos.push({ x: cx + Math.cos(a) * hubR, y: cy + Math.sin(a) * hubR * 0.82 });
      }

      // integrate
      for (const n of nodes) {
        let hx: number, hy: number;
        if (n.isHub) {
          hx = hubPos[n.cat].x;
          hy = hubPos[n.cat].y;
        } else {
          const h = hubPos[n.cat];
          const a = n.ang + t * 1.2;
          hx = h.x + Math.cos(a) * orbitR;
          hy = h.y + Math.sin(a) * orbitR;
        }
        // spring home
        n.vx += (hx - n.x) * 0.08;
        n.vy += (hy - n.y) * 0.08;
        // pointer repel
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / 130) * 3.4;
            n.vx += (dx / d) * f;
            n.vy += (dy / d) * f;
          }
        }
        n.vx *= 0.8;
        n.vy *= 0.8;
        n.x += n.vx;
        n.y += n.vy;
      }

      // draw
      ctx.clearRect(0, 0, W, H);

      // links: hub → its orbiters
      for (const n of nodes) {
        if (n.isHub) continue;
        const hub = nodes.find((m) => m.isHub && m.cat === n.cat)!;
        const col = PALETTE[n.cat % PALETTE.length];
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }
      // links: hub → hub (network spine)
      ctx.globalAlpha = 0.1;
      ctx.strokeStyle = "#6f8bff";
      for (let i = 0; i < cats.length; i++) {
        const a = nodes.find((m) => m.isHub && m.cat === i)!;
        const b = nodes.find((m) => m.isHub && m.cat === (i + 1) % cats.length)!;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // nodes
      for (const n of nodes) {
        const col = PALETTE[n.cat % PALETTE.length];
        const near =
          pointer.active &&
          (n.x - pointer.x) ** 2 + (n.y - pointer.y) ** 2 < 110 * 110;

        ctx.beginPath();
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = n.isHub ? 18 : near ? 16 : 8;
        ctx.arc(n.x, n.y, n.isHub ? n.size : near ? n.size + 1.5 : n.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (n.isHub) {
          ctx.fillStyle = "rgba(255,255,255,0.92)";
          ctx.font = "700 11px ui-monospace, Menlo, monospace";
          ctx.textAlign = "center";
          ctx.fillText(n.label.toUpperCase(), n.x, n.y - 14);
        } else if (near) {
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.font = "500 11px ui-monospace, Menlo, monospace";
          ctx.textAlign = "center";
          ctx.fillText(n.label, n.x, n.y - 10);
        }
      }

      if (!reduce) raf = requestAnimationFrame(frame);
    };

    frame();
    if (reduce) frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [height]);

  return (
    <div ref={wrapRef} className="relative w-full" style={{ height }}>
      <canvas ref={canvasRef} className="block touch-none" />
      <span className="pointer-events-none absolute bottom-3 right-4 hud-label text-[9px] text-white/30">
        ◉ HOVER TO PROBE NODES
      </span>
    </div>
  );
}
