"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

interface AnimatedCounterProps {
  countTo: number;
  label: string;
  suffix?: string;
  description?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  countTo,
  label,
  suffix = "",
  description,
  decimals = 0,
  duration = 1.8,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [displayValue, setDisplayValue] = useState(0);

  const formattedValue = useMemo(() => {
    return displayValue.toFixed(decimals);
  }, [displayValue, decimals]);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const target = countTo;
    const startTime = performance.now();
    const endTime = startTime + duration * 1000;
    let frame = 0;

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / (duration * 1000), 1);
      const nextValue = start + (target - start) * progress;
      setDisplayValue(nextValue);
      if (time < endTime) {
        frame = window.requestAnimationFrame(animate);
      } else {
        setDisplayValue(target);
      }
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [countTo, decimals, duration, inView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`rounded-[1.75rem] border border-[color:var(--border-light)] bg-white p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${className}`}
    >
      <p className="text-4xl font-semibold text-[color:var(--text-primary)]">
        {formattedValue}
        {suffix}
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
        {label}
      </p>
      {description ? (
        <p className="mt-2 text-sm text-[color:var(--text-body)]">{description}</p>
      ) : null}
    </motion.div>
  );
}
