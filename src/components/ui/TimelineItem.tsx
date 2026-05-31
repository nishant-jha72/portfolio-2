"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import type { Experience, GlowColor, TimelineSide } from "@/types";
import { fadeUp } from "@/lib/animations";

interface TimelineItemProps {
  data: Experience;
  side: TimelineSide;
  isLast?: boolean;
}

const colorMap: Record<string, GlowColor> = {
  "--cyan": "cyan",
  "--purple": "purple",
  "--orange": "orange",
};

export default function TimelineItem({
  data,
  side,
  isLast = false,
}: TimelineItemProps) {
  const glowColor = colorMap[data.color] ?? "cyan";

  return (
    <motion.div
      variants={fadeUp}
      className={clsx(
        "relative grid grid-cols-1 md:grid-cols-2 md:gap-8",
        side === "left" ? "md:[&>*:last-child]:col-start-2" : ""
      )}
    >
      <div
        className={clsx(
          "hidden md:block",
          side === "left" ? "md:col-start-2" : "md:col-start-1 md:row-start-1"
        )}
      />

      <div
        className={clsx(
          "relative pb-12 md:pb-16",
          side === "left" ? "md:col-start-1 md:row-start-1 md:text-right" : "md:col-start-2"
        )}
      >
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-[var(--cyan)] via-[var(--cyan-dim)] to-transparent md:block" />

        <div
          className={clsx(
            "absolute left-1/2 top-6 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[var(--cyan)] bg-[var(--bg-primary)] md:block",
            data.type === "current" && "animate-pulse shadow-[var(--glow-cyan)]"
          )}
        />

        <GlassCard glowColor={glowColor} className="relative p-6 md:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {data.type === "current" ? (
              <span className="rounded-full bg-[var(--green)]/20 px-3 py-1 font-mono text-xs font-bold text-[var(--green)]">
                CURRENT
              </span>
            ) : (
              <span className="rounded-full bg-[var(--cyan)]/20 px-3 py-1 font-mono text-xs font-bold text-[var(--cyan)]">
                COMPLETED
              </span>
            )}
          </div>

          <h3 className="font-display text-xl font-bold text-[var(--white)] md:text-2xl">
            {data.company}
          </h3>
          <p className="mt-1 font-mono text-[var(--cyan)]">{data.role}</p>
          <p className="mt-2 font-mono text-xs text-[var(--white-dim)]">
            {data.duration} · {data.location}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {data.skills.map((skill, i) => (
              <span
                key={skill}
                className={clsx(
                  "rounded-full px-3 py-1 font-mono text-xs",
                  i % 2 === 0
                    ? "border border-[var(--cyan)]/20 bg-[var(--cyan-dim)] text-[var(--cyan)]"
                    : "border border-[var(--purple)]/20 bg-[var(--purple-dim)] text-[var(--purple)]"
                )}
              >
                {skill}
              </span>
            ))}
          </div>

          <ul className="mt-4 space-y-2 text-left text-sm text-[var(--white-dim)]">
            {data.points.map((point) => (
              <li key={point.slice(0, 40)} className="flex gap-2">
                <span className="text-[var(--cyan)]">▸</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {!isLast && (
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--cyan)] to-transparent md:hidden" />
      )}
    </motion.div>
  );
}
