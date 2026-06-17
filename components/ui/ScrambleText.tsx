"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/\\<>*+=";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** ms between resolving each character */
  speed?: number;
  /** start only when scrolled into view */
  startOnView?: boolean;
  delay?: number;
}

/**
 * Decodes text from random glyphs to its final value — a "terminal decrypt".
 * Deterministic glyph pick (index-based) so SSR and first client paint agree.
 */
export function ScrambleText({
  text,
  className,
  speed = 28,
  startOnView = true,
  delay = 0,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      let frame = 0;
      const total = text.length;
      const id = setInterval(() => {
        frame++;
        const revealed = Math.floor(frame / 2);
        let out = "";
        for (let i = 0; i < total; i++) {
          const ch = text[i];
          if (ch === " ") out += " ";
          else if (i < revealed) out += ch;
          else out += GLYPHS[(i * 7 + frame * 3) % GLYPHS.length];
        }
        setDisplay(out);
        if (revealed >= total) {
          setDisplay(text);
          clearInterval(id);
        }
      }, speed);
    };

    if (!startOnView) {
      const t = setTimeout(run, delay);
      return () => clearTimeout(t);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(run, delay);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text, speed, startOnView, delay]);

  return (
    <span ref={ref} className={cn("font-mono", className)}>
      {display}
    </span>
  );
}
