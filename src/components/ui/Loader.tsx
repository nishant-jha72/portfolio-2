"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const alreadyLoaded = sessionStorage.getItem("portfolio-loaded");
    if (alreadyLoaded) {
      setLoading(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 4));
    }, 30);

    const timer = setTimeout(() => {
      sessionStorage.setItem("portfolio-loaded", "1");
      setLoading(false);
      document.body.style.overflow = "";
    }, 1600);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg-primary)]"
        >
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mb-8"
          >
            <motion.path
              d="M30 20 L90 20 L90 50 L60 50 L60 100 L30 100 Z"
              stroke="var(--cyan)"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
            <motion.path
              d="M60 50 L90 50 L90 100"
              stroke="var(--cyan)"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
            />
          </svg>

          <div className="h-1 w-48 overflow-hidden rounded-full bg-[var(--glass)]">
            <div
              className="h-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-4 font-mono text-sm text-[var(--white-dim)]">
            Loading portfolio...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
