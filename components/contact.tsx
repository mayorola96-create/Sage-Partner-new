"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck
} from "lucide-react";

const contactLinks = [
  {
    label: "WhatsApp",
    value: "Start a direct conversation",
    href: "https://wa.link/cubji5",
    icon: MessageCircle,
    accent: "text-emerald-300"
  },
  {
    label: "Primary email",
    value: "michaelolajire03@gmail.com",
    href: "mailto:michaelolajire03@gmail.com",
    icon: Mail,
    accent: "text-blue-300"
  },
  {
    label: "Business email",
    value: "Michael@sagesolution.online",
    href: "mailto:Michael@sagesolution.online",
    icon: Send,
    accent: "text-blue-300"
  },
  {
    label: "LinkedIn",
    value: "Connect with Michael Olajire",
    href: "https://www.linkedin.com/in/michael-olajire-65a5842b6",
    icon: Linkedin,
    accent: "text-blue-300"
  },
  {
    label: "X",
    value: "@Sage_Glyph",
    href: "https://x.com/Sage_Glyph",
    icon: ArrowUpRight,
    accent: "text-zinc-200"
  }
];

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.08] bg-canvas py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 contact-radial" />
      <div className="site-container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.72 }}
          className="relative overflow-hidden rounded-[36px] border border-blue-400/[0.16] bg-[#090b0f] p-6 shadow-[0_45px_150px_rgba(0,0,0,.66)] md:p-10 lg:p-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full bg-blue-600/[0.16] blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-emerald-500/[0.07] blur-[110px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
            <div>
              <div className="section-eyebrow"><span className="section-eyebrow-dot" />Contact Sage Partner</div>
              <h2 className="mt-6 max-w-4xl text-balance text-[clamp(3rem,7vw,7.2rem)] font-semibold leading-[.9] tracking-[-0.07em] text-white">Ready to build a stronger commerce engine?</h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-secondary">Share the store, the problem, and the growth target. Sage Partner will help define the highest-value path forward.</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="https://wa.link/cubji5" target="_blank" rel="noreferrer" className="button-primary justify-center sm:justify-start">
                  <MessageCircle className="size-5" />
                  Contact on WhatsApp
                  <ArrowRight className="size-4" />
                </a>
                <a href="mailto:michaelolajire03@gmail.com?subject=Shopify%20Growth%20Project" className="button-secondary justify-center sm:justify-start">
                  <Mail className="size-4" />
                  Send project brief
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <div className="trust-chip"><Clock3 className="size-4 text-emerald-300" /> Response time: less than 1 hour</div>
                <div className="trust-chip"><ShieldCheck className="size-4 text-blue-300" /> Confidential first conversation</div>
              </div>
            </div>

            <div className="grid gap-3 self-end">
              {contactLinks.map(({ label, value, href, icon: Icon, accent }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="contact-row group">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.035] ${accent}`}><Icon className="size-4" /></span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.17em] text-zinc-600">{label}</span>
                    <span className="mt-1 block truncate text-sm font-medium text-zinc-200">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-zinc-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
