"use client";

import { useCountUp } from "@/hooks/useCountUp";

interface CountUpTextProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export default function CountUpText({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
}: CountUpTextProps) {
  const { targetRef, display } = useCountUp({ end, suffix, prefix, duration });

  return <span ref={targetRef}>{display}</span>;
}
