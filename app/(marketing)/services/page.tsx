import { ServicesHero } from "@/components/services/services-hero";
import { PackagesSection } from "@/components/services/packages-section";
import { ProcessSection } from "@/components/services/process-section";
import { IncludedSection } from "@/components/services/included-section";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "Nos Services | Veridian",
  description: "Création de sites web, e-commerce et refonte. Des packages clairs adaptés à chaque besoin."
};

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <ServicesHero />
      <PackagesSection />
      <IncludedSection />
      <ProcessSection />
      <CTASection />
      <Footer />
    </div>
  );
}
