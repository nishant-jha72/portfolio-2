"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { GlowColor } from "@/types";

interface SkillBarProps {
  name: string;
  level: number;
  color?: GlowColor;
}

export default function SkillBar({
  name,
  level,
  color = "cyan",
}: SkillBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>();

  useEffect(() => {
    if (!isIntersecting || !barRef.current) return;

    gsap.fromTo(
      barRef.current,
      { width: "0%" },
      { width: `${level}%`, duration: 1.2, ease: "power2.out" }
    );
  }, [isIntersecting, level]);

  const gradientClass =
    color === "purple"
      ? "from-[var(--purple)] to-[var(--cyan)]"
      : color === "orange"
        ? "from-[var(--orange)] to-[var(--purple)]"
        : "from-[var(--cyan)] to-[var(--purple)]";

  return (
    <div ref={ref} className="mb-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-sm text-[var(--white)]">{name}</span>
        <span className="font-mono text-xs text-[var(--cyan)]">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--glass)]">
        <div
          ref={barRef}
          className={`h-full rounded-full bg-gradient-to-r ${gradientClass}`}
          style={{ width: "0%" }}
        />
      </div>
    </div>
  );
}
