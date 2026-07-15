import Image from "next/image";
import { navItems } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-black py-10">
      <div className="site-container flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-28"><Image src="/assets/sage-partner-logo.png" alt="Sage Partner" fill sizes="112px" className="object-contain" /></div>
          <span className="h-8 w-px bg-white/10" />
          <p className="text-xs leading-5 text-zinc-600">Shopify growth consultancy<br />Operating internationally since 2019.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} className="text-xs font-medium text-zinc-500 transition hover:text-white">{item.label}</a>)}
        </nav>
        <p className="text-xs text-zinc-700">© {new Date().getFullYear()} Sage Partner. All rights reserved.</p>
      </div>
    </footer>
  );
}
