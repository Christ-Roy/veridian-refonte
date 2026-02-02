"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Pack Présence",
    subtitle: "Site One-Page",
    price: "1 500€",
    description: "Idéal pour lancer votre présence en ligne rapidement",
    features: [
      "1 page complète (sections multiples)",
      "Design moderne & responsive",
      "Formulaire de contact",
      "Optimisation SEO de base",
      "Hébergement 1 an inclus",
      "Nom de domaine inclus",
      "Formation à la prise en main",
      "Support 3 mois",
      "2 révisions incluses"
    ],
    color: "from-blue-500 to-cyan-500",
    popular: false
  },
  {
    name: "Pack Croissance",
    subtitle: "Site Complet + Blog",
    price: "2 500€",
    description: "Pour développer votre visibilité et attirer des clients",
    features: [
      "Site multi-pages (jusqu'à 7 pages)",
      "Blog intégré",
      "Design sur mesure",
      "Optimisation SEO avancée",
      "Hébergement 1 an inclus",
      "Nom de domaine inclus",
      "Formulaires avancés",
      "Intégration réseaux sociaux",
      "Analytics & tracking",
      "Formation complète",
      "Support 6 mois",
      "Révisions illimitées"
    ],
    color: "from-purple-500 to-pink-500",
    popular: true
  },
  {
    name: "Pack E-commerce",
    subtitle: "Boutique en Ligne",
    price: "3 500€",
    description: "Solution complète pour vendre vos produits 24/7",
    features: [
      "Boutique complète",
      "Catalogue produits illimité",
      "Paiement sécurisé (Stripe/PayPal)",
      "Gestion des stocks",
      "Tableau de bord admin",
      "Optimisation SEO produits",
      "Hébergement 1 an inclus",
      "Nom de domaine inclus",
      "Emails transactionnels",
      "Support client intégré",
      "Formation e-commerce",
      "Support 12 mois",
      "Maintenance incluse"
    ],
    color: "from-orange-500 to-red-500",
    popular: false
  }
];

export function PackagesSection() {
  return (
    <section className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Choisissez votre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Package
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Des offres adaptées à chaque étape de votre développement
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-1.5 rounded-full text-sm font-bold">
                    ⭐ PLUS POPULAIRE
                  </div>
                </div>
              )}

              <div className={`
                relative bg-card border rounded-2xl p-8 h-full flex flex-col
                ${pkg.popular 
                  ? 'border-primary shadow-xl shadow-primary/20 scale-105' 
                  : 'border-border hover:border-primary/50 hover:shadow-lg'
                }
                transition-all duration-300
              `}>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{pkg.subtitle}</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold">{pkg.price}</span>
                    <span className="text-muted-foreground">HT</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{pkg.description}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact">
                  <Button 
                    variant={pkg.popular ? "default" : "outline"}
                    className="w-full group"
                    size="lg"
                  >
                    Choisir ce package
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Besoin d'un projet sur mesure ?
          </p>
          <Link href="/contact">
            <Button size="lg" variant="outline">
              Demander un devis personnalisé
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
