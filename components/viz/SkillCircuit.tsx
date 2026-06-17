"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories } from "@/data/skills";

/* Distinct neon channel per category — stays inside the NEXUS palette. */
const COLORS = ["#2de2e6", "#4d7cff", "#9d5cff", "#ff3df0", "#ff5d8f", "#5cffd6"];

/* ───────────────────────── fixed logical board space ─────────────────────────
   Everything (canvas traces + DOM chips) is authored in a 1000×600 grid and
   scaled to the container, so the two layers stay pixel-aligned at any width. */
const LW = 1000;
const LH = 600;
const CW = 188; // chip width
const CH = 92; // chip height

interface Chip {
  i: number;
  label: string;
  skills: string[];
  color: string;
  cx: number;
  cy: number;
  side: "L" | "R";
  corners: number[][]; // trace polyline: chip anchor → MCU pad
}

/* MCU geometry */
const MCU = { w: 210, h: 150, x: 500, y: 300 };
const PAD_Y = [250, 300, 350]; // three pads per side, top → bottom

function buildChips(): Chip[] {
  const slots: { cx: number; cy: number; side: "L" | "R" }[] = [
    { cx: 170, cy: 118, side: "L" },
    { cx: 170, cy: 300, side: "L" },
    { cx: 170, cy: 482, side: "L" },
    { cx: 830, cy: 118, side: "R" },
    { cx: 830, cy: 300, side: "R" },
    { cx: 830, cy: 482, side: "R" },
  ];

  return skillCategories.map((cat, i) => {
    const s = slots[i];
    const pad = PAD_Y[i % 3];
    let corners: number[][];
    if (s.side === "L") {
      const ax = s.cx + CW / 2; // anchor on chip's right edge
      const bus = 340;
      const mcu = MCU.x - MCU.w / 2; // 395
      corners =
        pad === s.cy
          ? [[ax, s.cy], [bus, s.cy], [mcu, s.cy]]
          : [[ax, s.cy], [bus, s.cy], [bus, pad], [mcu, pad]];
    } else {
      const ax = s.cx - CW / 2; // anchor on chip's left edge
      const bus = 660;
      const mcu = MCU.x + MCU.w / 2; // 605
      corners =
        pad === s.cy
          ? [[ax, s.cy], [bus, s.cy], [mcu, s.cy]]
          : [[ax, s.cy], [bus, s.cy], [bus, pad], [mcu, pad]];
    }
    return {
      i,
      label: cat.category,
      skills: cat.skills,
      color: COLORS[i % COLORS.length],
      cx: s.cx,
      cy: s.cy,
      side: s.side,
      corners,
    };
  });
}

/* ── polyline helpers ───────────────────────────────────────────────────── */
function chamfer(pts: number[][], r: number): number[][] {
  if (pts.length < 3) return pts;
  const out: number[][] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i];
    const a = pts[i - 1];
    const b = pts[i + 1];
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1;
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1;
    const da = Math.min(r, la / 2);
    const db = Math.min(r, lb / 2);
    out.push([p[0] + ((a[0] - p[0]) / la) * da, p[1] + ((a[1] - p[1]) / la) * da]);
    out.push([p[0] + ((b[0] - p[0]) / lb) * db, p[1] + ((b[1] - p[1]) / lb) * db]);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

