"use client";

import { motion } from "framer-motion";
import { MessageSquare, Palette, Code, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Brief & Découverte",
    description: "Nous discutons de vos objectifs, votre cible et vos besoins spécifiques.",
    duration: "2-3 jours"
  },
  {
    number: "02",
    icon: Palette,
    title: "Design & Maquettes",
    description: "Création des maquettes visuelles pour validation avant développement.",
    duration: "5-7 jours"
  },
  {
    number: "03",
    icon: Code,
    title: "Développement",
    description: "Intégration du design, fonctionnalités et optimisations techniques.",
    duration: "7-14 jours"
  },
  {
    number: "04",
    icon: Rocket,
    title: "Mise en Ligne",
    description: "Tests finaux, formation et déploiement de votre site en production.",
    duration: "2-3 jours"
  }
];

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Notre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Processus
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              4 étapes claires pour un résultat parfait
            </p>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-card border border-border rounded-2xl p-8 h-full hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <div className="text-5xl font-bold text-primary/10 mb-2">
                        {step.number}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                      <p className="text-muted-foreground mb-3">
                        {step.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {step.duration}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border">
              <span className="text-sm text-muted-foreground">Délai total :</span>
              <span className="text-lg font-bold text-primary">2-4 semaines</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
