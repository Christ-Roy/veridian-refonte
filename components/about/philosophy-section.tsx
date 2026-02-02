"use client";

import { motion } from "framer-motion";
import { Target, Heart, Zap } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Fonctionnel avant Joli",
    description: "Un beau site qui ne convertit pas est inutile. On privilégie toujours la performance et les résultats."
  },
  {
    icon: Heart,
    title: "Transparence Totale",
    description: "Prix clairs, délais réalistes, communication honnête. Pas de mauvaise surprise."
  },
  {
    icon: Zap,
    title: "Rapidité d'Exécution",
    description: "Votre temps est précieux. On livre vite sans compromettre la qualité."
  }
];

export function PhilosophySection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Notre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Philosophie
              </span>
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-card border border-border rounded-xl p-8 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
