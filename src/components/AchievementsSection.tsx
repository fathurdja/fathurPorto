"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";
import Image from "next/image";
import type { Achievement } from "@/lib/types";

export default function AchievementsSection({
  achievements,
}: {
  achievements: Achievement[];
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (!achievements || achievements.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      className="relative py-24 lg:py-32 bg-background dark:bg-dark-bg overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-transparent via-tertiary to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary dark:text-secondary mb-4 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20">
            {"// achievements & certifications"}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary dark:text-dark-text">
            My <span className="text-gradient">Achievements</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            A collection of my recent awards, competitions, and certifications.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, i) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCard({
  achievement,
  index,
  isInView,
}: {
  achievement: Achievement;
  index: number;
  isInView: boolean;
}) {
  const isPdf = achievement.image?.endsWith(".pdf");
  const linkTarget = achievement.file || achievement.image || achievement.link;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      className="group relative bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-tertiary/30 dark:border-dark-border card-hover"
    >
      {/* Image / Gradient */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
        {!isPdf && achievement.image ? (
          <Image
            src={achievement.image}
            alt={achievement.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <Award className="w-20 h-20 text-primary/40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Category */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-black/30 backdrop-blur-sm rounded-lg text-xs font-medium text-white capitalize">
          {achievement.category}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {linkTarget && (
            <a
              href={linkTarget}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="View Document"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-text-primary dark:text-dark-text mb-2 group-hover:text-primary dark:group-hover:text-secondary transition-colors">
          {achievement.title}
        </h3>
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
          {achievement.description}
        </p>
      </div>
    </motion.div>
  );
}
