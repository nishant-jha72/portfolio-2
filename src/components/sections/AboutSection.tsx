"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import TerminalText from "@/components/ui/TerminalText";
import NeonButton from "@/components/ui/NeonButton";
import GlassCard from "@/components/ui/GlassCard";
import ProfileAvatar from "@/components/ui/ProfileAvatar";
import { personal, aboutStats, terminalLines } from "@/lib/data";
import { fadeLeft, fadeRight, staggerContainer, defaultViewport } from "@/lib/animations";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-[clamp(5rem,8vw,8rem)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading overline="> ABOUT_ME" title="Who Am I?" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2"
        >
          <motion.div variants={fadeLeft} className="space-y-8">
            <GlassCard glowColor="cyan" className="p-6 md:p-8">
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
                <ProfileAvatar size="md" showStatus />
                <div className="text-center sm:text-left">
                  <h3 className="font-display text-2xl font-bold text-[var(--white)]">
                    {personal.name}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-[var(--cyan)]">
                    Full-Stack Developer
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--white-dim)]">
                    {personal.location}
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-[var(--green)]/15 px-3 py-1 font-mono text-xs text-[var(--green)]">
                    Open to opportunities
                  </span>
                </div>
              </div>
            </GlassCard>

            <p className="text-lg leading-relaxed text-[var(--white-dim)]">
              I&apos;m a passionate Full-Stack Developer specializing in the MERN
              stack, MEAN Stack and Java development, with a strong foundation in data structures, algorithms, and
              system design. With 800+ LeetCode problems solved and a 1600+
              contest rating, I bring analytical problem-solving to every project
              I build.
            </p>
            <p className="text-lg leading-relaxed text-[var(--white-dim)]">
              Currently interning at TGH Software Solutions working with Dell
              Boomi and MuleSoft for enterprise API integration, while continuously
              exploring AI/ML through projects involving Gemini API, RAG, and
              OpenCV. I love building scalable applications that solve real-world
              problems.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {aboutStats.map((stat) => (
                <GlassCard key={stat.label} glowColor="cyan" className="p-4 text-center">
                  <p className="font-display text-2xl font-black text-[var(--cyan)]">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--white-dim)]">
                    {stat.label}
                  </p>
                </GlassCard>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <NeonButton href="#contact" variant="filled">
                Get In Touch
              </NeonButton>
              <NeonButton
                href="/resume.pdf"
                download="Nishant_Jha_Resume.pdf"
                variant="ghost"
                color="cyan"
              >
                Download CV
              </NeonButton>
            </div>
          </motion.div>

          <motion.div variants={fadeRight}>
            <GlassCard glowColor="purple" className="overflow-hidden lg:sticky lg:top-24">
              <div className="flex items-center gap-2 border-b border-[var(--glass-border)] bg-[var(--bg-secondary)] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-2 font-mono text-xs text-[var(--white-dim)]">
                  nishant@portfolio ~ $
                </span>
              </div>
              <div className="min-h-[280px] bg-black/80 p-6">
                <TerminalText lines={terminalLines} typingSpeed={30} />
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
