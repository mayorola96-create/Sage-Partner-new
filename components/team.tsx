"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Globe2, Layers3 } from "lucide-react";
import { team } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function TeamSection() {
  return (
    <section id="team" className="section-shell bg-surface">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Global team"
              title="Specialists assembled around the growth problem."
              copy="Sage Partner combines strategic leadership with focused ecommerce disciplines across development, experience, acquisition, search, and quality assurance."
            />
            <div className="mt-8 rounded-2xl border border-blue-400/[0.15] bg-blue-500/[0.05] p-5">
              <Globe2 className="size-5 text-blue-300" />
              <p className="mt-4 text-sm leading-6 text-zinc-400">International delivery designed for clear ownership, responsive communication, and cross-functional execution.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {team.map((member, index) => (
              <motion.article
                key={member.role}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
                className="team-card group"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl border border-blue-400/[0.18] bg-gradient-to-br from-blue-500/[0.18] to-transparent text-sm font-bold tracking-[0.04em] text-blue-100 shadow-[inset_0_1px_0_rgba(255,255,255,.08)]">{member.initials}</span>
                  {member.fiverr ? (
                    <a href={member.profile} target="_blank" rel="noreferrer" aria-label="View Fiverr profile" className="inline-flex items-center gap-2 rounded-full border border-[#1dbf73]/20 bg-[#1dbf73]/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#68dda5] transition hover:bg-[#1dbf73]/[0.12]">
                      fiverr<span className="text-[#1dbf73]">.</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <span className="grid size-9 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-500"><Layers3 className="size-4" /></span>
                  )}
                </div>

                <div className="mt-8">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-semibold tracking-[-0.035em] text-white">{member.role}</h3>
                    {index === 0 ? <BadgeCheck className="size-4 shrink-0 text-blue-400" /> : null}
                  </div>
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-blue-300/75">{member.region}</p>
                  <p className="mt-5 text-sm leading-6 text-zinc-400">{member.focus}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
