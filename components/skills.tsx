"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, Check, Sparkles } from "lucide-react";
import { skills } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function SkillsSection() {
  const [expanded, setExpanded] = useState(false);
  const visibleSkills = expanded ? skills : skills.slice(0, 6);

  return (
    <section className="section-shell bg-surface">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="One partner across the entire Shopify growth system."
            copy="Specialist execution without fragmented strategy, disconnected vendors, or generic playbooks."
          />
          <div className="max-w-sm rounded-2xl border border-blue-400/[0.15] bg-blue-500/[0.055] p-4 text-sm leading-6 text-blue-100/80">
            <Sparkles className="mb-3 size-5 text-blue-300" />
            Senior oversight connects every workstream to commercial priorities.
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {visibleSkills.map((skill, index) => (
              <motion.div
                key={skill}
                layout
                initial={index >= 6 ? { opacity: 0, y: 16, scale: 0.98 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.38, delay: index >= 6 ? (index - 6) * 0.025 : 0 }}
                className="group flex min-h-20 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.028] px-5 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-500/[0.055] hover:shadow-[0_20px_60px_rgba(30,64,175,.12)]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-black text-blue-300 transition group-hover:border-blue-400/30">
                  <Check className="size-4" />
                </span>
                <span className="text-sm font-medium text-zinc-200">{skill}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setExpanded((value) => !value)} className="button-secondary min-w-48 justify-center">
            {expanded ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
            {expanded ? "Show fewer skills" : "+14 More Skills"}
          </button>
        </div>
      </div>
    </section>
  );
}
