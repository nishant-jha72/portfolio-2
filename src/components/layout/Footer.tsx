import { Mail, Code2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { personal } from "@/lib/data";

const socialLinks = [
  { icon: GitHubIcon, href: personal.github, label: "GitHub" },
  { icon: LinkedInIcon, href: personal.linkedin, label: "LinkedIn" },
  { icon: Code2, href: personal.leetcode, label: "LeetCode" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--glass-border)] bg-[var(--bg-secondary)] py-12">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--cyan)] font-display text-lg font-black text-[var(--cyan)]">
            NJ
          </span>
          <span className="font-display text-xl font-bold text-[var(--white)]">
            Nishant Jha
          </span>
        </div>

        <p className="mb-6 font-mono text-sm text-[var(--white-dim)]">
          Full-Stack Developer · MERN · AI/ML · Enterprise Integration
        </p>

        <div className="mb-8 flex items-center justify-center gap-4">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--white-dim)] transition-all hover:border-[var(--cyan)] hover:text-[var(--cyan)] hover:shadow-[var(--glow-cyan)]"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>

        <p className="font-mono text-xs text-[var(--white-dim)]">
          © 2026 Nishant Jha · Built with Next.js & Three.js
        </p>
      </div>
    </footer>
  );
}