interface Path {
  pts: number[][];
  segTotal: number[]; // cumulative length at start of each segment
  total: number;
}
function buildPath(corners: number[][]): Path {
  const pts = chamfer(corners, 14);
  const segTotal: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    segTotal.push(total);
    total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  }
  return { pts, segTotal, total };
}
function pointAt(p: Path, s: number): [number, number] {
  s = ((s % p.total) + p.total) % p.total;
  for (let i = p.pts.length - 2; i >= 0; i--) {
    if (s >= p.segTotal[i]) {
      const a = p.pts[i];
      const b = p.pts[i + 1];
      const segLen = (p.segTotal[i + 1] ?? p.total) - p.segTotal[i] || 1;
      const f = (s - p.segTotal[i]) / segLen;
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
  }
  return [p.pts[0][0], p.pts[0][1]];
}

function withAlpha(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

/* ── component ──────────────────────────────────────────────────────────── */
export function SkillCircuit() {
  const chips = useRef<Chip[]>(buildChips());
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<number>(-1); // read by the animation loop without restarting it
  const [hover, setHover] = useState<number>(-1);

  const setHovered = (i: number) => {
    hoverRef.current = i;
    setHover(i);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paths = chips.current.map((c) => buildPath(c.corners));

    // deterministic ambient circuitry (no Math.random in render → stable SSR/CSR)
    const dots: number[][] = [];
    for (let x = 40; x < LW; x += 26)
      for (let y = 40; y < LH; y += 26) dots.push([x, y]);
    const stubs: number[][][] = [
      [[60, 60], [60, 150], [120, 150]],
      [[940, 60], [940, 150], [880, 150]],
      [[60, 540], [60, 450], [130, 450]],
      [[940, 540], [940, 450], [870, 450]],
      [[500, 70], [500, 130]],
      [[500, 530], [500, 470]],
    ].map((c) => chamfer(c, 10));

    let pxW = 0;
    let pxH = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pxW = wrap.clientWidth;
      pxH = wrap.clientHeight;
      canvas.width = pxW * dpr;
      canvas.height = pxH * dpr;
      canvas.style.width = pxW + "px";
      canvas.style.height = pxH + "px";
      // map logical 1000×600 space → device pixels
      ctx.setTransform((pxW / LW) * dpr, 0, 0, (pxH / LH) * dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const strokePath = (pts: number[][]) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    };

    let raf = 0;
    const draw = (time: number) => {
      const hovered = hoverRef.current;
      ctx.clearRect(0, 0, LW, LH);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1 ── board substrate: faint grid pads
      ctx.fillStyle = "rgba(120,160,200,0.05)";
      for (const [x, y] of dots) {
        ctx.beginPath();
        ctx.arc(x, y, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2 ── ambient dead-end traces in the corners
      ctx.strokeStyle = "rgba(120,160,220,0.08)";
      ctx.lineWidth = 1.4;
      for (const s of stubs) {
        strokePath(s);
        const end = s[s.length - 1];
        ctx.beginPath();
        ctx.fillStyle = "rgba(120,160,220,0.12)";
        ctx.arc(end[0], end[1], 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3 ── signal traces (chip → MCU)
      chips.current.forEach((c, i) => {
        const p = paths[i];
        const active = hovered === i;
        // outer dim rail
        ctx.strokeStyle = withAlpha(c.color, active ? 0.4 : 0.16);
        ctx.lineWidth = active ? 3.2 : 2.2;
        strokePath(p.pts);
        // bright inner core
        ctx.strokeStyle = withAlpha(c.color, active ? 0.9 : 0.32);
        ctx.lineWidth = active ? 1.3 : 0.9;
        strokePath(p.pts);

        // vias at each bend
        ctx.fillStyle = "#080b18";
        ctx.strokeStyle = withAlpha(c.color, active ? 0.85 : 0.4);
        ctx.lineWidth = 1.4;
        for (let k = 1; k < c.corners.length - 1; k++) {
          ctx.beginPath();
          ctx.arc(c.corners[k][0], c.corners[k][1], 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        // solder pad where the trace meets the MCU
        const pad = p.pts[p.pts.length - 1];
        ctx.fillStyle = withAlpha(c.color, active ? 1 : 0.7);
        ctx.fillRect(
          pad[0] - (c.side === "L" ? 0 : 7),
          pad[1] - 4,
          7,
          8
        );
      });

      // 4 ── current pulses (additive glow comets travelling toward the core)
      ctx.globalCompositeOperation = "lighter";
      chips.current.forEach((c, i) => {
        const p = paths[i];
        const active = hovered === i;
        const speed = active ? 230 : 115; // logical px / sec
        const pulses = active ? 3 : 2;
        const spacing = p.total / pulses;
        const base = ((time / 1000) * speed) % p.total;
        for (let n = 0; n < pulses; n++) {
          const head = base + n * spacing;
          // comet tail
          for (let t = 0; t < 7; t++) {
            const s = head - t * 5;
            if (s < 0) continue;
            const [x, y] = pointAt(p, s);
            const fade = 1 - t / 7;
            ctx.beginPath();
            ctx.fillStyle = withAlpha(c.color, fade * (active ? 0.9 : 0.55));
            ctx.arc(x, y, (active ? 2.6 : 1.9) * fade + 0.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    if (reduce) draw(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // % helpers for DOM placement in the same logical space
  const pct = (v: number, axis: "x" | "y") =>
    `${(v / (axis === "x" ? LW : LH)) * 100}%`;

  const activeChip = hover >= 0 ? chips.current[hover] : null;

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden rounded-lg aspect-[5/3]"
      style={{ containerType: "size" } as React.CSSProperties}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block" />

      {/* central MCU / system core */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: "50%", top: "50%", width: pct(MCU.w, "x"), height: pct(MCU.h, "y") }}
      >
        <div className="relative h-full w-full rounded-md border border-white/25 bg-[#070b18]/90 shadow-[0_0_40px_rgba(77,124,255,0.25)]">
          {/* heatsink hatch */}
          <div
            className="absolute inset-[10%] rounded-sm opacity-40"
            style={{
              background:
                "repeating-linear-gradient(45deg, rgba(120,160,255,0.18) 0 2px, transparent 2px 6px)",
            }}
          />
          {/* pin rows */}
          {[
            "left-0 top-0 h-full w-[3px] flex-col",
            "right-0 top-0 h-full w-[3px] flex-col",
            "top-0 left-0 w-full h-[3px]",
            "bottom-0 left-0 w-full h-[3px]",
          ].map((cls, k) => (
            <div key={k} className={`absolute ${cls} flex items-stretch justify-around gap-[2px] p-[3px]`}>
              {Array.from({ length: 7 }).map((_, j) => (
                <span key={j} className="flex-1 bg-amber-300/50" />
              ))}
            </div>
          ))}
          {/* moving scan line */}
          <motion.div
            className="absolute left-[10%] right-[10%] h-px bg-neon-cyan/60"
            style={{ boxShadow: "0 0 8px rgba(45,226,230,0.8)" }}
            animate={{ top: ["18%", "82%", "18%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-[3cqh] text-center">
            <span
              className="font-semibold tracking-wide text-white"
              style={{ fontFamily: "var(--font-inter)", fontSize: "clamp(9px,1.9cqw,20px)" }}
            >
              Srikanth Gadala
            </span>
            <span
              className="hud-label text-neon-cyan"
              style={{ fontSize: "clamp(6px,1.05cqw,12px)", letterSpacing: "0.28em" }}
            >
              Full Stack Engineer
            </span>
            <span
              className="flex items-center gap-[0.6em] font-mono text-emerald-300/80"
              style={{ fontSize: "clamp(6px,1cqw,11px)" }}
            >
              <span className="inline-block h-[0.5em] w-[0.5em] animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              ONLINE
            </span>
          </div>
        </div>
      </div>

      {/* category chips */}
      {chips.current.map((c) => (
        <div
          key={c.i}
          onPointerEnter={() => setHovered(c.i)}
          onPointerLeave={() => setHovered(-1)}
          className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          style={{
            left: pct(c.cx, "x"),
            top: pct(c.cy, "y"),
            width: pct(CW, "x"),
            height: pct(CH, "y"),
            zIndex: hover === c.i ? 30 : 10,
          }}
        >
          <div
            className="relative flex h-full w-full flex-col items-center justify-center rounded-md border bg-[#06091500]/0 backdrop-blur-sm transition-all duration-300"
            style={{
              borderColor: hover === c.i ? c.color : withAlpha(c.color, 0.35),
              background: hover === c.i ? withAlpha(c.color, 0.14) : "rgba(7,11,24,0.82)",
              boxShadow:
                hover === c.i
                  ? `0 0 26px ${withAlpha(c.color, 0.5)}, inset 0 0 18px ${withAlpha(c.color, 0.12)}`
                  : `inset 0 0 12px ${withAlpha(c.color, 0.06)}`,
              transform: hover === c.i ? "scale(1.05)" : "scale(1)",
            }}
          >
            {/* IC notch */}
            <span
              className="absolute left-1/2 top-0 h-[7px] w-[14px] -translate-x-1/2 rounded-b-full border-b border-white/20"
              style={{ background: "#070b18" }}
            />
            {/* connector pins on the MCU-facing edge */}
            <div
              className={`absolute top-1/2 -translate-y-1/2 flex flex-col justify-center gap-[3px] ${
                c.side === "L" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
              }`}
            >
              {Array.from({ length: 3 }).map((_, j) => (
                <span
                  key={j}
                  className="h-[2px] w-[7px] rounded-sm"
                  style={{ background: withAlpha(c.color, hover === c.i ? 0.9 : 0.5) }}
                />
              ))}
            </div>

            <span
              className="hud-label leading-none"
              style={{
                color: hover === c.i ? "#fff" : c.color,
                fontSize: "clamp(7px,1.25cqw,13px)",
                letterSpacing: "0.16em",
              }}
            >
              {c.label}
            </span>
            <span
              className="mt-[0.5em] flex items-center gap-[0.5em] font-mono text-white/40"
              style={{ fontSize: "clamp(6px,0.95cqw,11px)" }}
            >
              <span
                className="inline-block rounded-full"
                style={{
                  width: "0.5em",
                  height: "0.5em",
                  background: c.color,
                  boxShadow: `0 0 6px ${c.color}`,
                }}
              />
              {c.skills.length} modules
            </span>
          </div>
        </div>
      ))}

      {/* HUD readout strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-3 px-4 py-3">
        <span
          className="hud-label shrink-0 text-white/30"
          style={{ fontSize: "clamp(7px,0.85cqw,10px)" }}
        >
          ▶ INSPECT
        </span>
        <div className="h-px flex-1 bg-white/10" />
        <div className="min-h-[1.4em] max-w-[78%] text-right">
          <AnimatePresence mode="wait">
            {activeChip ? (
              <motion.span
                key={activeChip.i}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-white/75"
                style={{ fontSize: "clamp(7px,0.95cqw,12px)" }}
              >
                <span style={{ color: activeChip.color }}>{activeChip.label}:</span>{" "}
                {activeChip.skills.join(" · ")}
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-mono text-white/35"
                style={{ fontSize: "clamp(7px,0.9cqw,11px)" }}
              >
                hover a chip to trace its current
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
