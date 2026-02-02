"use client";

import { motion } from "framer-motion";
import { Server, Shield, Zap, Users, Search, GraduationCap } from "lucide-react";

const included = [
  {
    icon: Server,
    title: "Hébergement",
    description: "1 an d'hébergement performant inclus"
  },
  {
    icon: Shield,
    title: "Nom de Domaine",
    description: "Votre .fr ou .com offert la première année"
  },
  {
    icon: Zap,
    title: "Performances",
    description: "Optimisation vitesse & mobile"
  },
  {
    icon: Search,
    title: "SEO",
    description: "Référencement naturel de base"
  },
  {
    icon: GraduationCap,
    title: "Formation",
    description: "Prise en main complète de votre site"
  },
  {
    icon: Users,
    title: "Support",
    description: "Assistance technique incluse"
  }
];

export function IncludedSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Tout est{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Inclus
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Aucun frais caché, tout ce dont vous avez besoin
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {included.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="bg-card border border-border rounded-xl p-6 h-full flex flex-col items-center text-center hover:shadow-lg hover:border-primary/50 transition-all">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
