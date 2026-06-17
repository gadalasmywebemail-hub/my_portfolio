import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { HoloCard } from "@/components/ui/HoloCard";

const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "University of Dayton",
    period: "Aug 2022 – May 2024",
    location: "GPA 3.78 · Dayton, OH",
  },
  {
    degree: "Bachelor of Technology in Information Technology",
    institution: "Jawaharlal Nehru Technological University Hyderabad",
    period: "Sep 2017 – May 2021",
    location: "Hyderabad, India",
  },
];

const certifications = [
  {
    name: "Oracle Certified Java Associate Developer",
    issuer: "Oracle · Jun 2024",
    badge: "☕",
  },
];

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle
          eyebrow="Knowledge Base"
          index="06"
          title="Credentials & Training"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Education */}
          <div>
            <h3 className="mb-4 hud-label text-[11px] text-neon-violet glow-violet">
              ◆ Academic Record
            </h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <Reveal key={edu.degree} delay={i * 90}>
                  <HoloCard glow="rgba(157,92,255,0.16)" className="p-5" tilt={5}>
                    <p className="mb-1 text-sm font-semibold leading-snug text-white">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-neon-cyan">{edu.institution}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-white/45">{edu.period}</span>
                      <span className="hud-label text-[9px] text-white/30">{edu.location}</span>
                    </div>
                  </HoloCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-4 hud-label text-[11px] text-neon-cyan glow-cyan">
              ◆ Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <Reveal key={cert.name} delay={i * 90}>
                  <HoloCard glow="rgba(45,226,230,0.16)" className="flex items-start gap-4 p-5" tilt={5}>
                    <span className="shrink-0 text-3xl" style={{ filter: "drop-shadow(0 0 10px rgba(45,226,230,0.5))" }}>
                      {cert.badge}
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-snug text-white">
                        {cert.name}
                      </p>
                      <p className="mt-1 text-sm text-neon-cyan">{cert.issuer}</p>
                    </div>
                  </HoloCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
