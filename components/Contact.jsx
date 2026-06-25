"use client";

import { motion } from "framer-motion";
import { Mail, ExternalLink, ArrowUpRight } from "lucide-react";
import { LinkedInIcon, GithubIcon } from "./icons";

const contacts = [
  {
    icon: <GithubIcon className="w-6 h-6" />,
    label: "GitHub",
    value: "github.com/hafsal8",
    href: "https://github.com/hafsal8",
    color: "#f1f5f9",
    bg: "#1e293b",
    desc: "Explore projects & source code",
  },
  {
    icon: <LinkedInIcon className="w-6 h-6" />,
    label: "LinkedIn",
    value: "muhammad-hafsal-783bb02b5",
    href: "https://www.linkedin.com/in/muhammad-hafsal-783bb02b5",
    color: "#60a5fa",
    bg: "#1e3a5f",
    desc: "Professional profile & connections",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    label: "Email",
    value: "hafsalm50@gmail.com",
    href: "mailto:hafsalm50@gmail.com",
    color: "#a78bfa",
    bg: "#2d1b69",
    desc: "Direct message for collaborations",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Large glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-indigo-300 text-sm font-medium mb-4 border border-indigo-500/30">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 max-w-3xl mx-auto leading-tight">
            Let&apos;s Build{" "}
            <span className="gradient-text">Intelligent Inventory</span>{" "}
            Systems Together
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Open to collaboration, freelance opportunities, and discussions about
            IoT, AI, and autonomous systems. Let&apos;s connect.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {contacts.map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("mailto") ? undefined : "_blank"}
              rel={contact.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl p-7 flex flex-col gap-4 group relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at top, ${contact.color}08, transparent 60%)` }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{ background: contact.bg, color: contact.color }}
                >
                  {contact.icon}
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-slate-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200" />
              </div>

              <div className="relative z-10">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  {contact.label}
                </div>
                <div className="font-semibold text-white text-sm mb-1 truncate">{contact.value}</div>
                <div className="text-xs text-slate-500">{contact.desc}</div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom availability card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl mx-auto glass rounded-3xl p-8 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.12))",
            borderColor: "rgba(99,102,241,0.25)",
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-semibold text-emerald-400">Available for Opportunities</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Ready to Collaborate</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Interested in IoT projects, AI agent development, mobile applications,
            or full-stack systems. Open to freelance, internships, and full-time roles.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["IoT Development", "AI Engineering", "Flutter Apps", "Backend Systems", "Agentic AI"].map((skill) => (
              <span key={skill} className="text-xs px-3 py-1.5 rounded-full bg-white/[0.07] text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
