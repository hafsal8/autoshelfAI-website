"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Play } from "lucide-react";
import { LinkedInIcon, GithubIcon } from "./icons";

function ParticleField() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 8,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-indigo-500"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0.3,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function AnimatedOrb({ className, size, color, delay }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
      style={{ width: size, height: size, background: color }}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.15, 0.35, 0.15],
        x: [-20, 20, -20],
        y: [-20, 20, -20],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function IoTDiagram() {
  const nodes = [
    { label: "Load Cell", icon: "⚖️", x: 50, y: 10, color: "#6366f1" },
    { label: "ESP32", icon: "🔌", x: 50, y: 32, color: "#8b5cf6" },
    { label: "Firebase", icon: "🔥", x: 50, y: 54, color: "#a78bfa" },
    { label: "Gemini AI", icon: "🤖", x: 50, y: 76, color: "#c084fc" },
    { label: "WhatsApp", icon: "💬", x: 50, y: 98, color: "#818cf8" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-indigo-600/10 blur-3xl" />
      </div>

      {/* Orbiting ring */}
      <div className="absolute w-72 h-72 rounded-full border border-indigo-500/20 spin-slow" />
      <div className="absolute w-96 h-96 rounded-full border border-purple-500/10 spin-reverse" />

      {/* Flow nodes */}
      <div className="relative flex flex-col items-center gap-3">
        {nodes.map((node, i) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div
              className="glass px-5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium"
              style={{ borderColor: node.color + "40", boxShadow: `0 0 20px ${node.color}20` }}
            >
              <span className="text-lg">{node.icon}</span>
              <span className="text-slate-200">{node.label}</span>
            </div>
            {i < nodes.length - 1 && (
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
                className="w-0.5 h-4 bg-gradient-to-b from-indigo-500 to-purple-500 my-1"
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden grid-pattern"
    >
      {/* Background orbs */}
      <AnimatedOrb className="-top-32 -left-32" size={600} color="#4f46e5" delay={0} />
      <AnimatedOrb className="-bottom-32 -right-32" size={500} color="#7c3aed" delay={2} />
      <AnimatedOrb className="top-1/2 left-1/3" size={300} color="#2563eb" delay={4} />

      <ParticleField />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-indigo-300 border border-indigo-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                AI-Powered Inventory Intelligence
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight"
            >
              Reinventing
              <br />
              <span className="gradient-text">Inventory</span>
              <br />
              Management
              <br />
              <span className="text-slate-300 text-4xl md:text-5xl font-bold">with AI</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              AutoShelf AI autonomously monitors inventory, generates purchase
              orders, communicates with suppliers, and manages stock operations —
              all without human intervention.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a
                href="#ai-agent"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 shadow-xl shadow-indigo-900/50 hover:shadow-indigo-800/60 hover:-translate-y-0.5"
              >
                <Play className="w-4 h-4" />
                View Demo
              </a>
              <a
                href="https://github.com/hafsal8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-hafsal-783bb02b5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-400" />
                LinkedIn
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-8 pt-4"
            >
              {[
                { val: "Real-Time", label: "Stock Monitoring" },
                { val: "Agentic", label: "AI Purchasing" },
                { val: "WhatsApp", label: "Automation" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-bold gradient-text-blue">{s.val}</div>
                  <div className="text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: IoT diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center h-[520px]"
          >
            <div className="relative w-full h-full max-w-sm">
              {/* Glowing backdrop */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30 blur-xl" />
              <div className="relative glass rounded-3xl h-full flex items-center justify-center p-8">
                <IoTDiagram />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-0.5 h-8 bg-gradient-to-b from-indigo-500 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
