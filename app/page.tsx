import { Universe } from "@/components/three/Universe";
import { Cursor } from "@/components/ui/Cursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Architecture } from "@/components/sections/Architecture";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/* WebGL universe + custom cursor live behind everything */}
      <Universe />
      <Cursor />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        {/* Content sits on a soft veil so the particle field reads as depth, not noise */}
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(4,6,15,0.55) 9%, rgba(4,6,15,0.6) 50%, rgba(4,6,15,0.55) 91%, transparent 100%)",
            }}
          />
          <About />
          <Architecture />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
