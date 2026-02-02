"use client";

import { motion } from "framer-motion";
import { Zap, Heart, DollarSign, Clock } from "lucide-react";

const advantages = [
  {
    icon: Zap,
    title: "Réactivité",
    description: "Réponse sous 24h, livraison en 2-4 semaines. Pas d'attente interminable."
  },
  {
    icon: DollarSign,
    title: "Prix Transparents",
    description: "Packages clairs affichés. Pas de surprise, pas de dépassement de budget."
  },
  {
    icon: Heart,
    title: "Suivi Personnalisé",
    description: "Un interlocuteur unique qui vous accompagne du début à la fin."
  },
  {
    icon: Clock,
    title: "Support Inclus",
    description: "3 mois de support et formations inclus pour prendre en main votre site."
  }
];

export function UnfairAdvantageSection() {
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
              Pourquoi{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                nous choisir
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Notre approche unique pour votre réussite
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card border border-border rounded-xl p-6 h-full flex flex-col items-center text-center transition-all hover:shadow-lg hover:border-primary/50 hover:scale-105">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <advantage.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                <p className="text-sm text-muted-foreground">{advantage.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
