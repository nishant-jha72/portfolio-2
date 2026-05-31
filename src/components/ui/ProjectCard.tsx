"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import GlassCard from "./GlassCard";
import NeonButton from "./NeonButton";
import type { GlowColor, Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

const colorMap: Record<string, { glow: GlowColor; accent: string }> = {
  "--cyan": { glow: "cyan", accent: "border-t-[var(--cyan)]" },
  "--purple": { glow: "purple", accent: "border-t-[var(--purple)]" },
  "--orange": { glow: "orange", accent: "border-t-[var(--orange)]" },
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");

  const colors = colorMap[project.color] ?? colorMap["--cyan"];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: "transform 0.15s ease-out" }}
      className="h-full"
    >
      <GlassCard
        glowColor={colors.glow}
        className={clsx(
          "group flex h-full flex-col border-t-4 p-6 transition-[border-color,box-shadow] duration-300",
          colors.accent
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--white)]">
              {project.name}
            </h3>
            <p className="font-mono text-xs text-[var(--white-dim)]">
              {project.subtitle}
            </p>
          </div>
          <span
            className={clsx(
              "shrink-0 rounded-full px-3 py-1 font-mono text-xs font-bold",
              project.status === "live"
                ? "bg-[var(--green)]/20 text-[var(--green)]"
                : "bg-[var(--orange)]/20 text-[var(--orange)]"
            )}
          >
            {project.status === "live" ? "LIVE" : "IN-PROGRESS"}
          </span>
        </div>

        <p className="mb-4 flex-1 text-sm text-[var(--white-dim)]">
          {project.description}
        </p>

        <ul className="mb-4 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight.slice(0, 30)}
              className="flex gap-2 text-sm text-[var(--white-dim)]"
            >
              <span className="text-[var(--cyan)]">▸</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--cyan)]/20 bg-[var(--cyan)]/10 px-3 py-1 font-mono text-xs text-[var(--cyan)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-3">
          <NeonButton
            href={project.githubUrl}
            external
            variant="ghost"
            color="cyan"
            className="px-4 py-2 text-xs"
          >
            <GitHubIcon size={16} />
            GitHub
          </NeonButton>
          {project.liveUrl && (
            <NeonButton
              href={project.liveUrl}
              external
              variant="filled"
              className="px-4 py-2 text-xs"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </NeonButton>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
