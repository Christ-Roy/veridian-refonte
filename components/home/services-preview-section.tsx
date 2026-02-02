"use client";

import { motion } from "framer-motion";
import { Globe, ShoppingCart, Wrench, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const services = [
  {
    icon: Globe,
    title: "Site Vitrine",
    description: "Site professionnel pour présenter votre activité et attirer des clients",
    features: [
      "Design moderne & responsive",
      "Optimisé SEO",
      "Formulaire de contact",
      "Hébergement inclus",
      "Formation à la prise en main"
    ],
    price: "À partir de 1 500€",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Boutique en ligne complète pour vendre vos produits 24/7",
    features: [
      "Catalogue produits illimité",
      "Paiement sécurisé",
      "Gestion des stocks",
      "Tableau de bord admin",
      "Support client intégré"
    ],
    price: "À partir de 3 500€",
    color: "from-purple-500 to-pink-500",
    popular: true
  },
  {
    icon: Wrench,
    title: "Refonte & Maintenance",
    description: "Modernisez votre site existant et assurez sa pérennité",
    features: [
      "Analyse de l'existant",
      "Refonte complète",
      "Migration de contenu",
      "Mises à jour régulières",
      "Support prioritaire"
    ],
    price: "Sur devis",
    color: "from-orange-500 to-red-500"
  }
];

export function ServicesPreviewSection() {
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
              Nos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Services
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Des solutions adaptées à chaque besoin
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 right-6 z-10">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                    ⭐ POPULAIRE
                  </div>
                </div>
              )}

              <div className={`
                relative bg-card border rounded-2xl p-8 h-full flex flex-col
                transition-all duration-300
                ${service.popular 
                  ? 'border-primary shadow-lg shadow-primary/20 scale-105' 
                  : 'border-border hover:border-primary/50 hover:shadow-lg'
                }
              `}>
                {/* Icon with Gradient */}
                <div className="mb-6">
                  <div className={`
                    w-16 h-16 rounded-2xl flex items-center justify-center
                    bg-gradient-to-br ${service.color}
                  `}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-6 flex-grow">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className={`
                        w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
                        bg-gradient-to-br ${service.color}
                      `}>
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="pt-6 border-t border-border">
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-2xl font-bold">{service.price}</span>
                  </div>
                  <Link href="/services">
                    <Button 
                      variant={service.popular ? "default" : "outline"}
                      className="w-full group"
                    >
                      En savoir plus
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to Services Page */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button size="lg" variant="outline">
              Voir tous nos services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
