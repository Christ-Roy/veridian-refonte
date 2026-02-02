"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
  {
    title: "Bella Napoli - Pizzeria",
    category: "Site Vitrine + Réservation",
    description: "Site moderne pour une pizzeria locale avec système de réservation en ligne intégré.",
    challenge: "Attirer plus de clients et faciliter les réservations",
    solution: "Design appétissant, bouton de réservation visible, menu interactif",
    results: [
      "+40% de réservations en ligne",
      "Temps de chargement <1s",
      "100% responsive"
    ],
    tags: ["Next.js", "Tailwind", "Reservations"],
    image: "/placeholder-project-1.jpg",
    color: "from-red-500 to-orange-500"
  },
  {
    title: "FitCoach Pro - Coach Sportif",
    category: "Site Vitrine + Blog",
    description: "Site professionnel pour un coach sportif avec blog et système de prise de rendez-vous.",
    challenge: "Se démarquer dans un marché saturé",
    solution: "Photos avant/après, témoignages clients, blog SEO-friendly",
    results: [
      "+150% de demandes de rendez-vous",
      "Top 3 Google en 3 mois",
      "5000+ visiteurs/mois"
    ],
    tags: ["WordPress", "SEO", "Blog"],
    image: "/placeholder-project-2.jpg",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Artisan Bois - Menuisier",
    category: "Site Vitrine + Portfolio",
    description: "Showcase des réalisations d'un artisan menuisier avec formulaire de devis.",
    challenge: "Montrer le savoir-faire et obtenir des demandes de devis",
    solution: "Galerie photos haute qualité, études de cas détaillées",
    results: [
      "+60% de demandes de devis",
      "Taux de conversion 12%",
      "Retour sur investissement en 2 mois"
    ],
    tags: ["React", "Galerie", "Devis"],
    image: "/placeholder-project-3.jpg",
    color: "from-amber-500 to-yellow-500"
  }
];

export function ProjectsGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Project Image */}
                <div className={`order-2 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className={`aspect-video rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                    <span className="text-6xl font-bold text-white opacity-20">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className={`order-1 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-6">{project.description}</p>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-1">Le Défi</h4>
                      <p className="text-sm">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-1">La Solution</h4>
                      <p className="text-sm">{project.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">Résultats</h4>
                    <ul className="space-y-2">
                      {project.results.map((result, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          <span className="font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-20"
        >
          <div className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl bg-muted/50 border border-border">
            <h3 className="text-2xl font-bold">Votre projet ici ?</h3>
            <p className="text-muted-foreground max-w-md">
              Discutons de votre projet et voyons comment nous pouvons vous aider à atteindre vos objectifs
            </p>
            <Link href="/contact">
              <Button size="lg" className="group">
                Démarrer votre projet
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
