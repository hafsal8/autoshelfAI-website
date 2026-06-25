"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    phase: "Phase 1",
    title: "Idea & Planning",
    date: "Jan 2026",
    icon: "💡",
    color: "#6366f1",
    description:
      "Conceptualized the AutoShelf AI platform. Defined the problem scope, mapped the technology stack, and outlined the autonomous purchasing workflow.",
    tags: ["Research", "Architecture", "Planning"],
  },
  {
    phase: "Phase 2",
    title: "Hardware Development",
    date: "Feb 2026",
    icon: "🔧",
    color: "#8b5cf6",
    description:
      "Developed ESP32 firmware for load cell data acquisition using HX711 amplifier modules. Calibrated sensors for accurate weight measurements across shelf units.",
    tags: ["ESP32", "HX711", "Firmware", "Calibration"],
  },
  {
    phase: "Phase 3",
    title: "Flutter Application",
    date: "Mar 2026",
    icon: "📱",
    color: "#06b6d4",
    description:
      "Built the cross-platform Flutter dashboard featuring live inventory visualization, stock history charts, alert management, and a clean modern UI.",
    tags: ["Flutter", "Dart", "UI/UX", "Dashboard"],
  },
  {
    phase: "Phase 4",
    title: "Firebase Integration",
    date: "Mar 2026",
    icon: "🔥",
    color: "#f59e0b",
    description:
      "Integrated Firebase Realtime Database and Authentication. Established bidirectional sync between ESP32, Flutter app, and Node.js backend services.",
    tags: ["Firebase", "Realtime DB", "Auth", "Cloud"],
  },
  {
    phase: "Phase 5",
    title: "Gemini AI Integration",
    date: "Apr 2026",
    icon: "🤖",
    color: "#a78bfa",
    description:
      "Integrated Google Gemini AI for intelligent purchase order generation. Trained prompts to analyze stock patterns and generate contextually accurate orders.",
    tags: ["Gemini AI", "Prompt Engineering", "Node.js"],
  },
  {
    phase: "Phase 6",
    title: "WhatsApp Automation",
    date: "May 2026",
    icon: "💬",
    color: "#10b981",
    description:
      "Implemented Baileys WhatsApp automation layer. Developed message parsing, supplier response handling, and automated confirmation workflows.",
    tags: ["Baileys", "WhatsApp", "Automation", "Node.js"],
  },
  {
    phase: "Phase 7",
    title: "Agentic AI System",
    date: "Jun 2026",
    icon: "⚡",
    color: "#f43f5e",
    description:
      "Completed the full autonomous loop — from stock detection to delivery confirmation. The AI agent now operates end-to-end without any human intervention.",
    tags: ["Agentic AI", "Autonomous", "Production"],
    current: true,
  },
];

function TimelineItem({ item, index, isLeft }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`relative flex ${isLeft ? "md:flex-row-reverse" : "md:flex-row"} flex-col items-start md:items-center gap-4 md:gap-8`}
    >
      {/* Card */}
      <div className={`flex-1 ${isLeft ? "md:text-right" : ""}`}>
        <div
          className={`glass rounded-2xl p-6 hover:bg-white/[0.07] transition-all duration-300 cursor-default ${
            item.current ? "border-opacity-60" : ""
          }`}
          style={{
            borderColor: item.current ? item.color + "60" : "rgba(255,255,255,0.08)",
            boxShadow: item.current ? `0 0 40px ${item.color}20` : "none",
          }}
        >
          {item.current && (
            <div
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3"
              style={{ background: item.color + "20", color: item.color }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Current
            </div>
          )}
          <div className="flex items-center gap-2 mb-2 flex-wrap" style={{ justifyContent: isLeft ? "flex-end" : "flex-start" }}>
            <span className="text-xs text-slate-500 font-mono">{item.date}</span>
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: item.color + "20", color: item.color }}
            >
              {item.phase}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">{item.description}</p>
          <div className={`flex flex-wrap gap-2 ${isLeft ? "md:justify-end" : ""}`}>
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.06] text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Center dot (desktop) */}
      <div className="hidden md:flex flex-col items-center shrink-0">
        <motion.div
          whileHover={{ scale: 1.2 }}
          className="w-14 h-14 rounded-2xl text-2xl flex items-center justify-center z-10"
          style={{ background: item.color + "20", boxShadow: `0 0 20px ${item.color}30` }}
        >
          {item.icon}
        </motion.div>
      </div>

      {/* Mobile icon */}
      <div className="md:hidden flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl text-lg flex items-center justify-center shrink-0"
          style={{ background: item.color + "20" }}
        >
          {item.icon}
        </div>
        <span className="text-sm text-slate-500">{item.date}</span>
      </div>

      {/* Spacer on opposite side (desktop) */}
      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}

export default function ProjectJourney() {
  return (
    <section id="journey" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-indigo-300 text-sm font-medium mb-4 border border-indigo-500/30">
            Development Timeline
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Project <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            From a spark of an idea to a fully autonomous AI-powered inventory system in 2026.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />

          <div className="flex flex-col gap-10">
            {milestones.map((item, i) => (
              <TimelineItem
                key={item.phase}
                item={item}
                index={i}
                isLeft={i % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
