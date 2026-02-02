"use client";

import { motion } from "framer-motion";

export function PricingHero() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Tarifs{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Transparents
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Des packages clairs, sans surprise. Choisissez celui qui correspond à vos besoins.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
