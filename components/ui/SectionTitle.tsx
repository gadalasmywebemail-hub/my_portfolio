import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionTitleProps {
  eyebrow?: string;
  index?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  eyebrow,
  index,
  title,
  subtitle,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <Reveal
      className={cn("mb-14", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3 text-[11px] hud-label text-neon-cyan",
            align === "center" && "justify-center"
          )}
        >
          {index && <span className="text-white/30">{index}</span>}
          <span className="h-px w-8 bg-neon-cyan/60" />
          <span className="glow-cyan">{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
