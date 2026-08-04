"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TICKER = [
  "JAVA", "PYTHON", "GO", "SPRING BOOT", "REACT", "NEXT.JS", "GRAPHQL",
  "KAFKA", "DOCKER", "KUBERNETES", "POSTGRESQL", "AWS", "AZURE", "GCP",
];

function Readout() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.15 + 0.8, duration: 0.8, ease },
  }),
};

const hudSlide = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2 + 1.8, duration: 0.7, ease },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden scanlines noise"
    >
      {/* Corner HUD frame */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-5 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
      >
        <span className="absolute left-0 top-0 h-10 w-10 border-l-2 border-t-2 border-neon-cyan/40" />
        <span className="absolute right-0 top-0 h-10 w-10 border-r-2 border-t-2 border-neon-cyan/40" />
        <span className="absolute bottom-0 left-0 h-10 w-10 border-b-2 border-l-2 border-neon-magenta/40" />
        <span className="absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-neon-magenta/40" />
      </motion.div>

      {/* Floating telemetry — top left */}
      <motion.div
        className="absolute left-6 top-24 hidden animate-float-slow flex-col gap-1 lg:flex"
        variants={hudSlide}
        initial="hidden"
        animate="visible"
        custom={0}
      >
        <div className="glass rounded-xl px-4 py-3">
          <p className="hud-label text-[9px] text-neon-cyan">SYSTEM TIME</p>
          <p className="font-mono text-sm text-white/80">
            <Readout />
          </p>
        </div>
      </motion.div>

      {/* Floating telemetry — bottom right */}
      <motion.div
        className="absolute bottom-28 right-6 hidden animate-float flex-col gap-1 lg:flex"
        variants={hudSlide}
        initial="hidden"
        animate="visible"
        custom={1}
      >
        <div className="glass rounded-xl px-4 py-3 text-right">
          <p className="hud-label text-[9px] text-neon-magenta">LOCATION</p>
          <p className="font-mono text-sm text-white/80">USA · 40.7°N</p>
          <p className="hud-label mt-1 text-[9px] text-neon-cyan">STATUS</p>
          <p className="font-mono text-sm text-emerald-300">DEPLOYABLE</p>
        </div>
      </motion.div>

      {/* Core content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Status badge */}
        <motion.div
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="hud-label text-[10px] text-white/70">
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </motion.div>

        {/* Name — staggered letter animation */}
        <h1
          className="text-6xl font-bold leading-[0.95] tracking-tight sm:text-8xl md:text-9xl"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          <motion.span
            className="block"
            style={{
              backgroundImage: "linear-gradient(180deg, #ffffff 0%, #dfe6f2 42%, #9aa7c4 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.4)) drop-shadow(0 0 26px rgba(160,180,220,0.25))",
            }}
            initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.95 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{ delay: 0.2, duration: 1, ease }}
          >
            SRIKANTH
          </motion.span>
          <motion.span
            className="block"
            style={{
              backgroundImage: "linear-gradient(180deg, #ffffff 0%, #dfe6f2 42%, #9aa7c4 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.4)) drop-shadow(0 0 26px rgba(160,180,220,0.25))",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease }}
          >
            GADALA
          </motion.span>
        </h1>

        {/* Role line */}
        <motion.div
          className="mt-6 flex items-center justify-center gap-3"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <motion.span
            className="h-px bg-neon-cyan/60"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          />
          <span className="hud-label text-sm text-neon-cyan glow-cyan sm:text-base">
            SOFTWARE ENGINEER · FULL STACK
          </span>
          <motion.span
            className="h-px bg-neon-cyan/60"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          />
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          <a
            href="#projects"
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 text-sm font-semibold text-white sm:w-auto"
            style={{ background: "linear-gradient(120deg,#2de2e6,#9d5cff,#ff3df0)", backgroundSize: "200% auto" }}
          >
            <span className="absolute inset-0 z-0 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: "linear-gradient(120deg,#ff3df0,#9d5cff,#2de2e6)" }} />
            <span className="relative z-10 hud-label text-[12px]">EXPLORE UNIVERSE</span>
            <svg className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-white/80 backdrop-blur-md transition-colors hover:border-neon-cyan/60 hover:text-neon-cyan sm:w-auto"
          >
            <span className="hud-label text-[12px]">ESTABLISH CONTACT</span>
          </a>
        </motion.div>
      </div>

      {/* Tech ticker */}
      <motion.div
        className="absolute bottom-0 left-0 w-full overflow-hidden border-y border-white/5 bg-black/20 py-3 backdrop-blur-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <div className="flex w-max" style={{ animation: "ticker 28s linear infinite" }}>
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="mx-6 hud-label text-[11px] text-white/30">
              {t} <span className="ml-12 text-neon-cyan/40">/</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/30 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="hud-label text-[9px]">SCROLL</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-neon-cyan" />
        </span>
      </motion.div>
    </section>
  );
}
