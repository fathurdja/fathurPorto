"use client";

import { motion } from "framer-motion";
import { ArrowUp, Heart, Code2 } from "lucide-react";
import { Github, Linkedin, Instagram, Twitter } from "@/components/ui/SocialIcons";
import type { Profile } from "@/lib/types";

const socialIcons: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
};

export default function Footer({ profile }: { profile: Profile }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-primary dark:bg-dark-bg border-t border-primary-dark dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Tagline */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Fathur<span className="text-tertiary">.</span>
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-xs">
              Building digital solutions with passion and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {["Home", "About", "Projects", "Skills", "Experience", "Contact"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {link}
                </a>
              )
            )}
          </div>

          {/* Social Links */}
          <div className="flex justify-end gap-3">
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon] || Github;
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
                  aria-label={social.platform}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/60 flex items-center gap-1">
            © {new Date().getFullYear()} Fathur Rahman. Made with{" "}
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> and{" "}
            <span className="font-mono text-tertiary">Next.js</span>
          </p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
