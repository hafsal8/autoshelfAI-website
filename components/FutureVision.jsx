"use client";

import { motion } from "framer-motion";

const visions = [
  {
    icon: "📈",
    title: "Demand Forecasting",
    desc: "ML models that predict future stock needs based on seasonality, trends, and historical consumption patterns — ordering before shortages occur.",
    color: "#6366f1",
    status: "Planned",
  },
  {
    icon: "🤝",
    title: "AI Negotiations",
    desc: "Advanced negotiation algorithms that autonomously compare quotes, negotiate pricing, and select the best supplier offer without any human input.",
    color: "#8b5cf6",
    status: "Planned",
  },
  {
    icon: "🏭",
    title: "Multi-Supplier Support",
    desc: "Simultaneous management of multiple supplier relationships with intelligent routing, backup suppliers, and competitive pricing strategies.",
    color: "#06b6d4",
    status: "Planned",
  },
  {
    icon: "🔮",
    title: "Predictive Inventory",
    desc: "AI that learns your unique business rhythms — holidays, promotions, weather effects — to proactively adjust stock levels ahead of demand spikes.",
    color: "#a78bfa",
    status: "Research",
  },
  {
    icon: "🏗️",
    title: "Smart Warehouses",
    desc: "Full warehouse automation with robotic integration, conveyor monitoring, and AI-directed restocking and picking operations at scale.",
    color: "#10b981",
    status: "Vision",
  },
];

export default function FutureVision() {
  return (
    <section id="vision" className="relative py-28 overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl" />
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
            What&apos;s Next
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Future <span className="gradient-text">Vision</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            The roadmap for evolving AutoShelf AI into the most intelligent
            inventory platform ever built.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {visions.slice(0, 3).map((vision, i) => (
            <motion.div
              key={vision.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-7 flex flex-col gap-4 group cursor-default relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at top left, ${vision.color}10, transparent 60%)` }}
              />
              <div className="relative z-10 flex items-center justify-between">
                <div
                  className="w-14 h-14 rounded-2xl text-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{ background: vision.color + "20" }}
                >
                  {vision.icon}
                </div>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: vision.color + "20", color: vision.color }}
                >
                  {vision.status}
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-2">{vision.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{vision.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom two wider cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {visions.slice(3).map((vision, i) => (
            <motion.div
              key={vision.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.36 + i * 0.12 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-7 flex items-start gap-5 group cursor-default relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at top left, ${vision.color}10, transparent 60%)` }}
              />
              <div
                className="relative z-10 w-14 h-14 rounded-2xl text-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
                style={{ background: vision.color + "20" }}
              >
                {vision.icon}
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white">{vision.title}</h3>
                  <span
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ background: vision.color + "20", color: vision.color }}
                  >
                    {vision.status}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{vision.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center glass rounded-3xl p-12"
          style={{
            background: "linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15))",
            borderColor: "rgba(99,102,241,0.25)",
          }}
        >
          <div className="text-5xl mb-4">🚀</div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            The Future of Inventory is <span className="gradient-text">Autonomous</span>
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto mb-6 leading-relaxed">
            AutoShelf AI is just the beginning. The vision is a world where physical shelves,
            AI intelligence, and supplier networks form a seamless, self-managing ecosystem.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 shadow-xl shadow-indigo-900/40 hover:-translate-y-0.5"
          >
            Join the Journey →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
