"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CircleDollarSign,
  Gauge,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users
} from "lucide-react";

const trustBadges = [
  { icon: BadgeCheck, label: "Shopify Experts" },
  { icon: ShoppingBag, label: "500+ Projects Completed" },
  { icon: TrendingUp, label: "98% Success Rate" }
];

const chartPoints = "0,82 28,76 56,79 84,64 112,67 140,49 168,56 196,37 224,42 252,22 280,28 308,12";
const chartArea = `${chartPoints} 308,100 0,100`;

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visualRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-float='slow']", {
        y: -14,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.22
      });
      gsap.to("[data-float='fast']", {
        y: 10,
        x: 4,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, visualRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/[0.08] bg-hero-radial">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.26]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[42%] top-16 h-[620px] w-[620px] rounded-full bg-blue-600/10 blur-[130px]" aria-hidden="true" />
      <div className="site-container relative grid min-h-[780px] items-center gap-16 py-20 lg:grid-cols-[1.02fr_.98fr] lg:py-28 xl:min-h-[860px]">
        <div className="relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            Shopify growth consultancy
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.82, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[850px] text-balance text-[clamp(3.3rem,8vw,7.8rem)] font-semibold leading-[0.88] tracking-[-0.072em] text-white"
          >
            Welcome to <span className="hero-gradient-text">Sage Partner</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-secondary md:text-xl md:leading-9"
          >
            We build, optimize, and scale Shopify stores that convert traffic into predictable revenue and transform customers into loyal long-term buyers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href="https://wa.link/cubji5" target="_blank" rel="noreferrer" className="button-primary justify-center sm:justify-start">
              <MessageCircle className="size-5" aria-hidden="true" />
              Contact us on WhatsApp
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#portfolio" className="button-secondary justify-center sm:justify-start">
              View Portfolio
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-10 grid gap-3 sm:grid-cols-3"
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3.5 backdrop-blur-xl">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-blue-300">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium leading-5 text-zinc-200">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          ref={visualRef}
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[680px] lg:max-w-none"
          aria-label="Illustrative Shopify growth dashboard"
        >
          <div className="absolute -inset-12 rounded-[4rem] bg-blue-600/10 blur-[85px]" aria-hidden="true" />
          <div className="dashboard-shell relative overflow-hidden rounded-[28px] border border-white/10 bg-[#090b10]/90 p-3 shadow-[0_40px_120px_rgba(0,0,0,.72)] backdrop-blur-2xl sm:p-5">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-2 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-blue-500 text-white shadow-[0_0_30px_rgba(59,130,246,.5)]">
                  <ShoppingBag className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Commerce Command</p>
                  <p className="text-[11px] text-muted">Live growth workspace</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-400/[0.15] bg-emerald-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,.9)]" />
                Live
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["Revenue", "$284.7K", "+28.4%", CircleDollarSign],
                ["Conversion", "4.82%", "+1.16%", Gauge],
                ["Orders", "6,420", "+18.7%", ShoppingBag],
                ["Customers", "12.8K", "+24.1%", Users]
              ].map(([label, value, delta, Icon]) => {
                const MetricIcon = Icon as typeof CircleDollarSign;
                return (
                  <div key={label as string} className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,.04)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-muted">{label as string}</span>
                      <MetricIcon className="size-3.5 text-blue-300" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-xl font-semibold tracking-tight text-white">{value as string}</p>
                    <p className="mt-1 text-[10px] font-medium text-emerald-300">{delta as string} this month</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-[1.55fr_.8fr]">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Revenue velocity</p>
                    <p className="mt-1 text-[11px] text-muted">Paid + organic contribution</p>
                  </div>
                  <span className="rounded-lg border border-blue-400/[0.15] bg-blue-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-blue-200">Last 30 days</span>
                </div>
                <svg viewBox="0 0 308 108" className="mt-6 h-40 w-full overflow-visible" role="img" aria-label="Revenue growth chart">
                  <defs>
                    <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                    <filter id="chart-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>
                  {[18, 42, 66, 90].map((y) => <line key={y} x1="0" x2="308" y1={y} y2={y} stroke="rgba(255,255,255,.08)" strokeDasharray="4 6" />)}
                  <polygon points={chartArea} fill="url(#chart-fill)" />
                  <polyline points={chartPoints} fill="none" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#chart-glow)" />
                  <circle cx="308" cy="12" r="4.5" fill="#93C5FD" stroke="#0A0A0A" strokeWidth="3" />
                </svg>
              </div>

              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-white">Channel mix</p>
                    <BarChart3 className="size-4 text-blue-300" />
                  </div>
                  <div className="mt-5 space-y-4">
                    {[
                      ["Organic", "46%", "w-[46%]"],
                      ["Paid social", "31%", "w-[31%]"],
                      ["Email / SMS", "23%", "w-[23%]"]
                    ].map(([label, value, width]) => (
                      <div key={label}>
                        <div className="mb-1.5 flex justify-between text-[10px] text-zinc-400"><span>{label}</span><span>{value}</span></div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]"><div className={`h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 ${width}`} /></div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.045] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">Growth signal</p>
                  <p className="mt-2 text-2xl font-semibold text-white">+36.8%</p>
                  <p className="mt-1 text-[11px] leading-5 text-zinc-400">Customer value lift after optimization.</p>
                </div>
              </div>
            </div>
          </div>

          <div data-float="slow" className="absolute -left-4 top-[22%] hidden w-44 rounded-2xl border border-white/10 bg-black/80 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl sm:block lg:-left-12">
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted">AOV uplift</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <p className="text-2xl font-semibold text-white">+18.2%</p>
              <TrendingUp className="mb-1 size-5 text-emerald-300" />
            </div>
          </div>

          <div data-float="fast" className="absolute -right-2 bottom-[11%] hidden w-48 rounded-2xl border border-blue-400/[0.15] bg-[#07101e]/90 p-4 shadow-[0_20px_60px_rgba(30,64,175,.25)] backdrop-blur-xl sm:block lg:-right-8">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-200">
              <Sparkles className="size-3.5" /> AI opportunity
            </div>
            <p className="mt-2 text-sm font-medium leading-5 text-white">18 high-intent pages ready to scale.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
