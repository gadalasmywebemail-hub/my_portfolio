"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { HoloCard } from "@/components/ui/HoloCard";
import { ArchitectureDiagram } from "@/components/viz/ArchitectureDiagram";

const captions = [
  { k: "01", t: "Secure by default", d: "JWT & OAuth 2.0 on every route" },
  { k: "02", t: "Resilient services", d: "Spring Boot & Kafka event-driven core" },
  { k: "03", t: "Cloud-native", d: "Deployed across AWS EKS / ECS / Fargate" },
];

export function Architecture() {
  return (
    <section id="architecture" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="System Blueprint"
          index="02"
          title="How a request flows"
          subtitle="Watch a request travel the stack in real time."
        />

        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <HoloCard glow="rgba(157,92,255,0.18)" className="scanlines p-6 sm:p-8" tilt={3}>
            <ArchitectureDiagram />
          </HoloCard>
        </motion.div>

        <motion.div
          className="mt-8 grid gap-4 sm:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {captions.map((c) => (
            <motion.div
              key={c.k}
              className="glass rounded-xl p-5"
              variants={{
                hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              <div className="mb-2 font-mono text-[11px] text-neon-cyan">{`// ${c.k}`}</div>
              <p className="font-display text-sm font-semibold text-white">{c.t}</p>
              <p className="mt-1 text-xs text-white/45">{c.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
