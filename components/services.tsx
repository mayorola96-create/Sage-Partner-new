"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Clapperboard,
  Clock3,
  ListChecks,
  Megaphone,
  PackageOpen,
  PanelsTopLeft,
  SearchCheck,
  Sparkles,
  UsersRound,
  Video,
  Wrench
} from "lucide-react";
import { services } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

const icons = {
  PanelsTopLeft,
  PackageOpen,
  Sparkles,
  SearchCheck,
  ListChecks,
  Clapperboard,
  Wrench,
  Megaphone,
  ChartNoAxesCombined
};

export function ServicesSection() {
  return (
    <section id="services" className="section-shell bg-surface">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Services"
            title="Enterprise-level capability. Senior attention. Commercial focus."
            copy="Every engagement connects storefront quality, technical performance, acquisition, and customer value into one growth system."
          />
          <a href="#contact" className="button-secondary w-fit">
            Discuss your growth plan
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.58, delay: (index % 3) * 0.07 }}
                className="service-card group"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] border border-white/[0.08] bg-black">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                  <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-2xl border border-white/[0.15] bg-black/[0.65] text-blue-200 backdrop-blur-xl">
                    <Icon className="size-5" />
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-full border border-white/[0.12] bg-black/[0.65] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-200 backdrop-blur-xl">Shopify growth</span>
                </div>

                <div className="p-1 pt-6">
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em] text-white">{service.title}</h3>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-zinc-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300" />
                  </div>
                  <p className="mt-4 min-h-[78px] text-sm leading-6 text-zinc-400">{service.description}</p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="service-meta">
                      <UsersRound className="size-4 text-blue-300" />
                      <span>{service.experts}</span>
                    </div>
                    <div className="service-meta">
                      <Video className="size-4 text-emerald-300" />
                      <span>Video consult</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-5">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Pricing</p>
                      <p className="mt-1 text-sm font-semibold text-white">{service.pricing}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Clock3 className="size-4 text-blue-300" />
                      Fast response
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
