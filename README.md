# Sage Partner — Premium One-Page Agency Website

A production-oriented one-page Shopify growth consultancy website built with Next.js 15, React 19, TypeScript, Tailwind CSS, Motion/Framer Motion, GSAP, Lenis, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run typecheck
npm run build
npm run start
```

## Architecture

- `app/page.tsx` is a Server Component that composes the complete one-page experience.
- Interactive sections are isolated Client Components so Next.js can split the JavaScript by component boundary.
- Local images use `next/image` with responsive sizes and WebP/AVIF support.
- Google Drive videos are lazy loaded only near the viewport.
- Lenis smooth scrolling disables itself for reduced-motion users.
- GSAP is scoped to the hero dashboard and cleaned up on unmount.
- Motion animations use `viewport={{ once: true }}` to reduce repeated work.

## Important launch notes

1. **Logo wording:** the supplied logo file visibly says “Sage Solutions.” The site text uses “Sage Partner.” Replace `/public/assets/sage-partner-logo.png` with the final Sage Partner lockup when approved.
2. **Reviews:** the 60+ review cards are explicitly labeled sample layout content. Import only verified Fiverr reviews or approved client feedback before launch.
3. **Portfolio:** five live-store references and four proof galleries use the supplied links. Cards labeled “Showcase slot” are prepared for approved case studies and should not be presented as completed client work until populated.
4. **Review form:** the modal stores a draft in the visitor’s browser. Connect it to a real database, CRM, or moderation workflow before launch.
5. **Drive autoplay:** each Google Drive video must be publicly viewable. Browser autoplay policies can still require user interaction, so every card includes a direct fallback link.
6. **Domain:** metadata currently uses `https://sagesolution.online`. Update the canonical domain if Sage Partner launches elsewhere.
7. **Performance:** Lighthouse results depend on hosting, public video response time, analytics scripts, and the final production domain. The project is structured to minimize initial image and video cost, but a 95+ score must be confirmed after deployment.

## Main content files

- `lib/site-data.ts` — services, skills, metrics, reviews, portfolio, videos, and team data.
- `app/globals.css` — global design system and premium component styling.
- `components/hero.tsx` — enterprise hero and custom commerce dashboard.
- `components/reviews.tsx` — 60+ card review architecture and accessible modal.
- `components/portfolio.tsx` — 25-card work grid.
- `components/video-proof.tsx` — lazy-loaded Drive carousel.

## Brand colors

- Canvas: `#050505`
- Surface: `#0D0D0D`
- Card: `#141414`
- Border: `#2A2A2A`
- Electric blue: `#3B82F6`
- Emerald: `#10B981`
- Luxury gold: `#F59E0B`
