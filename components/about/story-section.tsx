"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function StorySection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <span className="text-6xl font-bold text-primary-foreground">V</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-6">Pourquoi Veridian ?</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Veridian est née d'une passion pour le développement web et d'une conviction :
                chaque entreprise mérite un site web qui lui ressemble et qui performe.
              </p>
              <p>
                Nous avons constaté que trop d'entrepreneurs sont perdus face à la technique,
                confrontés à des devis flous et des délais interminables. Notre mission est simple :
                rendre le web accessible, transparent et efficace.
              </p>
              <p className="font-semibold text-foreground">
                Nous ne créons pas juste des sites, nous construisons des outils de croissance.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
