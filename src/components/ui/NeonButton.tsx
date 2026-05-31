import clsx from "clsx";
import Link from "next/link";
import type { ButtonColor, ButtonVariant } from "@/types";
import { isExternalHref, isHashHref } from "@/lib/links";

interface NeonButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  color?: ButtonColor;
  href?: string;
  download?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  dataCursor?: string;
  external?: boolean;
}

export default function NeonButton({
  children,
  variant = "filled",
  color = "cyan",
  href,
  download,
  onClick,
  className,
  type = "button",
  dataCursor = "link",
  external,
}: NeonButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors duration-300";

  const variantClasses =
    variant === "filled"
      ? "bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] text-black"
      : clsx(
          "border bg-transparent hover:bg-white/5",
          color === "cyan"
            ? "border-[var(--cyan)] text-[var(--cyan)]"
            : "border-[var(--purple)] text-[var(--purple)]"
        );

  const combined = clsx(baseClasses, variantClasses, className);

  if (href) {
    const openInNewTab = external ?? isExternalHref(href);

    if (download) {
      return (
        <a
          href={href}
          download={download}
          className={combined}
          data-cursor={dataCursor}
        >
          {children}
        </a>
      );
    }

    if (openInNewTab) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combined}
          data-cursor={dataCursor}
        >
          {children}
        </a>
      );
    }

    if (isHashHref(href)) {
      return (
        <a href={href} className={combined} data-cursor={dataCursor}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combined} data-cursor={dataCursor}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combined}
      data-cursor={dataCursor}
    >
      {children}
    </button>
  );
}
