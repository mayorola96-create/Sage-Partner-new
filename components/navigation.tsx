"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "@/lib/site-data";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-white/10 bg-black/75 shadow-2xl shadow-black/30 backdrop-blur-2xl" : "border-b border-transparent bg-black/[0.35] backdrop-blur-md"}`}>
      <div className="site-container flex h-[76px] items-center justify-between">
        <a href="#top" className="group inline-flex items-center gap-3" aria-label="Sage Partner home">
          <span className="grid size-9 place-items-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-sm font-black tracking-tight text-blue-200 shadow-[inset_0_1px_0_rgba(255,255,255,.1)]">SP</span>
          <span className="text-sm font-semibold tracking-[0.16em] text-white">SAGE PARTNER</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">{item.label}</a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#contact" className="button-primary button-small">
            Contact Us
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-2xl lg:hidden"
          >
            <nav className="site-container flex flex-col py-5" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                  className="border-b border-white/[0.08] py-4 text-lg font-medium text-white"
                >
                  {item.label}
                </motion.a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="button-primary mt-5 justify-center">Contact Us</a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
