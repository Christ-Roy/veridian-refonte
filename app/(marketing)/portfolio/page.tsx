import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "Portfolio | Veridian",
  description: "Découvrez nos réalisations web : sites vitrines, e-commerce et applications."
};

export default function PortfolioPage() {
  return (
    <div className="bg-background">
      <PortfolioHero />
      <ProjectsGrid />
      <CTASection />
      <Footer />
    </div>
  );
}
