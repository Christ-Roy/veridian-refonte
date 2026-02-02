import { AboutHero } from "@/components/about/about-hero";
import { StorySection } from "@/components/about/story-section";
import { PhilosophySection } from "@/components/about/philosophy-section";
import { SkillsSection } from "@/components/about/skills-section";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "À Propos | Veridian",
  description: "Découvrez l'histoire et la philosophie derrière Veridian, votre partenaire web."
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <AboutHero />
      <StorySection />
      <PhilosophySection />
      <SkillsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
