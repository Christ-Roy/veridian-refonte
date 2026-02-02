import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "Mentions Légales | Veridian",
  description: "Informations légales et coordonnées de Veridian."
};

export default function LegalPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto prose prose-gray dark:prose-invert">
          <h1>Mentions Légales</h1>
          
          <h2>Éditeur du site</h2>
          <p>
            <strong>Veridian</strong><br />
            Agence de création de sites web<br />
            Email : contact@veridian.fr
          </p>

          <h2>Hébergement</h2>
          <p>
            Ce site est hébergé par :<br />
            <strong>Vercel Inc.</strong><br />
            440 N Barranca Ave #4133<br />
            Covina, CA 91723, États-Unis
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L'ensemble du contenu de ce site (textes, images, vidéos, logos) est la propriété
            exclusive de Veridian, sauf mention contraire. Toute reproduction sans autorisation
            est interdite.
          </p>

          <h2>Protection des données personnelles</h2>
          <p>
            Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de
            suppression de vos données personnelles. Pour exercer ce droit, contactez-nous à
            contact@veridian.fr.
          </p>

          <p className="text-sm text-muted-foreground mt-8">
            Dernière mise à jour : Février 2026
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
