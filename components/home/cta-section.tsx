"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-grid-white/[0.2] bg-grid-pattern" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center text-primary-foreground">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Prêt à transformer votre présence en ligne ?
              </h2>
              <p className="text-lg sm:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Obtenez un audit gratuit de votre situation et découvrez comment
                nous pouvons vous aider à atteindre vos objectifs.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    variant="secondary"
                    className="group text-lg px-8 py-6 h-auto"
                  >
                    Demander un audit gratuit
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="group text-lg px-8 py-6 h-auto bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Calendar className="mr-2 w-5 h-5" />
                    Réserver un appel
                  </Button>
                </Link>
              </div>

              {/* Trust Message */}
              <p className="mt-8 text-sm opacity-75">
                Aucun engagement • Réponse sous 24h • Satisfait ou remboursé
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary-foreground/10 rounded-full blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
