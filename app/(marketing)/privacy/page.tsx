import { Footer } from "@/components/block/footer-section";

export const metadata = {
  title: "Politique de Confidentialité | Veridian",
  description: "Comment nous protégeons vos données personnelles."
};

export default function PrivacyPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto prose prose-gray dark:prose-invert">
          <h1>Politique de Confidentialité</h1>
          
          <p>
            Chez Veridian, nous prenons la protection de vos données personnelles très au sérieux.
            Cette politique explique comment nous collectons, utilisons et protégeons vos informations.
          </p>

          <h2>Données collectées</h2>
          <p>
            Lorsque vous utilisez notre formulaire de contact, nous collectons :
          </p>
          <ul>
            <li>Votre nom</li>
            <li>Votre adresse email</li>
            <li>Le contenu de votre message</li>
            <li>Éventuellement votre numéro de téléphone si vous le fournissez</li>
          </ul>

          <h2>Utilisation des données</h2>
          <p>
            Vos données sont utilisées uniquement pour :
          </p>
          <ul>
            <li>Répondre à vos demandes</li>
            <li>Vous envoyer des devis personnalisés</li>
            <li>Améliorer nos services</li>
          </ul>
          <p>
            <strong>Nous ne vendons jamais vos données à des tiers.</strong>
          </p>

          <h2>Conservation des données</h2>
          <p>
            Vos données sont conservées pendant 3 ans maximum, ou jusqu'à ce que vous
            demandiez leur suppression.
          </p>

          <h2>Cookies</h2>
          <p>
            Ce site utilise des cookies essentiels pour son fonctionnement. Aucun cookie
            de tracking publicitaire n'est utilisé.
          </p>

          <h2>Vos droits</h2>
          <p>
            Conformément au RGPD, vous disposez des droits suivants :
          </p>
          <ul>
            <li>Droit d'accès à vos données</li>
            <li>Droit de rectification</li>
            <li>Droit à l'effacement</li>
            <li>Droit d'opposition</li>
            <li>Droit à la portabilité</li>
          </ul>
          <p>
            Pour exercer ces droits, contactez-nous à : contact@veridian.fr
          </p>

          <h2>Sécurité</h2>
          <p>
            Nous mettons en œuvre toutes les mesures techniques et organisationnelles
            appropriées pour protéger vos données contre tout accès non autorisé, perte
            ou destruction.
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
