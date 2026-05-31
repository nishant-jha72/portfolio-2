import clsx from "clsx";
import Image from "next/image";

type ProfileAvatarSize = "sm" | "md" | "lg" | "xl";

interface ProfileAvatarProps {
  size?: ProfileAvatarSize;
  className?: string;
  showStatus?: boolean;
  priority?: boolean;
}

const sizeMap: Record<ProfileAvatarSize, { container: string; image: number }> = {
  sm: { container: "h-24 w-24", image: 96 },
  md: { container: "h-36 w-36", image: 144 },
  lg: { container: "h-44 w-44 md:h-48 md:w-48", image: 192 },
  xl: { container: "h-44 w-44 sm:h-52 sm:w-52 md:h-64 md:w-64", image: 256 },
};

export default function ProfileAvatar({
  size = "lg",
  className,
  showStatus = true,
  priority = false,
}: ProfileAvatarProps) {
  const { container, image } = sizeMap[size];

  return (
    <div className={clsx("relative mx-auto", container, className)}>
      <div
        className="absolute -inset-[3px] rounded-full bg-gradient-to-r from-[var(--cyan)] via-[var(--purple)] to-[var(--cyan)] opacity-80 profile-ring"
        aria-hidden="true"
      />
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] opacity-20 blur-md" />

      <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[var(--glass-border)] bg-[var(--bg-secondary)] shadow-[var(--glow-cyan)]">
        <Image
          src="/profile.jpg"
          alt="Nishant Jha — Full-Stack Developer"
          width={image}
          height={image}
          priority={priority}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {showStatus && (
        <span
          className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--green)] shadow-[0_0_12px_rgba(16,240,122,0.6)] md:bottom-2 md:right-2 md:h-5 md:w-5"
          title="Available for opportunities"
        />
      )}
    </div>
  );
}
