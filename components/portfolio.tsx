"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import { portfolioItems } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section-shell bg-surface">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Commerce experiences built to earn attention and convert it."
            copy="Live store references, performance proof galleries, and structured showcase slots for approved case studies."
          />
          <a href="#contact" className="button-secondary w-fit">
            Start a project
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-400/[0.12] bg-blue-500/[0.045] p-4 text-xs leading-5 text-blue-100/70">
          <Layers3 className="mt-0.5 size-4 shrink-0 text-blue-300" />
          Live-store and proof links were supplied for this build. “Showcase slot” cards are intentionally labeled and should be replaced with approved case-study details before launch.
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.url}
              target={item.url.startsWith("http") ? "_blank" : undefined}
              rel={item.url.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.54, delay: (index % 3) * 0.055 }}
              className={`portfolio-card group ${index === 0 || index === 10 ? "md:col-span-2 xl:col-span-2" : ""}`}
            >
              <div className={`relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-black ${index === 0 || index === 10 ? "aspect-[16/8.15]" : "aspect-[16/10.6]"}`}>
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    fill
                    sizes={index === 0 || index === 10 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                    className="object-cover transition duration-700 group-hover:scale-[1.045]"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/[0.12] bg-black/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xl">{item.badge}</span>
                  <span className="grid size-10 place-items-center rounded-full border border-white/[0.12] bg-black/60 text-white backdrop-blur-xl transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-blue-500">
                    <ExternalLink className="size-4" />
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200">{item.category}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">{item.title}</h3>
                </div>
              </div>
              <p className="px-1 pb-1 pt-5 text-sm leading-6 text-zinc-400">{item.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
