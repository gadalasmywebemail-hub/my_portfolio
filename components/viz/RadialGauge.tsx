"use client";

import { useEffect, useRef, useState } from "react";

interface RadialGaugeProps {
  label: string;
  value: number; // 0..100
  suffix?: string;
  color?: string;
  size?: number;
}

/**
 * Animated radial proficiency gauge: stroke sweeps + number counts up
 * when it scrolls into view.
 */
export function RadialGauge({
  label,
  value,
  suffix = "%",
  color = "#2de2e6",
  size = 132,
}: RadialGaugeProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [shown, setShown] = useState(0);
  const started = useRef(false);

  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const run = () => {
      if (started.current) return;
      started.current = true;
      if (reduce) {
        setShown(value);
        return;
      }
      const dur = 1400;
      let raf = 0;
      let start = 0;
      const step = (t: number) => {
        if (!start) start = t;
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(Math.round(eased * value));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  const offset = c - (shown / 100) * c;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
        <text
          x={size / 2}
          y={size / 2}
          dominantBaseline="central"
          textAnchor="middle"
          className="fill-white font-mono"
          style={{ fontSize: size * 0.2, fontWeight: 700 }}
        >
          {shown}
          {suffix}
        </text>
      </svg>
      <span className="hud-label text-[10px] text-white/55">{label}</span>
    </div>
  );
}
