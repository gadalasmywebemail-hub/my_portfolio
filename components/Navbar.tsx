"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Profile", href: "#about", id: "01" },
  { label: "Blueprint", href: "#architecture", id: "02" },
  { label: "Network", href: "#skills", id: "03" },
  { label: "Missions", href: "#projects", id: "04" },
  { label: "Timeline", href: "#experience", id: "05" },
  { label: "Records", href: "#education", id: "06" },
  { label: "Contact", href: "#contact", id: "07" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/5 bg-black/50 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      {/* Scroll progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] origin-left"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #2de2e6, #9d5cff, #ff3df0)",
          boxShadow: "0 0 12px rgba(45,226,230,0.5)",
        }}
      />

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-2"
          aria-label="Home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-neon-cyan/40 font-display text-sm font-bold text-neon-cyan transition-colors group-hover:bg-neon-cyan/10">
            S
          </span>
          <span className="hud-label text-[11px] text-white/70 group-hover:text-white">
            GADALA<span className="text-neon-cyan">_OS</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex items-center gap-1.5 text-xs text-white/50 transition-colors hover:text-white"
              >
                <span className="font-mono text-[9px] text-neon-cyan/50 group-hover:text-neon-cyan">
                  {link.id}
                </span>
                <span className="hud-label text-[10px]">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-lg border border-neon-cyan/40 bg-neon-cyan/5 px-4 py-2 hud-label text-[10px] text-neon-cyan transition-colors hover:bg-neon-cyan/15 md:inline-flex"
        >
          <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-neon-cyan" />
          HIRE ME
        </a>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          className="border-t border-white/5 bg-black/80 backdrop-blur-xl md:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ul className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex items-center gap-2 py-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <span className="font-mono text-[10px] text-neon-cyan/50">{link.id}</span>
                  <span className="hud-label text-xs">{link.label}</span>
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="inline-flex rounded-lg border border-neon-cyan/40 bg-neon-cyan/5 px-4 py-2 hud-label text-[10px] text-neon-cyan"
              >
                HIRE ME
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  );
}
