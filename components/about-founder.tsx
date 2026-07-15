"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Star,
  Store,
  Workflow
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const operatingPillars = [
  {
    icon: Store,
    title: "Storefront systems",
    copy: "Premium UX, scalable Shopify architecture, merchandising, and technical delivery."
  },
  {
    icon: Workflow,
    title: "Growth operations",
    copy: "CRO, search, paid acquisition, retention, measurement, and ongoing optimization."
  },
  {
    icon: ShieldCheck,
    title: "Long-term partnership",
    copy: "Clear priorities, accountable execution, and dependable support after launch."
  }
];

export function AboutFounder() {
  return (
    <>
      <section id="about" className="section-shell bg-surface">
        <div className="site-container">
          <div className="grid items-start gap-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Who we are" title="Built for serious ecommerce growth." />
              <div className="mt-9 flex items-center gap-3 text-sm text-zinc-400">
                <span className="h-px w-16 bg-gradient-to-r from-blue-500 to-transparent" />
                Strategy. Systems. Execution.
              </div>
            </div>

            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.7 }}
                className="max-w-4xl text-balance text-[clamp(1.8rem,4vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.045em] text-white"
              >
                Sage Partner is a full-service ecommerce growth company focused entirely on helping Shopify businesses scale profitably.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mt-8 max-w-3xl text-lg leading-8 text-secondary"
              >
                We redesign storefronts, improve conversion rates, optimize store speed, fix technical issues affecting sales, scale paid marketing campaigns, and engineer growth systems designed for long-term revenue expansion.
              </motion.p>

              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {operatingPillars.map(({ icon: Icon, title, copy }, index) => (
                  <motion.article
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="premium-card min-h-64 p-6"
                  >
                    <span className="icon-tile"><Icon className="size-5" /></span>
                    <h3 className="mt-8 text-xl font-semibold tracking-tight text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{copy}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell overflow-hidden border-y border-white/[0.08] bg-canvas">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#0a0a0a] p-6 shadow-[0_40px_120px_rgba(0,0,0,.46)] md:p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-16 -top-20 h-96 w-96 rounded-full bg-blue-600/[0.12] blur-[110px]" />
            <div className="pointer-events-none absolute bottom-0 left-1/4 h-40 w-80 rounded-full bg-emerald-500/6 blur-[90px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-zinc-900 via-[#0b1220] to-black"
              >
                <div className="absolute inset-0 executive-grid opacity-35" />
                <div className="absolute left-1/2 top-[46%] grid size-44 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-blue-400/25 bg-blue-500/10 text-[3.4rem] font-semibold tracking-[-0.08em] text-white shadow-[0_0_100px_rgba(59,130,246,.24)]">MO</div>
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-black/[0.65] p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">Michael Olajire</p>
                      <p className="mt-1 text-xs text-zinc-400">Founder • Shopify Partner</p>
                    </div>
                    <BadgeCheck className="size-6 text-blue-400" fill="rgba(59,130,246,.18)" />
                  </div>
                </div>
              </motion.div>

              <div>
                <div className="section-eyebrow"><span className="section-eyebrow-dot" />Executive leadership</div>
                <h2 className="mt-5 text-balance text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[.98] tracking-[-0.06em] text-white">Michael Olajire</h2>
                <p className="mt-4 text-lg font-medium text-blue-200">Founder and Lead Shopify Partner</p>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-secondary">
                  Michael Olajire leads Sage Partner together with a global team of ecommerce specialists focused on Shopify development, store optimization, marketing strategy, technical improvements, and revenue growth engineering.
                </p>
                <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-400">
                  Operating internationally since 2019, the team supports ecommerce businesses with a commercial, systems-led approach to growth.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <div className="trust-chip"><BadgeCheck className="size-4 text-blue-300" /> Verified profile</div>
                  <div className="trust-chip"><Star className="size-4 fill-amber-400 text-amber-400" /> 5-star reputation</div>
                  <div className="trust-chip"><Globe2 className="size-4 text-emerald-300" /> International since 2019</div>
                </div>

                <a
                  href="https://www.fiverr.com/michae1_olajire"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-[#1dbf73]/25 bg-[#1dbf73]/[0.08] px-5 py-4 transition hover:border-[#1dbf73]/50 hover:bg-[#1dbf73]/[0.12]"
                >
                  <span className="text-xl font-black tracking-[-0.07em] text-white">fiverr<span className="text-[#1dbf73]">.</span></span>
                  <span className="h-8 w-px bg-white/10" />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.16em] text-zinc-500">Marketplace credibility</span>
                    <span className="mt-1 block text-sm font-semibold text-white">View founder profile</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-5 text-[#1dbf73]" />
                </a>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {["Shopify development leadership", "Revenue growth engineering", "Technical ecommerce strategy", "Global specialist coordination"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-zinc-300">
                      <CheckCircle2 className="size-4 shrink-0 text-blue-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
