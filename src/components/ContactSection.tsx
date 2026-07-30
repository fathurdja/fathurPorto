"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, Phone, MapPin, CheckCircle, Loader2 } from "lucide-react";
import type { Profile } from "@/lib/types";

export default function ContactSection({ profile }: { profile: Profile }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
    "idle"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    setTimeout(() => {
      setFormState("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setFormState("idle"), 3000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-white/50 dark:bg-dark-surface overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tertiary to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary dark:text-secondary mb-4 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20">
            {"// kontak"}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary dark:text-dark-text">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Punya proyek menarik atau ingin berkolaborasi? Jangan ragu untuk
            menghubungi saya.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white">
              <h3 className="text-xl font-bold mb-6">Informasi Kontak</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Email</p>
                    <p className="font-medium">{profile.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Phone</p>
                    <p className="font-medium">{profile.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Location</p>
                    <p className="font-medium">{profile.location}</p>
                  </div>
                </div>
              </div>

              {/* Decorative dots */}
              <div className="mt-8 flex gap-1.5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-white/20"
                  />
                ))}
              </div>
            </div>

            {/* Quick message */}
            <div className="p-6 rounded-2xl bg-background dark:bg-dark-card border border-tertiary/30 dark:border-dark-border">
              <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                💡 Saya biasanya merespons dalam waktu <strong className="text-primary dark:text-secondary">24 jam</strong>. 
                Untuk proyek mendesak, silakan hubungi via telepon.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-tertiary/30 dark:border-dark-border shadow-sm"
            >
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 dark:border-dark-border text-text-primary dark:text-dark-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 dark:border-dark-border text-text-primary dark:text-dark-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2"
                >
                  Subjek
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 dark:border-dark-border text-text-primary dark:text-dark-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Project Collaboration"
                  required
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2"
                >
                  Pesan
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 dark:border-dark-border text-text-primary dark:text-dark-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Ceritakan tentang proyek Anda..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={formState !== "idle"}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {formState === "idle" && (
                  <>
                    <Send className="w-5 h-5" />
                    Kirim Pesan
                  </>
                )}
                {formState === "sending" && (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Mengirim...
                  </>
                )}
                {formState === "sent" && (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Pesan Terkirim!
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
