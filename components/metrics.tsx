"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { metrics } from "@/lib/site-data";

function AnimatedNumber({ value, decimals }: { value: number; decimals: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const start = performance.now();
      const duration = 1500;
      const tick = (time: number) => {
        const progress = Math.min(1, (time - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(value * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.55 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{display.toFixed(decimals)}</span>;
}

export function MetricsSection() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.08] bg-canvas py-8">
      <div className="pointer-events-none absolute inset-0 metric-glow" />
      <div className="site-container relative grid gap-px overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
            className="relative min-h-48 bg-[#0a0a0a] p-6 md:p-7"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300/80">0{index + 1}</span>
            <p className="mt-7 text-[clamp(2.3rem,4vw,4.5rem)] font-semibold leading-none tracking-[-0.065em] text-white">
              <AnimatedNumber value={metric.value} decimals={metric.decimals} />{metric.suffix}
            </p>
            <p className="mt-4 max-w-[150px] text-sm leading-6 text-zinc-400">{metric.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
