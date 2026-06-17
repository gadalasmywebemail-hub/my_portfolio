"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Counter } from "@/components/ui/Counter";
import { RadialGauge } from "@/components/viz/RadialGauge";

const stats = [
  { value: 5, suffix: "+", label: "YEARS EXPERIENCE", color: "#2de2e6" },
  { value: 30, suffix: "+", label: "TECHNOLOGIES", color: "#4d7cff" },
  { value: 10, suffix: "+", label: "PROJECTS SHIPPED", color: "#9d5cff" },
  { value: 2, suffix: "", label: "DEGREES", color: "#ff3df0" },
];

const gauges = [
  { label: "Java / Spring", value: 95, color: "#2de2e6" },
  { label: "Backend / APIs", value: 92, color: "#4d7cff" },
  { label: "React / Angular", value: 85, color: "#9d5cff" },
  { label: "Cloud / DevOps", value: 82, color: "#ff3df0" },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Operator Profile"
          index="01"
          title="Signal Strength"
        />

        {/* Stats counters */}
        <motion.div
          className="mb-20 grid grid-cols-2 gap-8 md:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {stats.map((s) => (
            <Counter
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              color={s.color}
            />
          ))}
        </motion.div>

        {/* Radial gauges */}
        <motion.div
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {gauges.map((g) => (
            <motion.div
              key={g.label}
              variants={{
                hidden: { opacity: 0, scale: 0.7, filter: "blur(8px)" },
                visible: {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: { type: "spring", damping: 20, stiffness: 100 },
                },
              }}
            >
              <RadialGauge label={g.label} value={g.value} color={g.color} size={150} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
