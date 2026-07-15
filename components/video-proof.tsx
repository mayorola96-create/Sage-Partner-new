"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Play, ShieldCheck } from "lucide-react";
import { videos } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

function DriveVideo({ id, label, index }: { id: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "180px" });
  const [loaded, setLoaded] = useState(false);

  return (
    <article ref={ref} className="w-[85vw] max-w-[560px] shrink-0 snap-center sm:w-[520px]">
      <div className="relative aspect-video overflow-hidden rounded-[24px] border border-blue-400/20 bg-[#07090d] shadow-[0_24px_90px_rgba(30,64,175,.18)]">
        <div className="absolute inset-0 video-grid opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,.16),transparent_55%)]" />
        {!loaded ? (
          <div className="absolute inset-0 z-10 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full border border-blue-300/25 bg-blue-500/[0.12] text-blue-100 shadow-[0_0_50px_rgba(59,130,246,.25)]">
              <Play className="ml-1 size-6 fill-current" />
            </span>
          </div>
        ) : null}
        {inView ? (
          <iframe
            title={label}
            src={`https://drive.google.com/file/d/${id}/preview?autoplay=1&mute=1`}
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
            onLoad={() => setLoaded(true)}
          />
        ) : null}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-4">
          <span className="rounded-full border border-white/10 bg-black/[0.55] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-200 backdrop-blur-xl">Proof {String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-1">
        <p className="text-sm font-medium text-zinc-300">{label}</p>
        <a href={`https://drive.google.com/file/d/${id}/view`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 transition hover:text-blue-200">
          Open video <ExternalLink className="size-3.5" />
        </a>
      </div>
    </article>
  );
}

export function VideoProofSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => {
    trackRef.current?.scrollBy({ left: direction * Math.min(560, window.innerWidth * 0.82), behavior: "smooth" });
  };

  return (
    <section className="section-shell overflow-hidden border-y border-white/[0.08] bg-canvas">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Video sales proof"
            title="See the evidence, not just the promise."
            copy="A premium video carousel using the supplied Google Drive proof assets. Videos are lazy loaded to protect performance."
          />
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} className="carousel-button" aria-label="Previous video"><ArrowLeft className="size-4" /></button>
            <button type="button" onClick={() => scroll(1)} className="carousel-button" aria-label="Next video"><ArrowRight className="size-4" /></button>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-xs leading-5 text-zinc-500">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-300" />
          Google Drive autoplay depends on each file’s public sharing and browser autoplay policy. The implementation requests muted autoplay and provides a direct fallback link.
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.7 }}
        ref={trackRef}
        className="site-container mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 scrollbar-none"
      >
        {videos.map((video, index) => <DriveVideo key={video.id} {...video} index={index} />)}
      </motion.div>
    </section>
  );
}
