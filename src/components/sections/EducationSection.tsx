"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { education } from "@/lib/data";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";
import type { GlowColor } from "@/types";

const accentColors: GlowColor[] = ["cyan", "purple", "orange"];

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-[clamp(5rem,8vw,8rem)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading overline="> EDUCATION" title="Academic Background" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {education.map((edu, index) => {
            const glowColor = accentColors[index % accentColors.length];
            const borderClass =
              glowColor === "cyan"
                ? "border-l-[var(--cyan)]"
                : glowColor === "purple"
                  ? "border-l-[var(--purple)]"
                  : "border-l-[var(--orange)]";

            return (
              <motion.div
                key={edu.degree}
                variants={fadeUp}
                className={clsx(index === 0 && "md:col-span-2 lg:col-span-1")}
              >
                <GlassCard
                  glowColor={glowColor}
                  className={clsx("h-full border-l-4 p-6", borderClass)}
                >
                  <h3 className="font-display text-xl font-bold text-[var(--white)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 font-mono text-sm text-[var(--cyan)]">
                    {edu.institution}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--white-dim)]">
                    {edu.duration} · {edu.location}
                  </p>
                  <p className="mt-3 font-display text-lg font-bold text-[var(--green)]">
                    {edu.score}
                  </p>

                  {edu.courses.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.courses.map((course) => (
                        <span
                          key={course}
                          className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1 font-mono text-xs text-[var(--white-dim)]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
