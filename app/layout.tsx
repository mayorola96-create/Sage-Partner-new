import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sagesolution.online"),
  title: {
    default: "Sage Partner | Shopify Growth Consultancy",
    template: "%s | Sage Partner"
  },
  description: "Sage Partner builds, optimizes, and scales Shopify stores through premium development, conversion optimization, search, paid media, and ecommerce growth systems.",
  keywords: [
    "Shopify agency",
    "Shopify development",
    "Shopify growth consultancy",
    "Shopify SEO",
    "conversion rate optimization",
    "ecommerce strategy"
  ],
  authors: [{ name: "Sage Partner" }],
  creator: "Sage Partner",
  publisher: "Sage Partner",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Sage Partner | Shopify Growth Consultancy",
    description: "Premium Shopify development, optimization, marketing, and revenue growth systems for ambitious ecommerce brands.",
    siteName: "Sage Partner",
    images: [{ url: "/assets/sage-partner-logo.png", width: 520, height: 520, alt: "Sage Partner logo" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Sage Partner | Shopify Growth Consultancy",
    description: "Premium Shopify development, optimization, marketing, and revenue growth systems.",
    images: ["/assets/sage-partner-logo.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
  colorScheme: "dark"
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Sage Partner",
  url: "https://sagesolution.online",
  logo: "https://sagesolution.online/assets/sage-partner-logo.png",
  description: "A Shopify growth consultancy providing ecommerce development, conversion optimization, SEO, paid media, and growth strategy.",
  founder: {
    "@type": "Person",
    name: "Michael Olajire",
    sameAs: [
      "https://www.fiverr.com/michae1_olajire",
      "https://www.linkedin.com/in/michael-olajire-65a5842b6",
      "https://x.com/Sage_Glyph"
    ]
  },
  foundingDate: "2019",
  areaServed: "Worldwide",
  email: ["michaelolajire03@gmail.com", "Michael@sagesolution.online"],
  sameAs: [
    "https://www.fiverr.com/michae1_olajire",
    "https://www.linkedin.com/in/michael-olajire-65a5842b6",
    "https://x.com/Sage_Glyph"
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-canvas">
      <body>
        {children}
        <Script id="sage-partner-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </body>
    </html>
  );
}
