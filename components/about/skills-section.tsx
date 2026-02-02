"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Next.js", category: "Framework" },
  { name: "React", category: "Front-end" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "WordPress", category: "CMS" },
  { name: "Shopify", category: "E-commerce" },
  { name: "Figma", category: "Design" },
  { name: "Vercel", category: "Hébergement" },
  { name: "SEO", category: "Marketing" }
];

export function SkillsSection() {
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
              Notre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Expertise
              </span>
            </h2>
            <p className="text-muted-foreground">
              Technologies modernes pour des résultats exceptionnels
            </p>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="bg-card border border-border rounded-lg px-6 py-3 hover:shadow-lg hover:border-primary/50 transition-all">
                <div className="font-semibold">{skill.name}</div>
                <div className="text-xs text-muted-foreground">{skill.category}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
