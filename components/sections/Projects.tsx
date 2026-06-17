"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { HoloCard } from "@/components/ui/HoloCard";

function GitHubIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Mission Logs"
          index="04"
          title="Deployed Systems"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                delay: i * 0.1,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <HoloCard
                glow={
                  project.featured
                    ? "rgba(157,92,255,0.2)"
                    : "rgba(45,226,230,0.16)"
                }
                className="flex h-full flex-col gap-5 p-7"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] text-white/30">
                      SYS_{String(i + 1).padStart(3, "0")}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/40 transition-colors hover:text-neon-cyan"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <GitHubIcon />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/40 transition-colors hover:text-neon-cyan"
                        aria-label={`View ${project.title} live`}
                      >
                        <ExternalLinkIcon />
                      </a>
                    )}
                  </div>
                </div>

                {/* Single-line description */}
                <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-white/45">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                  {project.tags.map((tag, j) => (
                    <motion.span
                      key={tag}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white/70"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.04 + 0.3 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </HoloCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
