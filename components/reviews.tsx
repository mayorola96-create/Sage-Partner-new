"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Globe2, MessageSquarePlus, ShieldCheck, Star, X } from "lucide-react";
import { reviews, type Review } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card w-[330px] shrink-0 sm:w-[390px]">
      <div className="flex items-center gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-full border border-blue-400/20 bg-gradient-to-br from-blue-500/25 to-zinc-950 text-xs font-bold text-blue-100">
          {review.initials}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-semibold text-white">{review.username}</p>
            <BadgeCheck className="size-4 shrink-0 text-blue-400" fill="rgba(59,130,246,.14)" />
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-zinc-500">
            <Globe2 className="size-3.5" />
            {review.country}
          </div>
        </div>
        <div className="ml-auto flex items-center gap-1 rounded-full border border-amber-300/[0.15] bg-amber-300/[0.06] px-2.5 py-1 text-xs font-semibold text-amber-300">
          <Star className="size-3.5 fill-current" />
          {review.rating.toFixed(1)}
        </div>
      </div>

      <p className="mt-5 line-clamp-4 min-h-[104px] text-sm leading-6 text-zinc-300">“{review.text}”</p>

      <div className="mt-5 border-t border-white/[0.08] pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">Purchased service</p>
        <p className="mt-2 text-xs font-medium text-blue-200">{review.service}</p>
      </div>
    </article>
  );
}

function ReviewTrack({ items, reverse = false }: { items: Review[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-x-auto scrollbar-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
      <div className={`flex w-max gap-4 py-2 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {doubled.map((review, index) => <ReviewCard key={`${review.id}-${index}`} review={review} />)}
      </div>
    </div>
  );
}

function ReviewModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const submission = {
      name: String(data.get("name") ?? ""),
      country: String(data.get("country") ?? ""),
      service: String(data.get("service") ?? ""),
      rating: String(data.get("rating") ?? ""),
      review: String(data.get("review") ?? ""),
      createdAt: new Date().toISOString()
    };
    const current = JSON.parse(localStorage.getItem("sage-partner-review-drafts") ?? "[]") as unknown[];
    localStorage.setItem("sage-partner-review-drafts", JSON.stringify([...current, submission]));
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-white/[0.12] bg-[#0b0b0d] p-6 shadow-[0_40px_150px_rgba(0,0,0,.8)] sm:p-8"
          >
            <button onClick={onClose} type="button" aria-label="Close review form" className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:bg-white/10 hover:text-white">
              <X className="size-4" />
            </button>

            {submitted ? (
              <div className="py-14 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                  <ShieldCheck className="size-7" />
                </span>
                <h3 id="review-modal-title" className="mt-6 text-3xl font-semibold tracking-tight text-white">Review saved</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-400">This project stores the submission in the visitor’s browser as a safe front-end demo. Connect the form to your approved database or CRM before launch.</p>
                <button type="button" onClick={onClose} className="button-primary mt-7">Close</button>
              </div>
            ) : (
              <>
                <div className="section-eyebrow"><span className="section-eyebrow-dot" />Client feedback</div>
                <h3 id="review-modal-title" className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white">Write a review</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">Share a clear, honest account of the service and outcome.</p>

                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="form-label">Name or username<input name="name" required className="form-input" placeholder="Your display name" /></label>
                    <label className="form-label">Country<input name="country" required className="form-input" placeholder="Country" /></label>
                  </div>
                  <label className="form-label">Purchased service<input name="service" required className="form-input" placeholder="e.g. Shopify redesign" /></label>
                  <label className="form-label">Rating
                    <select name="rating" required className="form-input">
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Very good</option>
                      <option value="3">3 — Good</option>
                      <option value="2">2 — Fair</option>
                      <option value="1">1 — Poor</option>
                    </select>
                  </label>
                  <label className="form-label">Review<textarea name="review" required minLength={20} rows={5} className="form-input resize-none" placeholder="Describe the communication, delivery, and outcome..." /></label>
                  <button type="submit" className="button-primary w-full justify-center">Save review draft</button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ReviewsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const firstRow = useMemo(() => reviews.slice(0, 32), []);
  const secondRow = useMemo(() => reviews.slice(32), []);

  return (
    <section id="reviews" className="section-shell overflow-hidden border-y border-white/[0.08] bg-canvas">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Client experience"
            title="Marketplace-style trust, presented with enterprise restraint."
            copy="A horizontally scrollable review system prepared for verified Fiverr exports and approved customer feedback."
          />
          <button type="button" onClick={() => setModalOpen(true)} className="button-primary w-fit">
            <MessageSquarePlus className="size-4" />
            Write Review
          </button>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300/[0.12] bg-amber-300/[0.045] p-4 text-xs leading-5 text-amber-100/70">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-amber-300" />
          The 60+ cards below are review-layout sample content. Replace them with verified Fiverr exports or approved client reviews before publishing claims publicly.
        </div>
      </div>

      <div className="mt-10 space-y-2">
        <ReviewTrack items={firstRow} />
        <ReviewTrack items={secondRow} reverse />
      </div>

      <div className="site-container mt-9 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-black tracking-[-0.08em] text-white">fiverr<span className="text-[#1dbf73]">.</span></span>
          <span className="h-8 w-px bg-white/10" />
          <span className="text-xs leading-5 text-zinc-500">Founder marketplace profile available for direct verification.</span>
        </div>
        <a href="https://www.fiverr.com/michae1_olajire" target="_blank" rel="noreferrer" className="text-xs font-semibold text-[#58d697] transition hover:text-[#75e7ad]">Open Fiverr profile →</a>
      </div>

      <ReviewModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
