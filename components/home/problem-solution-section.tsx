"use client";

import { motion } from "framer-motion";
import { AlertCircle, Check, Zap } from "lucide-react";

const problems = [
  {
    icon: AlertCircle,
    problem: "Votre site actuel est lent et ne vous apporte pas de clients",
    solution: "Nous créons des sites ultra-rapides optimisés pour la conversion"
  },
  {
    icon: AlertCircle,
    problem: "La technique est trop complexe, vous ne savez pas par où commencer",
    solution: "Nous gérons tout de A à Z : design, développement, hébergement"
  },
  {
    icon: AlertCircle,
    problem: "Les devis sont flous et les budgets explosent",
    solution: "Packages clairs, prix transparents, pas de surprise"
  }
];

export function ProblemSolutionSection() {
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
              On comprend vos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                frustrations
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Et on a les solutions pour y remédier
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-card border border-border rounded-2xl p-8 h-full flex flex-col transition-all hover:shadow-lg hover:border-primary/50">
                {/* Problem */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    Le problème :
                  </p>
                  <p className="font-semibold">
                    {item.problem}
                  </p>
                </div>

                {/* Divider */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <Zap className="w-5 h-5 text-primary bg-card px-2" />
                  </div>
                </div>

                {/* Solution */}
                <div className="mt-auto">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                    <Check className="w-6 h-6 text-green-500" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    Notre solution :
                  </p>
                  <p className="font-semibold text-primary">
                    {item.solution}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
