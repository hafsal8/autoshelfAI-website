"use client";

import { motion } from "framer-motion";
import { Mail, Zap } from "lucide-react";
import { LinkedInIcon, GithubIcon } from "./icons";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative border-t border-white/[0.06] py-12 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start gap-2"
          >
            <a href="#hero" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-lg">
                <span className="gradient-text">AutoShelf</span>
                <span className="text-white"> AI</span>
              </span>
            </a>
            <p className="text-xs text-slate-500 max-w-xs text-center md:text-left">
              Reinventing inventory management with AI, IoT, and autonomous systems.
            </p>
          </motion.div>

          {/* Nav */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {[
              ["About", "#about"],
              ["Features", "#features"],
              ["Architecture", "#architecture"],
              ["AI Agent", "#ai-agent"],
              ["Tech Stack", "#tech-stack"],
              ["GitHub", "#github"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                {label}
              </a>
            ))}
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: <GithubIcon className="w-4 h-4" />, href: "https://github.com/hafsal8", label: "GitHub" },
              { icon: <LinkedInIcon className="w-4 h-4" />, href: "https://www.linkedin.com/in/muhammad-hafsal-783bb02b5", label: "LinkedIn" },
              { icon: <Mail className="w-4 h-4" />, href: "mailto:hafsalm50@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={s.label}
                className="w-9 h-9 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            © {currentYear} AutoShelf AI. Built by{" "}
            <span className="text-slate-400">Muhammed Hafsal</span>.
          </p>
          <p className="text-xs text-slate-600">
            Built with Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
