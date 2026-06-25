"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Smartphone, Database, Brain, MessageCircle, Layers, AlertCircle, Clock, TrendingDown, MessageSquare } from "lucide-react";

const techStack = [
  { name: "ESP32", icon: <Cpu className="w-5 h-5" />, color: "#6366f1", desc: "IoT Microcontroller" },
  { name: "HX711", icon: <Layers className="w-5 h-5" />, color: "#8b5cf6", desc: "Load Cell Amplifier" },
  { name: "Flutter", icon: <Smartphone className="w-5 h-5" />, color: "#06b6d4", desc: "Mobile Application" },
  { name: "Firebase", icon: <Database className="w-5 h-5" />, color: "#f59e0b", desc: "Realtime Database" },
  { name: "Gemini AI", icon: <Brain className="w-5 h-5" />, color: "#a78bfa", desc: "Intelligence Layer" },
  { name: "Node.js", icon: <Layers className="w-5 h-5" />, color: "#22c55e", desc: "Backend Runtime" },
  { name: "WhatsApp Agent", icon: <MessageCircle className="w-5 h-5" />, color: "#10b981", desc: "Automated Comms" },
];

const problems = [
  { icon: <AlertCircle className="w-5 h-5 text-red-400" />, text: "Stock shortages causing revenue loss" },
  { icon: <Clock className="w-5 h-5 text-orange-400" />, text: "Manual inventory tracking is time-consuming" },
  { icon: <TrendingDown className="w-5 h-5 text-yellow-400" />, text: "Human purchasing delays disrupt supply chains" },
  { icon: <MessageSquare className="w-5 h-5 text-pink-400" />, text: "Inconsistent supplier communication" },
];

function TechCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -4 }}
      className="glass rounded-2xl p-4 flex flex-col items-center gap-3 cursor-default group"
      style={{ borderColor: item.color + "30" }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{ background: item.color + "20", color: item.color, boxShadow: `0 0 20px ${item.color}30` }}
      >
        {item.icon}
      </div>
      <div className="text-center">
        <div className="text-sm font-semibold text-white">{item.name}</div>
        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-indigo-300 text-sm font-medium mb-4 border border-indigo-500/30">
            About the Platform
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            About <span className="gradient-text">AutoShelf AI</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            An intelligent inventory management platform that bridges physical
            hardware with cutting-edge AI to create a fully autonomous supply chain.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Description + Problems */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-4">What We Solve</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                AutoShelf AI eliminates the bottlenecks in traditional inventory management
                by combining IoT sensors with an autonomous AI agent that thinks, decides,
                and acts — so you don&apos;t have to.
              </p>
              <div className="flex flex-col gap-4">
                {problems.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                  >
                    {p.icon}
                    <span className="text-slate-300 text-sm">{p.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Highlight stat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-strong rounded-2xl p-6 border border-indigo-500/20"
              style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.12))" }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl shrink-0">
                  🤖
                </div>
                <div>
                  <div className="text-lg font-bold text-white">Fully Autonomous Agent</div>
                  <div className="text-sm text-slate-400 mt-1">
                    From low-stock detection to supplier delivery confirmation — zero human intervention required.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Tech stack grid */}
          <div className="flex flex-col gap-6">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-bold text-white"
            >
              Technology Stack
            </motion.h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {techStack.map((item, i) => (
                <TechCard key={item.name} item={item} index={i} />
              ))}
            </div>

            {/* Architecture preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass rounded-2xl p-6 mt-2"
            >
              <div className="text-sm font-semibold text-indigo-300 mb-3">End-to-End Pipeline</div>
              <div className="flex items-center gap-2 flex-wrap">
                {["Sensor", "→", "MCU", "→", "Cloud", "→", "AI", "→", "Agent", "→", "Supplier"].map((item, i) => (
                  <span
                    key={i}
                    className={item === "→" ? "text-indigo-500 font-bold" : "text-xs px-3 py-1 rounded-lg bg-white/[0.06] text-slate-300"}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
