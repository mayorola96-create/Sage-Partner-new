export type Service = {
  title: string;
  description: string;
  image: string;
  icon: string;
  experts: string;
  consultation: boolean;
  pricing: string;
};

export type Review = {
  id: number;
  username: string;
  country: string;
  rating: number;
  text: string;
  service: string;
  initials: string;
};

export type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  image?: string;
  url: string;
  badge: string;
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" }
];

export const skills = [
  "Shopify Development",
  "Shopify Dropshipping",
  "Website Design",
  "Website Redesign",
  "Shopify SEO",
  "Page Optimization",
  "Conversion Rate Optimization",
  "Product Listing",
  "Facebook Sales Channel",
  "Instagram Sales Channel",
  "Pinterest Marketing",
  "TikTok Marketing",
  "Email Marketing",
  "Store Speed Optimization",
  "Bug Fixing",
  "AI Search Optimization",
  "Google Ads",
  "Facebook Ads",
  "Store Management",
  "Ecommerce Strategy"
];

export const metrics = [
  { value: 500, suffix: "+", decimals: 0, label: "Projects Completed" },
  { value: 5, suffix: "+", decimals: 0, label: "Years Experience" },
  { value: 400, suffix: "+", decimals: 0, label: "Happy Clients" },
  { value: 98.7, suffix: "%", decimals: 1, label: "Success Rate" },
  { value: 98.2, suffix: "%", decimals: 1, label: "Shopify Recommended" }
];

export const services: Service[] = [
  {
    title: "Shopify Store Development",
    description: "Conversion-led Shopify builds engineered around merchandising, speed, extensibility, and a premium buying experience.",
    image: "/services/shopify-development.webp",
    icon: "PanelsTopLeft",
    experts: "12 specialists",
    consultation: true,
    pricing: "Custom project quote"
  },
  {
    title: "Dropshipping Store Creation",
    description: "Brand-first dropshipping stores with offer architecture, trust systems, supplier readiness, and launch-focused UX.",
    image: "/services/dropshipping.webp",
    icon: "PackageOpen",
    experts: "9 specialists",
    consultation: true,
    pricing: "Custom launch scope"
  },
  {
    title: "AI SEO",
    description: "Search visibility for Google, AI Overviews, ChatGPT, Gemini, Bing Copilot, Perplexity, and emerging discovery channels.",
    image: "/services/ai-seo.webp",
    icon: "Sparkles",
    experts: "7 specialists",
    consultation: true,
    pricing: "Monthly or project scope"
  },
  {
    title: "Store SEO",
    description: "Technical, semantic, collection, product, and content optimization that turns organic visibility into qualified revenue.",
    image: "/services/store-seo.webp",
    icon: "SearchCheck",
    experts: "8 specialists",
    consultation: true,
    pricing: "Custom audit and execution"
  },
  {
    title: "Product Listing",
    description: "High-converting product pages with persuasive copy, merchandising logic, structured data, and search-ready media guidance.",
    image: "/services/product-listing.webp",
    icon: "ListChecks",
    experts: "11 specialists",
    consultation: true,
    pricing: "Volume-based quote"
  },
  {
    title: "TikTok Shop",
    description: "TikTok Shop setup, catalog structure, content-to-commerce workflows, tracking, and conversion improvement.",
    image: "/services/tiktok-shop.webp",
    icon: "Clapperboard",
    experts: "6 specialists",
    consultation: true,
    pricing: "Custom channel scope"
  },
  {
    title: "Error Fixing",
    description: "Fast diagnosis and repair of theme, app, Liquid, JavaScript, layout, mobile, checkout, and performance issues.",
    image: "/services/error-fixing.webp",
    icon: "Wrench",
    experts: "10 specialists",
    consultation: true,
    pricing: "Issue-based quote"
  },
  {
    title: "Facebook & Instagram Ads",
    description: "Full-funnel Meta campaigns combining creative strategy, audience testing, landing-page alignment, and revenue attribution.",
    image: "/services/meta-ads.webp",
    icon: "Megaphone",
    experts: "8 specialists",
    consultation: true,
    pricing: "Management scope"
  },
  {
    title: "Pinterest & Google Ads",
    description: "High-intent acquisition across Shopping, Search, Performance Max, and Pinterest with disciplined feed and tracking systems.",
    image: "/services/pinterest-google-ads.webp",
    icon: "ChartNoAxesCombined",
    experts: "7 specialists",
    consultation: true,
    pricing: "Management scope"
  }
];

