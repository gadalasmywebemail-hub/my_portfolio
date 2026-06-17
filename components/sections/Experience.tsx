"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { HoloCard } from "@/components/ui/HoloCard";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle
          eyebrow="Trajectory"
          index="05"
          title="Career Timeline"
        />

        <div className="relative">
          {/* Glowing spine */}
          <div
            aria-hidden
            className="absolute left-6 top-0 bottom-0 hidden w-px md:block"
            style={{
              background:
                "linear-gradient(to bottom, #2de2e6, #9d5cff 40%, rgba(157,92,255,0.1) 100%)",
            }}
          />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                className="relative md:pl-20"
                initial={{ opacity: 0, x: -30, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* Timeline node */}
                <span
                  className="absolute left-0 top-6 hidden h-12 w-12 items-center justify-center rounded-full md:flex"
                  style={{
                    background: exp.current
                      ? "rgba(45,226,230,0.1)"
                      : "rgba(255,255,255,0.03)",
                    border: `1px solid ${exp.current ? "rgba(45,226,230,0.5)" : "rgba(255,255,255,0.1)"}`,
                    boxShadow: exp.current
                      ? "0 0 24px rgba(45,226,230,0.4)"
                      : "none",
                  }}
                >
                  <span
                    className="font-display text-sm font-bold"
                    style={{
                      color: exp.current ? "#2de2e6" : "rgba(255,255,255,0.4)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>

                <HoloCard
                  glow={
                    exp.current
                      ? "rgba(45,226,230,0.18)"
                      : "rgba(157,92,255,0.14)"
                  }
                  className="p-6 sm:p-8"
                  tilt={3}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {exp.company}
                        </h3>
                        {exp.current && (
                          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-0.5">
                            <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-emerald-400" />
                            <span className="hud-label text-[9px] text-emerald-300">
                              CURRENT
                            </span>
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-neon-cyan">
                        {exp.role}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <div className="font-mono text-sm text-white/60">
                        {exp.period}
                      </div>
                      <div className="hud-label text-[9px] text-white/30">
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Single highlight line */}
                  <div className="mt-4 border-t border-white/5 pt-4">
                    <p className="font-mono text-sm text-white/45">
                      {exp.highlight}
                    </p>
                  </div>
                </HoloCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
