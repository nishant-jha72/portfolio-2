"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBar from "@/components/ui/SkillBar";
import GlassCard from "@/components/ui/GlassCard";
import TechSphere from "@/components/three/TechSphere";
import { skills, skillIcons } from "@/lib/data";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";
import type { GlowColor } from "@/types";

const categoryColors: GlowColor[] = [
  "cyan",
  "purple",
  "orange",
  "cyan",
  "purple",
  "orange",
  "cyan",
  "purple",
  "orange",
];

export default function SkillsSection() {
  const categories = Object.entries(skills);

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-[clamp(5rem,8vw,8rem)]"
    >
      <TechSphere className="pointer-events-none absolute right-0 top-1/2 z-0 h-[600px] w-[600px] -translate-y-1/2 opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          overline="> TECH_STACK"
          title="Skills & Technologies"
          subtitle="Technologies I work with daily"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2"
        >
          {categories.map(([category, categorySkills], index) => (
            <motion.div key={category} variants={fadeUp}>
              <GlassCard
                glowColor={categoryColors[index % categoryColors.length]}
                className="h-full p-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="text-2xl">
                    {skillIcons[category] ?? "⚡"}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--white)]">
                    {category}
                  </h3>
                </div>
                {categorySkills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={i % 2 === 0 ? "cyan" : "purple"}
                  />
                ))}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
