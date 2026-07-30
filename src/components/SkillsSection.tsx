"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code,
  Server,
  Wrench,
  Palette,
  Globe,
  Database,
  GitBranch,
  Webhook,
  Container,
  PenTool,
} from "lucide-react";
import type { Skill } from "@/lib/types";

const iconMap: Record<string, React.ElementType> = {
  code: Code,
  component: Globe,
  globe: Globe,
  palette: Palette,
  server: Server,
  database: Database,
  "git-branch": GitBranch,
  container: Container,
  figma: PenTool,
  webhook: Webhook,
};

const categoryColors: Record<string, string> = {
  Frontend: "from-blue-500 to-cyan-500",
  Backend: "from-green-500 to-emerald-500",
  Tools: "from-orange-500 to-amber-500",
  Design: "from-purple-500 to-pink-500",
};

const categoryBg: Record<string, string> = {
  Frontend: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800",
  Backend: "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800",
  Tools: "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800",
  Design: "bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800",
};

export default function SkillsSection({ skills }: { skills: Skill[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section
      id="skills"
      className="relative py-24 lg:py-32 bg-white/50 dark:bg-dark-surface overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tertiary to-transparent" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary dark:text-secondary mb-4 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20">
            {"// keahlian"}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary dark:text-dark-text">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Teknologi dan tools yang saya kuasai untuk membangun solusi digital
            yang berkualitas.
          </p>
        </motion.div>

        {/* Skills by Category */}
        <div className="space-y-12">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + catIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-1 h-8 rounded-full bg-gradient-to-b ${
                    categoryColors[category] || "from-primary to-secondary"
                  }`}
                />
                <h3 className="text-xl font-bold text-text-primary dark:text-dark-text">
                  {category}
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-tertiary/50 to-transparent" />
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill, i) => {
                    const Icon = iconMap[skill.icon] || Code;
                    return (
                      <motion.div
                        key={skill.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          duration: 0.4,
                          delay: 0.3 + catIndex * 0.1 + i * 0.05,
                        }}
                        className={`group p-4 rounded-2xl border card-hover ${
                          categoryBg[category] ||
                          "bg-white dark:bg-dark-card border-tertiary/30 dark:border-dark-border"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
                              categoryColors[category] || "from-primary to-secondary"
                            } flex items-center justify-center shadow-sm`}
                          >
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-mono text-sm font-semibold text-text-primary dark:text-dark-text">
                              {skill.name}
                            </h4>
                            <p className="text-xs text-text-muted dark:text-dark-text-secondary">
                              {skill.level}%
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-1.5 bg-gray-200 dark:bg-dark-bg rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={
                              isInView ? { width: `${skill.level}%` } : {}
                            }
                            transition={{
                              duration: 1,
                              delay: 0.5 + catIndex * 0.1 + i * 0.05,
                              ease: "easeOut",
                            }}
                            className={`h-full rounded-full bg-gradient-to-r ${
                              categoryColors[category] || "from-primary to-secondary"
                            }`}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
