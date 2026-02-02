import { FAQHero } from "@/components/faq/faq-hero";
import { FAQAccordion } from "@/components/faq/faq-accordion";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "FAQ | Veridian",
  description: "Questions fréquentes sur nos services web : délais, tarifs, propriété, etc."
};

export default function FAQPage() {
  return (
    <div className="bg-background">
      <FAQHero />
      <FAQAccordion />
      <CTASection />
      <Footer />
    </div>
  );
}
