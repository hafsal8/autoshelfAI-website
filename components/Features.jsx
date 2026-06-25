"use client";

import { motion } from "framer-motion";
import { Activity, ShoppingCart, MessageCircle, Bell, BarChart3, Bot } from "lucide-react";

const features = [
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Real-Time Monitoring",
    description:
      "HX711 load cells connected to ESP32 stream live weight data to Firebase, providing millisecond-accurate stock level updates across all shelf positions.",
    color: "#6366f1",
    gradient: "from-indigo-600/20 to-indigo-600/5",
    badge: "IoT",
  },
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "AI Purchase Orders",
    description:
      "Gemini AI analyzes consumption patterns, predicts optimal reorder quantities, and autonomously generates structured purchase orders without human input.",
    color: "#8b5cf6",
    gradient: "from-violet-600/20 to-violet-600/5",
    badge: "Gemini AI",
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: "WhatsApp Automation",
    description:
      "Powered by Baileys, the AI agent conducts full supplier negotiations via WhatsApp — sending orders, confirming deliveries, and handling follow-ups autonomously.",
    color: "#10b981",
    gradient: "from-emerald-600/20 to-emerald-600/5",
    badge: "Agentic",
  },
  {
    icon: <Bell className="w-6 h-6" />,
    title: "Low Stock Alerts",
    description:
      "Multi-channel alerts notify managers via Flutter app notifications and automated WhatsApp messages the instant inventory drops below configured thresholds.",
    color: "#f59e0b",
    gradient: "from-amber-600/20 to-amber-600/5",
    badge: "Smart Alerts",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Inventory Analytics",
    description:
      "Rich dashboards visualize stock trends, consumption velocity, supplier performance, and purchasing patterns to inform strategic inventory decisions.",
    color: "#06b6d4",
    gradient: "from-cyan-600/20 to-cyan-600/5",
    badge: "Analytics",
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: "Agentic AI Purchasing",
    description:
      "A fully autonomous AI agent handles the complete purchase cycle — from detection to confirmation — operating 24/7 without requiring any human approval steps.",
    color: "#a78bfa",
    gradient: "from-purple-600/20 to-purple-600/5",
    badge: "Autonomous",
  },
];

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass rounded-2xl p-6 flex flex-col gap-4 group relative overflow-hidden cursor-default"
    >
      {/* Gradient overlay on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
      />

      {/* Border glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `inset 0 0 0 1px ${feature.color}30` }}
      />

      <div className="relative z-10 flex items-start justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{ background: feature.color + "20", color: feature.color }}
        >
          {feature.icon}
        </div>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ background: feature.color + "15", color: feature.color }}
        >
          {feature.badge}
        </span>
      </div>

      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
          {feature.description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className="relative z-10 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full mt-auto"
        style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }}
      />
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-28 overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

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
            Platform Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Six core capabilities that transform your inventory from a passive system
            into an intelligent, self-managing operation.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 glass rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.1), rgba(124,58,237,0.1))", borderColor: "rgba(99,102,241,0.2)" }}
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Complete Autonomous Loop</h3>
            <p className="text-slate-400">
              From sensor reading to delivery confirmation — AutoShelf AI closes the entire
              inventory loop without a single manual step.
            </p>
          </div>
          <a
            href="#architecture"
            className="shrink-0 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 whitespace-nowrap"
          >
            See Architecture →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
