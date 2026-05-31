"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Code2, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import { personal } from "@/lib/data";
import { fadeLeft, fadeRight, staggerContainer, defaultViewport } from "@/lib/animations";

const socialCards = [
  {
    icon: GitHubIcon,
    label: "GitHub",
    handle: "Nishant-jha72",
    href: personal.github,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    handle: "Nishant-jha72",
    href: personal.linkedin,
  },
  {
    icon: Code2,
    label: "LeetCode",
    handle: "Nishant-jha72",
    href: personal.leetcode,
  },
  {
    icon: Mail,
    label: "Email",
    handle: personal.email,
    href: `mailto:${personal.email}`,
  },
];

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personal.email}?subject=${encodeURIComponent(formState.subject)}&body=${encodeURIComponent(`From: ${formState.name} (${formState.email})\n\n${formState.message}`)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="py-[clamp(5rem,8vw,8rem)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading overline="> GET_IN_TOUCH" title="Contact Me" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-12 lg:grid-cols-2"
        >
          <motion.div variants={fadeLeft}>
            <h3 className="font-display text-3xl font-black text-[var(--white)] md:text-4xl">
              Let&apos;s Build Something{" "}
              <span className="text-[var(--cyan)]">Amazing</span> Together
            </h3>
            <p className="mt-4 text-lg text-[var(--white-dim)]">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision. Feel free to reach out!
            </p>

            <div className="mt-8 space-y-4">
              <GlassCard glowColor="cyan" className="flex items-center gap-4 p-4">
                <Mail className="h-5 w-5 text-[var(--cyan)]" />
                <div>
                  <p className="font-mono text-xs text-[var(--white-dim)]">Email</p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-[var(--white)] hover:text-[var(--cyan)]"
                    data-cursor="link"
                  >
                    {personal.email}
                  </a>
                </div>
              </GlassCard>

              <GlassCard glowColor="purple" className="flex items-center gap-4 p-4">
                <Phone className="h-5 w-5 text-[var(--purple)]" />
                <div>
                  <p className="font-mono text-xs text-[var(--white-dim)]">Phone</p>
                  <p className="font-mono text-[var(--white)]">
                    {personal.phoneDisplay}
                  </p>
                </div>
              </GlassCard>

              <GlassCard glowColor="cyan" className="flex items-center gap-4 p-4">
                <MapPin className="h-5 w-5 text-[var(--cyan)]" />
                <div>
                  <p className="font-mono text-xs text-[var(--white-dim)]">Location</p>
                  <p className="text-[var(--white)]">{personal.location}</p>
                </div>
              </GlassCard>
            </div>
          </motion.div>

          <motion.div variants={fadeRight}>
            <GlassCard glowColor="purple" className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {(["name", "email", "subject"] as const).map((field) => (
                  <div key={field}>
                    <label
                      htmlFor={field}
                      className="mb-2 block font-mono text-xs uppercase tracking-widest text-[var(--white-dim)]"
                    >
                      {field}
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      id={field}
                      name={field}
                      required
                      value={formState[field]}
                      onChange={handleChange}
                      className="w-full border-b border-[var(--glass-border)] bg-transparent py-3 font-mono text-[var(--white)] outline-none transition-all focus:border-[var(--cyan)] focus:shadow-[0_2px_20px_rgba(0,245,255,0.15)]"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-xs uppercase tracking-widest text-[var(--white-dim)]"
                  >
                    message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full resize-none border-b border-[var(--glass-border)] bg-transparent py-3 font-mono text-[var(--white)] outline-none transition-all focus:border-[var(--cyan)] focus:shadow-[0_2px_20px_rgba(0,245,255,0.15)]"
                  />
                </div>

                <NeonButton type="submit" variant="filled" className="w-full">
                  {submitted ? "Opening Email Client..." : "Send Message"}
                </NeonButton>
              </form>
            </GlassCard>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {socialCards.map(({ icon: Icon, label, handle, href }) => {
                const isExternal = href.startsWith("http");
                const isMailto = href.startsWith("mailto:");

                return (
                  <a
                    key={label}
                    href={href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    {...(isMailto ? {} : {})}
                    className="group"
                    data-cursor="link"
                  >
                    <GlassCard
                      glowColor="cyan"
                      className="flex items-center gap-3 p-4 transition-all group-hover:shadow-[var(--glow-cyan)]"
                    >
                      <Icon className="h-5 w-5 text-[var(--cyan)]" />
                      <div>
                        <p className="font-mono text-xs text-[var(--white-dim)]">
                          {label}
                        </p>
                        <p className="truncate text-sm text-[var(--white)]">
                          {handle}
                        </p>
                      </div>
                    </GlassCard>
                  </a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
