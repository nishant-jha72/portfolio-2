import clsx from "clsx";
import type { GlowColor } from "@/types";

interface GlassCardProps {
  children: React.ReactNode;
  glowColor?: GlowColor;
  className?: string;
}

const glowMap: Record<GlowColor, string> = {
  cyan: "hover:border-[var(--cyan)] hover:shadow-[var(--glow-cyan)]",
  purple: "hover:border-[var(--purple)] hover:shadow-[var(--glow-purple)]",
  orange: "hover:border-[var(--orange)] hover:shadow-[0_0_40px_rgba(255,107,53,0.3)]",
};

export default function GlassCard({
  children,
  glowColor = "cyan",
  className,
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-card)] transition-all duration-300",
        glowMap[glowColor],
        className
      )}
    >
      {children}
    </div>
  );
}
