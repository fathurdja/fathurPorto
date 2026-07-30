"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Briefcase,
  GraduationCap,
  Code2,
  Coffee,
  FolderOpen,
  Award,
} from "lucide-react";
import type { Profile } from "@/lib/types";

const stats = [
  { icon: FolderOpen, label: "Projects", value: "20+" },
  { icon: Briefcase, label: "Experience", value: "6+ Years" },
  { icon: Coffee, label: "Cups of Coffee", value: "∞" },
  { icon: Award, label: "Certifications", value: "10+" },
];

export default function AboutSection({ profile }: { profile: Profile }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-white/50 dark:bg-dark-surface overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary dark:text-secondary mb-4 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20">
            {"// tentang saya"}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary dark:text-dark-text">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Photo & Decorations */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Photo Container */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Code2 className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <p className="text-lg font-medium opacity-80">
                      {profile.name}
                    </p>
                    <p className="text-sm opacity-60">{profile.title}</p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 dark:bg-secondary/10 rounded-2xl -z-10 animate-float" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-tertiary/30 dark:bg-tertiary/10 rounded-2xl -z-10 animate-float-reverse" />

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-6 top-8 px-4 py-2 bg-white dark:bg-dark-card rounded-xl shadow-lg border border-tertiary/30 dark:border-dark-border"
              >
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-text-primary dark:text-dark-text">
                    Cum Laude
                  </span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -left-6 bottom-8 px-4 py-2 bg-white dark:bg-dark-card rounded-xl shadow-lg border border-tertiary/30 dark:border-dark-border"
              >
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-medium text-text-primary dark:text-dark-text">
                    6+ Years Exp
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary dark:text-dark-text mb-6">
              Passionate developer yang menciptakan{" "}
              <span className="text-gradient">solusi digital</span> inovatif
            </h3>

            <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-6">
              {profile.bio}
            </p>

            <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-8">
              Saya percaya bahwa teknologi yang baik harus tidak hanya berfungsi
              dengan sempurna, tetapi juga memberikan pengalaman yang
              menyenangkan bagi penggunanya. Setiap proyek yang saya kerjakan
              selalu mengutamakan kualitas, performa, dan user experience.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="p-4 rounded-2xl bg-background/50 dark:bg-dark-card border border-tertiary/30 dark:border-dark-border card-hover"
                >
                  <stat.icon className="w-6 h-6 text-primary dark:text-secondary mb-2" />
                  <p className="text-2xl font-bold text-text-primary dark:text-dark-text">
                    {stat.value}
                  </p>
                  <p className="text-sm text-text-muted dark:text-dark-text-secondary">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