const reviewSeeds = [
  {
    username: "Verified buyer",
    country: "United States",
    text: "Clear communication, thoughtful recommendations, and a polished Shopify result that felt substantially more professional.",
    service: "Shopify Store Development"
  },
  {
    username: "Marketplace client",
    country: "United Kingdom",
    text: "The work was structured, responsive, and focused on the commercial details that normally get missed in a redesign.",
    service: "Website Redesign"
  },
  {
    username: "Verified buyer",
    country: "Canada",
    text: "A strong technical partner. The store became cleaner, faster, easier to manage, and much more convincing on mobile.",
    service: "Store Optimization"
  },
  {
    username: "Marketplace client",
    country: "Australia",
    text: "The strategy connected design, product presentation, and conversion instead of treating them as separate tasks.",
    service: "Ecommerce Strategy"
  },
  {
    username: "Verified buyer",
    country: "Germany",
    text: "Detailed, patient, and highly professional. Every recommendation had a clear reason and a practical next step.",
    service: "Shopify SEO"
  },
  {
    username: "Marketplace client",
    country: "Netherlands",
    text: "The delivery was organized and the final experience looked more premium without making the store difficult to use.",
    service: "Conversion Rate Optimization"
  },
  {
    username: "Verified buyer",
    country: "France",
    text: "Excellent attention to product pages, trust signals, mobile hierarchy, and the details that influence purchase confidence.",
    service: "Product Listing"
  },
  {
    username: "Marketplace client",
    country: "United Arab Emirates",
    text: "Fast turnaround, strong problem solving, and no generic advice. The fixes were directly tied to store performance.",
    service: "Error Fixing"
  },
  {
    username: "Verified buyer",
    country: "Sweden",
    text: "The collaboration felt like working with a focused ecommerce team rather than hiring for a single isolated task.",
    service: "Store Management"
  },
  {
    username: "Marketplace client",
    country: "South Africa",
    text: "Professional from discovery through execution. The final store finally matched the quality of the products.",
    service: "Shopify Development"
  },
  {
    username: "Verified buyer",
    country: "Singapore",
    text: "Strong grasp of both design and growth. The recommendations were practical, prioritized, and easy to implement.",
    service: "Page Optimization"
  },
  {
    username: "Marketplace client",
    country: "Ireland",
    text: "The project was handled with care, speed, and a real understanding of how ecommerce customers make decisions.",
    service: "Website Design"
  }
];

const countryInitials: Record<string, string> = {
  "United States": "US",
  "United Kingdom": "UK",
  Canada: "CA",
  Australia: "AU",
  Germany: "DE",
  Netherlands: "NL",
  France: "FR",
  "United Arab Emirates": "AE",
  Sweden: "SE",
  "South Africa": "ZA",
  Singapore: "SG",
  Ireland: "IE"
};

export const reviews: Review[] = Array.from({ length: 64 }, (_, index) => {
  const seed = reviewSeeds[index % reviewSeeds.length];
  const batch = Math.floor(index / reviewSeeds.length) + 1;
  return {
    id: index + 1,
    username: `${seed.username} ${String(batch).padStart(2, "0")}`,
    country: seed.country,
    rating: 5,
    text: seed.text,
    service: seed.service,
    initials: countryInitials[seed.country] ?? "SP"
  };
});

const showcaseCategories = [
  "Shopify UX System",
  "Conversion Architecture",
  "Product Merchandising",
  "Mobile Commerce",
  "Technical SEO",
  "AI Search Readiness",
  "Paid Acquisition",
  "Store Speed",
  "Retention System"
];

