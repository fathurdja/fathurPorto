"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import type { Experience } from "@/lib/types";

export default function ExperienceSection({
  experience,
}: {
  experience: Experience[];
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="relative py-24 lg:py-32 bg-background dark:bg-dark-bg overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tertiary to-transparent" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary dark:text-secondary mb-4 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20">
            {"// pengalaman"}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary dark:text-dark-text">
            My <span className="text-gradient">Experience</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Perjalanan karier profesional dan pendidikan yang membentuk keahlian
            saya.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-tertiary" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="relative pl-12 sm:pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 sm:left-4 top-6">
                  <div className="relative">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-lg ${
                        exp.type === "work"
                          ? "bg-gradient-to-br from-primary to-secondary"
                          : "bg-gradient-to-br from-purple-500 to-pink-500"
                      }`}
                    >
                      {exp.type === "work" ? (
                        <Briefcase className="w-4 h-4 text-white" />
                      ) : (
                        <GraduationCap className="w-4 h-4 text-white" />
                      )}
                    </div>
                    {/* Pulse ring */}
                    {i === 0 && (
                      <div className="absolute inset-0 rounded-xl bg-primary/30 animate-ping" />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border card-hover shadow-sm">
                  {/* Type Badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        exp.type === "work"
                          ? "bg-primary/10 text-primary dark:text-secondary"
                          : "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
                      }`}
                    >
                      {exp.type === "work" ? "Pekerjaan" : "Pendidikan"}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary dark:text-dark-text mb-1">
                    {exp.role}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted dark:text-dark-text-secondary mb-4">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
