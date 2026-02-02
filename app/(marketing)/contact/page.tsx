import { ContactHero } from "@/components/contact/contact-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";
import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "Contact | Veridian",
  description: "Discutons de votre projet web. Réponse sous 24h garantie."
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <ContactHero />
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
