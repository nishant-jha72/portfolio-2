"use client";

import { useEffect, useRef } from "react";
import { useIsTouchDevice } from "@/hooks/useIsTouchDevice";

const MAX_DOTS = 6;

export default function CursorTrail() {
  const isTouch = useIsTouchDevice();
  const containerRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<{ x: number; y: number; opacity: number; el: HTMLDivElement }[]>([]);
  const lastMoveRef = useRef(0);

  useEffect(() => {
    if (isTouch || !containerRef.current) return;

    const container = containerRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastMoveRef.current < 80) return;
      lastMoveRef.current = now;

      const dot = document.createElement("div");
      dot.className =
        "absolute h-1 w-1 rounded-full bg-[var(--cyan)] pointer-events-none";
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.style.opacity = "0.5";
      dot.style.transform = "translate(-50%, -50%)";
      container.appendChild(dot);

      dotsRef.current.push({ x: e.clientX, y: e.clientY, opacity: 0.5, el: dot });
      if (dotsRef.current.length > MAX_DOTS) {
        const removed = dotsRef.current.shift();
        removed?.el.remove();
      }
    };

    const fadeInterval = setInterval(() => {
      dotsRef.current = dotsRef.current.filter((dot) => {
        dot.opacity -= 0.08;
        if (dot.opacity <= 0) {
          dot.el.remove();
          return false;
        }
        dot.el.style.opacity = String(dot.opacity);
        return true;
      });
    }, 60);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(fadeInterval);
      dotsRef.current.forEach((dot) => dot.el.remove());
      dotsRef.current = [];
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[9996]"
      aria-hidden="true"
    />
  );
}
