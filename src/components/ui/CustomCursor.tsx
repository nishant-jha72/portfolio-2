"use client";

import { useEffect, useRef } from "react";
import { useIsTouchDevice } from "@/hooks/useIsTouchDevice";

export default function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  const hoveringRef = useRef(false);

  useEffect(() => {
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      positionRef.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement;
      const isHovering = !!target.closest('[data-cursor="link"]');

      if (isHovering !== hoveringRef.current) {
        hoveringRef.current = isHovering;
        if (ringRef.current) {
          ringRef.current.style.width = isHovering ? "56px" : "36px";
          ringRef.current.style.height = isHovering ? "56px" : "36px";
          ringRef.current.style.borderColor = isHovering
            ? "var(--purple)"
            : "var(--cyan)";
        }
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    let animationId: number;
    const animateRing = () => {
      const target = positionRef.current;
      ringPosRef.current = {
        x: ringPosRef.current.x + (target.x - ringPosRef.current.x) * 0.15,
        y: ringPosRef.current.y + (target.y - ringPosRef.current.y) * 0.15,
      };

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px) translate(-50%, -50%)`;
      }

      animationId = requestAnimationFrame(animateRing);
    };

    animationId = requestAnimationFrame(animateRing);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-1.5 w-1.5 rounded-full bg-[var(--cyan)] will-change-transform"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9997] h-9 w-9 rounded-full border border-[var(--cyan)] will-change-transform"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </>
  );
}
