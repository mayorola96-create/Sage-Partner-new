import { AboutFounder } from "@/components/about-founder";
import { ContactSection } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { LogoBanner } from "@/components/logo-banner";
import { MetricsSection } from "@/components/metrics";
import { Navigation } from "@/components/navigation";
import { PortfolioSection } from "@/components/portfolio";
import { ReviewsSection } from "@/components/reviews";
import { ServicesSection } from "@/components/services";
import { SkillsSection } from "@/components/skills";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { TeamSection } from "@/components/team";
import { VideoProofSection } from "@/components/video-proof";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <LogoBanner />
      <Navigation />
      <main>
        <Hero />
        <AboutFounder />
        <SkillsSection />
        <MetricsSection />
        <ServicesSection />
        <ReviewsSection />
        <PortfolioSection />
        <VideoProofSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
