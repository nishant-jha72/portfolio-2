"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { achievements, leetcodeStats } from "@/lib/data";
import CountUpText from "@/components/ui/CountUpText";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";

function AchievementCard({
  icon,
  title,
  desc,
  index,
}: {
  icon: string;
  title: string;
  desc: string;
  index: number;
}) {
  const isLeetCode = title.includes("LeetCode");

  return (
    <GlassCard
      glowColor={index % 2 === 0 ? "cyan" : "purple"}
      className="group p-8 text-center transition-all duration-300 hover:shadow-[var(--glow-cyan)]"
    >
      <span className="text-5xl">{icon}</span>
      <h3 className="mt-4 font-display text-xl font-bold text-[var(--white)]">
        {isLeetCode ? (
          <>
            LeetCode <CountUpText end={800} suffix="+ 🔥" />
          </>
        ) : (
          title
        )}
      </h3>
      <p className="mt-3 text-sm text-[var(--white-dim)]">{desc}</p>
    </GlassCard>
  );
}

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-[var(--bg-secondary)] py-[clamp(5rem,8vw,8rem)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading overline="> ACHIEVEMENTS" title="Highlights & Milestones" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {achievements.map((achievement, index) => (
            <motion.div key={achievement.title} variants={fadeUp}>
              <AchievementCard
                icon={achievement.icon}
                title={achievement.title}
                desc={achievement.desc}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {leetcodeStats.map((stat) => (
            <GlassCard
              key={stat.label}
              glowColor="cyan"
              className="p-6 text-center"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--white-dim)]">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-3xl font-black text-[var(--cyan)]">
                {stat.value}
              </p>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
