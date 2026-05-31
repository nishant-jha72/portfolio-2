"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Mail, Code2, ChevronDown } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import ParticleField from "@/components/three/ParticleField";
import FloatingCube from "@/components/three/FloatingCube";
import NeonButton from "@/components/ui/NeonButton";
import ProfileAvatar from "@/components/ui/ProfileAvatar";
import { personal, heroStats } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/animations";

const socialLinks = [
  { icon: GitHubIcon, href: personal.github, label: "GitHub" },
  { icon: LinkedInIcon, href: personal.linkedin, label: "LinkedIn" },
  { icon: Code2, href: personal.leetcode, label: "LeetCode" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

export default function HeroSection() {
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    const skipLoader = sessionStorage.getItem("portfolio-loaded");
    const delay = skipLoader ? 50 : 1700;
    const timer = setTimeout(() => setContentReady(true), delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <ParticleField className="absolute inset-0 z-0" />
      <FloatingCube className="absolute inset-0 z-[1] pointer-events-none" />

      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[var(--bg-primary)]/30 to-[var(--bg-primary)]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={contentReady ? "visible" : "hidden"}
        className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center"
      >
        <motion.div variants={fadeUp} className="mb-8 flex justify-center">
          <ProfileAvatar size="xl" priority showStatus />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-mono text-sm text-[var(--green)] md:text-base"
        >
          &gt; Hello World, I&apos;m
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-4 font-display text-[clamp(3rem,8vw,8rem)] font-black leading-none tracking-tight"
        >
          <span className="bg-gradient-to-r from-[var(--white)] to-[var(--cyan)] bg-clip-text text-transparent">
            Nishant
          </span>{" "}
          <span className="bg-gradient-to-r from-[var(--purple)] to-[var(--cyan)] bg-clip-text text-transparent">
            Jha
          </span>
        </motion.h1>

        <motion.div variants={fadeUp} className="mt-6">
          <TypeAnimation
            sequence={[
              "Full-Stack Developer",
              2000,
              "MERN Stack Engineer",
              2000,
              "AI/ML Enthusiast",
              2000,
              "Problem Solver",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="font-mono text-xl text-[var(--cyan)] md:text-2xl"
            cursor={true}
          />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-lg text-[var(--white-dim)]"
        >
          {personal.summary}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-0"
        >
          {heroStats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              <div className="px-6 text-center">
                <p className="font-display text-3xl font-black text-[var(--cyan)] md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--white-dim)]">
                  {stat.label}
                </p>
              </div>
              {i < heroStats.length - 1 && (
                <div className="hidden h-12 w-px bg-[var(--glass-border)] md:block" />
              )}
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <NeonButton href="#projects" variant="filled">
            View My Work
          </NeonButton>
          <NeonButton
            href="/resume.pdf"
            download="Nishant_Jha_Resume.pdf"
            variant="ghost"
            color="cyan"
          >
            Download Resume
          </NeonButton>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {socialLinks.map(({ icon: Icon, href, label }) => {
            const isExternal = href.startsWith("http");
            return (
              <a
                key={label}
                href={href}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--white-dim)] transition-all hover:border-[var(--cyan)] hover:text-[var(--cyan)] hover:shadow-[var(--glow-cyan)]"
                data-cursor="link"
              >
                <Icon size={20} />
              </a>
            );
          })}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-[var(--white-dim)]">
          <span className="font-mono text-xs">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
