import clsx from "clsx";

interface SectionHeadingProps {
  overline: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  overline,
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <div className={clsx("mb-12 md:mb-16", className)}>
      <p className="font-mono text-sm tracking-widest text-[var(--cyan)]">
        {overline}
      </p>
      <div className="mt-2 h-px w-[60px] bg-[var(--cyan)]" />
      <h2 className="mt-4 font-display text-4xl font-black text-[var(--white)] md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-lg text-[var(--white-dim)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
