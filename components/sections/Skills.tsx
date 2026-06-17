"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { HoloCard } from "@/components/ui/HoloCard";
import { SkillCircuit } from "@/components/viz/SkillCircuit";

const PALETTE = ["#2de2e6", "#4d7cff", "#9d5cff", "#ff3df0", "#ff5d8f", "#5cffd6"];

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="System Board"
          index="03"
          title="The stack, on one board"
          subtitle="Every technology I run, soldered into a single live system — hover a chip to trace its current."
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <HoloCard glow="rgba(45,226,230,0.16)" className="overflow-hidden p-2 sm:p-4" tilt={2}>
            <SkillCircuit />
          </HoloCard>
        </motion.div>

        {/* Full tech stack grid */}
        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {skillCategories.map((cat, ci) => {
            const color = PALETTE[ci % PALETTE.length];
            return (
              <motion.div
                key={cat.category}
                className="group glass relative rounded-xl p-5 transition-colors"
                style={{ borderColor: `${color}20` }}
                variants={{
                  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
                  },
                }}
              >
                {/* IC pin row */}
                <div className="absolute -top-px left-6 right-6 flex justify-between">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <span
                      key={j}
                      className="h-[3px] w-2 rounded-b-sm"
                      style={{ background: `${color}55` }}
                    />
                  ))}
                </div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                    />
                    <span
                      className="hud-label text-[10px] font-semibold"
                      style={{ color }}
                    >
                      {cat.category}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-white/25">
                    U{String(ci + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border px-2.5 py-1 font-mono text-[11px] text-white/70 transition-colors hover:text-white"
                      style={{
                        borderColor: `${color}25`,
                        background: `${color}08`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
