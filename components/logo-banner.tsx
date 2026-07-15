import Image from "next/image";

export function LogoBanner() {
  return (
    <div className="relative z-50 flex h-[76px] items-center justify-center overflow-hidden border-b border-blue-500/20 bg-black">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_24px_rgba(59,130,246,.8)]" />
      <a href="#top" aria-label="Sage Partner home" className="relative block h-14 w-40">
        <Image
          src="/assets/sage-partner-logo.png"
          alt="Sage Partner"
          fill
          priority
          sizes="160px"
          className="object-contain"
        />
      </a>
    </div>
  );
}
