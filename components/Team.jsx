"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { LinkedInIcon, GithubIcon } from "./icons";

const roles = [
  {
    role: "IoT Developer",
    icon: "🔌",
    color: "#6366f1",
    responsibilities: [
      "ESP32 firmware programming",
      "HX711 load cell integration",
      "Sensor calibration & testing",
      "WiFi connectivity setup",
      "Hardware prototype development",
    ],
    tags: ["ESP32", "C++", "HX711", "Arduino"],
  },
  {
    role: "Frontend Developer",
    icon: "📱",
    color: "#06b6d4",
    responsibilities: [
      "Flutter application architecture",
      "Real-time dashboard UI",
      "Firebase SDK integration",
      "Push notification system",
      "User experience design",
    ],
    tags: ["Flutter", "Dart", "Firebase", "UI/UX"],
  },
  {
    role: "Backend & AI Developer",
    icon: "🤖",
    color: "#a78bfa",
    responsibilities: [
      "Node.js backend development",
      "Firebase Realtime Database",
      "Gemini AI integration",
      "WhatsApp automation (Baileys)",
      "Agentic AI system design",
    ],
    tags: ["Node.js", "Gemini AI", "Baileys", "Firebase"],
  },
];

function RoleCard({ role, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -4 }}
      className="glass rounded-2xl p-7 flex flex-col gap-5 group cursor-default relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at top, ${role.color}08, transparent 60%)` }}
      />

      {/* Role header */}
      <div className="relative z-10 flex items-center gap-4">
        <div
          className="w-14 h-14 rounded-2xl text-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
          style={{ background: role.color + "20", boxShadow: `0 0 20px ${role.color}20` }}
        >
          {role.icon}
        </div>
        <div>
          <div
            className="text-xs font-semibold px-2.5 py-1 rounded-full mb-1 inline-block"
            style={{ background: role.color + "20", color: role.color }}
          >
            {role.role}
          </div>
          <div className="text-sm text-slate-400">MUHAMMED HAFSAL</div>
        </div>
      </div>

      {/* Responsibilities */}
      <div className="relative z-10 flex flex-col gap-2">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Responsibilities</div>
        {role.responsibilities.map((r, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: role.color }} />
            <span className="text-sm text-slate-300">{r}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
        {role.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-lg font-medium"
            style={{ background: role.color + "15", color: role.color }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section id="team" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-indigo-300 text-sm font-medium mb-4 border border-indigo-500/30">
            Behind AutoShelf AI
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Development <span className="gradient-text">Team</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Built end-to-end by a passionate solo developer with expertise spanning
            embedded systems, mobile development, and AI engineering.
          </p>
        </motion.div>

        {/* Developer profile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div
            className="glass rounded-3xl p-8 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.12))",
              borderColor: "rgba(99,102,241,0.25)",
            }}
          >
            {/* Avatar */}
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center text-4xl mx-auto shadow-2xl shadow-indigo-900/50">
                👨‍💻
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-[#030712] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>

            <h3 className="text-2xl font-extrabold text-white mb-1">MUHAMMED HAFSAL</h3>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {["IoT Engineer", "Embedded Systems Enthusiast", "AI Application Developer"].map((role) => (
                <span key={role} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.07] text-slate-400">
                  {role}
                </span>
              ))}
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-md mx-auto">
              A full-stack engineer who bridges the physical and digital worlds — from programming
              microcontrollers to building AI agents that operate autonomously in production.
            </p>
            <div className="flex justify-center gap-3">
              <a
                href="https://github.com/hafsal8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-hafsal-783bb02b5"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-400" />
                LinkedIn
              </a>
              <a
                href="mailto:hafsalm50@gmail.com"
                className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                Email
              </a>
            </div>
          </div>
        </motion.div>

        {/* Role cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role, i) => (
            <RoleCard key={role.role} role={role} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
