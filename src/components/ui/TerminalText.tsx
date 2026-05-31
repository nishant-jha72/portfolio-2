"use client";

import { TypeAnimation } from "react-type-animation";

interface TerminalTextProps {
  lines: string[];
  typingSpeed?: number;
}

export default function TerminalText({
  lines,
  typingSpeed = 40,
}: TerminalTextProps) {
  const sequence: (string | number)[] = [];

  lines.forEach((line, index) => {
    sequence.push(line);
    sequence.push(typingSpeed * line.length);
    if (index < lines.length - 1) {
      sequence.push(500);
    }
  });

  sequence.push(999999999);

  return (
    <div className="font-mono text-sm leading-relaxed text-[var(--green)] md:text-base">
      <TypeAnimation
        sequence={sequence}
        wrapper="div"
        speed={50}
        cursor={true}
        repeat={0}
        style={{ whiteSpace: "pre-wrap" }}
      />
    </div>
  );
}
