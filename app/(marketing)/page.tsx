import { HeroSection } from "@/components/home/hero-section";
import { ProblemSolutionSection } from "@/components/home/problem-solution-section";
import { ServicesPreviewSection } from "@/components/home/services-preview-section";
import { UnfairAdvantageSection } from "@/components/home/unfair-advantage-section";
import { SocialProofSection } from "@/components/home/social-proof-section";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/block/footer-section";

export default function Home() {
  return (
    <div className="bg-background">
      <HeroSection />
      <ProblemSolutionSection />
      <ServicesPreviewSection />
      <UnfairAdvantageSection />
      <SocialProofSection />
      <CTASection />
      <Footer />
    </div>
  );
}
