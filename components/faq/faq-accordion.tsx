"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Le site m'appartient-il à 100% ?",
    answer: "Oui, absolument. Vous êtes propriétaire à 100% de votre site web, du code source et de tous les contenus. Aucune dépendance à long terme avec nous (sauf si vous choisissez un abonnement maintenance)."
  },
  {
    question: "Combien de temps prend la création d'un site ?",
    answer: "En moyenne, un site vitrine prend 2-3 semaines, un site complet 3-4 semaines, et un e-commerce 4-6 semaines. Les délais exacts dépendent de la complexité et de votre réactivité lors des validations."
  },
  {
    question: "Et si je veux changer une image ou un texte plus tard ?",
    answer: "Nous vous formons à utiliser votre site. Pour les modifications simples (textes, images), vous pourrez les faire vous-même. Pour des changements plus complexes, nous proposons un support et des forfaits maintenance."
  },
  {
    question: "Les tarifs incluent-ils l'hébergement et le nom de domaine ?",
    answer: "Oui, tous nos packages incluent 1 an d'hébergement performant et votre nom de domaine (.fr ou .com). Après la première année, le renouvellement est à votre charge (environ 100€/an)."
  },
  {
    question: "Le site sera-t-il optimisé pour mobile ?",
    answer: "Absolument ! Tous nos sites sont 100% responsive et optimisés pour tous les appareils (mobiles, tablettes, desktop). Plus de 60% du trafic vient du mobile, c'est notre priorité."
  },
  {
    question: "Est-ce que le SEO est inclus ?",
    answer: "Oui, nous intégrons les bases du SEO : structure HTML optimisée, balises meta, vitesse de chargement, sitemap. Pour du SEO avancé (contenu, backlinks), nous proposons des prestations complémentaires."
  },
  {
    question: "Puis-je payer en plusieurs fois ?",
    answer: "Oui, nous proposons un paiement en 3 fois : 30% à la signature, 40% à la validation du design, 30% à la mise en ligne. Pour les projets >5000€, d'autres arrangements sont possibles."
  },
  {
    question: "Que se passe-t-il si je ne suis pas satisfait ?",
    answer: "Nous offrons des révisions incluses dans chaque package. Si malgré cela vous n'êtes pas satisfait, nous proposons une garantie satisfait ou remboursé sous conditions (voir CGV)."
  },
  {
    question: "Proposez-vous de la maintenance après la mise en ligne ?",
    answer: "Oui ! Nous proposons des forfaits maintenance mensuels (à partir de 50€/mois) incluant : mises à jour, sauvegardes, support prioritaire, et petites modifications."
  },
  {
    question: "Dois-je fournir les textes et images ?",
    answer: "Idéalement oui, vous connaissez mieux votre activité. Mais nous pouvons vous aider à structurer vos contenus et proposons des services de rédaction et de photos/illustrations si besoin (supplément)."
  }
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-semibold">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Vous ne trouvez pas la réponse à votre question ?
          </p>
          <a
            href="/contact"
            className="text-primary hover:underline font-medium"
          >
            Contactez-nous →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