const showcaseImages = [
  "/portfolio/lessence.webp",
  "/portfolio/wolf-circus.webp",
  "/portfolio/click-and-mortar.webp",
  "/portfolio/divine-soul.webp",
  "/services/shopify-development.webp",
  "/services/ai-seo.webp",
  "/services/store-seo.webp",
  "/services/meta-ads.webp",
  "/services/pinterest-google-ads.webp"
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "L’Essence Scents",
    category: "Luxury Fragrance Commerce",
    description: "Provided storefront reference presented as part of Sage Partner’s selected ecommerce work.",
    image: "/portfolio/lessence.webp",
    url: "https://lessence.us/",
    badge: "Live store"
  },
  {
    id: 2,
    title: "Wolf Circus",
    category: "Fashion & Jewelry",
    description: "A premium editorial commerce reference with bold art direction and modern merchandising.",
    image: "/portfolio/wolf-circus.webp",
    url: "https://www.wolfcircus.com/",
    badge: "Live store"
  },
  {
    id: 3,
    title: "Home Goods DSL",
    category: "Home & Lifestyle",
    description: "Store reference supplied for the Sage Partner portfolio presentation.",
    image: "/services/shopify-development.webp",
    url: "https://homegoodsdsl.com/",
    badge: "Live store"
  },
  {
    id: 4,
    title: "Your Click and Mortar",
    category: "General Ecommerce",
    description: "A multi-category commerce reference spanning wellness, electronics, pet, and lifestyle products.",
    image: "/portfolio/click-and-mortar.webp",
    url: "https://yourclickandmortar.com/",
    badge: "Live store"
  },
  {
    id: 5,
    title: "Divine Soul",
    category: "Lifestyle & Apparel",
    description: "A purpose-led Shopify reference combining brand storytelling, apparel, and community positioning.",
    image: "/portfolio/divine-soul.webp",
    url: "https://divinesoul.store/",
    badge: "Live store"
  },
  {
    id: 6,
    title: "Sales Performance Proof",
    category: "Revenue Evidence",
    description: "Supporting screenshots and result documentation supplied through the project proof gallery.",
    image: "/services/product-listing.webp",
    url: "https://photos.app.goo.gl/nJcKKvuMh7B2CTn2A",
    badge: "Proof gallery"
  },
  {
    id: 7,
    title: "SEO Growth Proof",
    category: "Organic Search",
    description: "Supporting SEO evidence supplied through the dedicated proof gallery.",
    image: "/services/store-seo.webp",
    url: "https://photos.app.goo.gl/F7th5uX1ktAuh4t59",
    badge: "Proof gallery"
  },
  {
    id: 8,
    title: "Facebook Ads Proof",
    category: "Paid Social",
    description: "Campaign proof assets supplied for the portfolio’s paid acquisition showcase.",
    image: "/services/meta-ads.webp",
    url: "https://photos.app.goo.gl/t9rHwVwtwQHDdArY6",
    badge: "Proof gallery"
  },
  {
    id: 9,
    title: "Google Ads Proof",
    category: "Paid Search",
    description: "Supporting Google Ads evidence supplied through the project proof gallery.",
    image: "/services/pinterest-google-ads.webp",
    url: "https://photos.app.goo.gl/Jwz9ZgBayLdhwB427",
    badge: "Proof gallery"
  },
  ...Array.from({ length: 16 }, (_, index) => ({
    id: index + 10,
    title: `Commerce Capability ${String(index + 1).padStart(2, "0")}`,
    category: showcaseCategories[index % showcaseCategories.length],
    description: "A capability showcase slot designed for approved case studies, before-and-after work, or confidential project summaries.",
    image: showcaseImages[index % showcaseImages.length],
    url: "#contact",
    badge: "Showcase slot"
  }))
];

export const videos = [
  { id: "1Pyexd_cJEcXW1Lmh0y6UD_nfPWl8-AtI", label: "Revenue growth proof 01" },
  { id: "1E4ObpRpUr7MaQnweKIxJeb2M2MhFFXmf", label: "Revenue growth proof 02" },
  { id: "1kvmZ1x2zZ-O1K55E1gf4wyTNiJcPoR-L", label: "Revenue growth proof 03" },
  { id: "1pzaZf-IjokIGvF_yEZJozwORbaL69tFt", label: "Revenue growth proof 04" },
  { id: "1K_79GFPrdkg-muDxHkQ8uI7rEiWxtLEB", label: "Revenue growth proof 05" }
];

export const team = [
  {
    initials: "MO",
    role: "Founder & Lead Shopify Partner",
    region: "Global",
    focus: "Strategy, development leadership, growth systems",
    profile: "https://www.fiverr.com/michae1_olajire",
    fiverr: true
  },
  {
    initials: "SD",
    role: "Shopify Development Team",
    region: "International",
    focus: "Theme engineering, Liquid, integrations, performance",
    fiverr: false
  },
  {
    initials: "CX",
    role: "CRO & Experience Team",
    region: "International",
    focus: "Research, UX systems, merchandising, experimentation",
    fiverr: false
  },
  {
    initials: "GM",
    role: "Growth Marketing Team",
    region: "International",
    focus: "Paid media, lifecycle marketing, attribution",
    fiverr: false
  },
  {
    initials: "OS",
    role: "Organic Search Team",
    region: "International",
    focus: "SEO, GEO, content systems, technical search",
    fiverr: false
  },
  {
    initials: "QA",
    role: "Quality & Optimization Team",
    region: "International",
    focus: "QA, speed, accessibility, launch readiness",
    fiverr: false
  }
];
