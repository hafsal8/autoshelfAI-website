"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Lightbulb, TrendingUp, ArrowRight } from "lucide-react";

export default function CaseStudy() {
  const sections = [
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      label: "Problem",
      title: "Manual Inventory Management",
      color: "#ef4444",
      bg: "from-red-600/15 to-red-600/5",
      border: "border-red-500/20",
      items: [
        "Staff manually check shelves at irregular intervals",
        "Stock shortages discovered only after customer complaints",
        "Purchase orders created by hand with frequent errors",
        "Supplier communication delayed by business hours constraints",
        "No predictive capability — reactive rather than proactive",
      ],
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      label: "Solution",
      title: "AI-Powered Autonomous Purchasing",
      color: "#6366f1",
      bg: "from-indigo-600/15 to-indigo-600/5",
      border: "border-indigo-500/20",
      items: [
        "Continuous weight-based monitoring via IoT sensors",
        "AI-generated purchase orders triggered automatically",
        "Natural language negotiation with suppliers 24/7",
        "Real-time Firebase sync across all devices",
        "Agentic AI that reasons, decides, and acts independently",
      ],
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      label: "Result",
      title: "Operational Excellence",
      color: "#10b981",
      bg: "from-emerald-600/15 to-emerald-600/5",
      border: "border-emerald-500/20",
      items: [
        "Stock shortages reduced to near zero",
        "Purchasing efficiency improved dramatically",
        "Supplier relationships strengthened through reliable comms",
        "Staff freed from manual tracking tasks",
        "Complete audit trail of all inventory decisions",
      ],
    },
  ];

  const metrics = [
    { val: "~0%", label: "Stock Outages", icon: "📉" },
    { val: "24/7", label: "Monitoring", icon: "👁️" },
    { val: "< 5min", label: "Full Cycle", icon: "⚡" },
    { val: "100%", label: "Automated", icon: "🤖" },
  ];

  return (
    <section id="case-study" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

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
            Real-World Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Case <span className="gradient-text">Study</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            How AutoShelf AI transforms a manual, error-prone inventory process
            into a fully autonomous, intelligent system.
          </p>
        </motion.div>

        {/* Three columns */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {sections.map((section, i) => (
            <motion.div
              key={section.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`glass rounded-2xl p-6 bg-gradient-to-b ${section.bg} ${section.border} border flex flex-col gap-4`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: section.color + "20", color: section.color }}
                >
                  {section.icon}
                </div>
                <div>
                  <div
                    className="text-xs font-semibold px-2.5 py-1 rounded-full mb-1 inline-block"
                    style={{ background: section.color + "20", color: section.color }}
                  >
                    {section.label}
                  </div>
                  <h3 className="font-bold text-white text-sm leading-tight">{section.title}</h3>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {section.items.map((item, j) => (
                  <div key={j} className="flex items-start gap-2.5">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                      style={{ background: section.color }}
                    />
                    <span className="text-sm text-slate-400">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Flow arrow visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-12 flex-wrap"
        >
          {["Manual Process", "→", "AutoShelf AI", "→", "Autonomous Operations"].map((item, i) => (
            <span
              key={i}
              className={
                item === "→"
                  ? "text-2xl text-indigo-500 font-bold"
                  : i === 0
                  ? "px-5 py-2.5 rounded-xl bg-red-500/10 text-red-300 font-semibold border border-red-500/20"
                  : i === 2
                  ? "px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white font-semibold border border-indigo-500/30"
                  : "px-5 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-300 font-semibold border border-emerald-500/20"
              }
            >
              {item}
            </span>
          ))}
        </motion.div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-6 text-center hover:bg-white/[0.07] transition-colors"
            >
              <div className="text-3xl mb-2">{m.icon}</div>
              <div className="text-2xl font-extrabold gradient-text mb-1">{m.val}</div>
              <div className="text-sm text-slate-500">{m.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
