"use client";

import { motion } from "framer-motion";
import { Mail, Calendar, Clock, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@veridian.fr",
    description: "Réponse sous 24h"
  },
  {
    icon: Clock,
    title: "Horaires",
    value: "Lun - Ven",
    description: "9h - 18h (heure de Paris)"
  },
  {
    icon: Calendar,
    title: "Calendly",
    value: "Réservez un appel",
    description: "15 min de découverte gratuit",
    cta: true
  }
];

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold mb-4">Autres moyens de contact</h2>
        <p className="text-muted-foreground">
          Choisissez le canal qui vous convient le mieux. Nous sommes là pour vous aider !
        </p>
      </div>

      <div className="space-y-4">
        {contactMethods.map((method, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <method.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold mb-1">{method.title}</h3>
                  <p className="text-lg font-medium mb-1">{method.value}</p>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                  {method.cta && (
                    <Button variant="outline" size="sm" className="mt-3">
                      <Calendar className="mr-2 w-4 h-4" />
                      Réserver un créneau
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FAQ Link */}
      <div className="bg-muted/50 border border-border rounded-xl p-6">
        <div className="flex items-start gap-4">
          <MessageSquare className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold mb-2">Questions fréquentes</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Consultez notre FAQ pour des réponses rapides aux questions courantes.
            </p>
            <Button variant="link" className="p-0 h-auto">
              Voir la FAQ →
            </Button>
          </div>
        </div>
      </div>

      {/* Trust */}
      <div className="pt-6 border-t border-border">
        <div className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Réponse garantie sous 24h ouvrées</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Audit gratuit sans engagement</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Devis personnalisé en 48h</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
