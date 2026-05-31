"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import TimelineItem from "@/components/ui/TimelineItem";
import DNAHelix from "@/components/three/DNAHelix";
import { experience } from "@/lib/data";
import { staggerContainer, defaultViewport } from "@/lib/animations";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-[clamp(5rem,8vw,8rem)]"
    >
      <DNAHelix className="pointer-events-none absolute inset-0 z-0 opacity-20" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <SectionHeading overline="> EXPERIENCE" title="Work Journey" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative"
        >
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-[var(--cyan)] via-[var(--cyan-dim)] to-transparent md:block" />

          {experience.map((exp, i) => (
            <TimelineItem
              key={exp.company}
              data={exp}
              side={i % 2 === 0 ? "left" : "right"}
              isLast={i === experience.length - 1}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
