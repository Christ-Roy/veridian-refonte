import { PricingHero } from "@/components/pricing/pricing-hero";
import { PackagesSection } from "@/components/services/packages-section";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "Tarifs | Veridian",
  description: "Packages clairs et prix transparents pour votre site web. À partir de 1500€."
};

export default function PricingPage() {
  return (
    <div className="bg-background">
      <PricingHero />
      <PackagesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
