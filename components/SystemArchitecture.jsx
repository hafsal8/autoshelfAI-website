"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const nodes = [
  {
    id: "loadcell",
    label: "Load Cell",
    sublabel: "HX711 Sensor",
    icon: "⚖️",
    color: "#6366f1",
    desc: "Measures real-time shelf weight. Detects stock changes with precision down to grams. Connects directly to the ESP32 via HX711 amplifier module.",
  },
  {
    id: "esp32",
    label: "ESP32",
    sublabel: "IoT Controller",
    icon: "🔌",
    color: "#8b5cf6",
    desc: "Reads sensor data, processes weight measurements, and transmits real-time updates to Firebase over WiFi using MQTT and REST protocols.",
  },
  {
    id: "firebase",
    label: "Firebase",
    sublabel: "Realtime Database",
    icon: "🔥",
    color: "#f59e0b",
    desc: "Central data hub storing live inventory states, historical data, purchase records, and supplier communication logs with millisecond sync.",
  },
  {
    id: "flutter",
    label: "Flutter App",
    sublabel: "Mobile Dashboard",
    icon: "📱",
    color: "#06b6d4",
    desc: "Beautiful cross-platform app providing managers with live inventory views, analytics, alerts, and full control over the AutoShelf AI system.",
  },
  {
    id: "gemini",
    label: "Gemini AI",
    sublabel: "Intelligence Engine",
    icon: "🤖",
    color: "#a78bfa",
    desc: "Google's Gemini API analyzes inventory patterns, generates optimized purchase orders, and orchestrates the autonomous purchasing agent workflow.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Agent",
    sublabel: "Baileys Automation",
    icon: "💬",
    color: "#10b981",
    desc: "AI-driven agent communicates with suppliers via WhatsApp, negotiates delivery times, confirms orders, and updates inventory on completion.",
  },
  {
    id: "supplier",
    label: "Supplier",
    sublabel: "External Partner",
    icon: "🏭",
    color: "#f43f5e",
    desc: "Receives purchase orders, confirms availability and delivery times, responds naturally to the AI agent — with no need to learn any new system.",
  },
];

function ConnectionLine({ isActive }) {
  return (
    <div className="flex flex-col items-center gap-0 h-10 relative">
      <motion.div
        animate={isActive ? { opacity: [0.3, 1, 0.3] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-0.5 flex-1 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #6366f1, #8b5cf6)" }}
      >
        {isActive && (
          <motion.div
            className="absolute inset-x-0 h-4 bg-gradient-to-b from-white/60 to-transparent"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        )}
      </motion.div>
      <div className="w-2 h-2 rotate-45 bg-indigo-500 shrink-0" />
    </div>
  );
}

export default function SystemArchitecture() {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <section id="architecture" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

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
            System Design
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            System <span className="gradient-text">Architecture</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A seamless data pipeline from physical sensor to intelligent AI agent.
            Click any node to explore its role.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Flow diagram */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {nodes.map((node, i) => (
              <div key={node.id} className="flex flex-col items-center w-full">
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.04 }}
                  onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                  className={`w-full max-w-sm glass rounded-2xl p-4 flex items-center gap-4 transition-all duration-300 cursor-pointer ${
                    activeNode === node.id ? "border-opacity-100" : "hover:bg-white/[0.04]"
                  }`}
                  style={{
                    borderColor: activeNode === node.id ? node.color + "60" : "rgba(255,255,255,0.08)",
                    boxShadow: activeNode === node.id ? `0 0 30px ${node.color}25` : "none",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl text-2xl flex items-center justify-center shrink-0"
                    style={{ background: node.color + "20" }}
                  >
                    {node.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-white">{node.label}</div>
                    <div className="text-xs text-slate-500">{node.sublabel}</div>
                  </div>
                  <div
                    className="ml-auto w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: node.color, boxShadow: `0 0 8px ${node.color}` }}
                  />
                </motion.button>
                {i < nodes.length - 1 && <ConnectionLine isActive={activeNode === node.id} />}
              </div>
            ))}
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            {/* Active node detail */}
            {activeNode ? (
              <motion.div
                key={activeNode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {nodes
                  .filter((n) => n.id === activeNode)
                  .map((node) => (
                    <div
                      key={node.id}
                      className="glass rounded-3xl p-8"
                      style={{ borderColor: node.color + "40", boxShadow: `0 0 60px ${node.color}15` }}
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className="w-16 h-16 rounded-2xl text-3xl flex items-center justify-center"
                          style={{ background: node.color + "20" }}
                        >
                          {node.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">{node.label}</h3>
                          <span
                            className="text-sm px-3 py-1 rounded-full"
                            style={{ background: node.color + "20", color: node.color }}
                          >
                            {node.sublabel}
                          </span>
                        </div>
                      </div>
                      <p className="text-slate-300 leading-relaxed text-lg">{node.desc}</p>
                    </div>
                  ))}
              </motion.div>
            ) : (
              <div className="glass rounded-3xl p-8 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-white mb-2">Explore the Architecture</h3>
                <p className="text-slate-400">
                  Click any node in the flow diagram to learn about its role in the AutoShelf AI pipeline.
                </p>
              </div>
            )}

            {/* Data flow summary */}
            <div className="glass rounded-2xl p-6">
              <h4 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-4">Data Flow Summary</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Sensor → Cloud", val: "< 100ms" },
                  { label: "AI Processing", val: "< 2s" },
                  { label: "WhatsApp Msg", val: "Instant" },
                  { label: "Full Cycle", val: "< 5 min" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/[0.04] rounded-xl p-3">
                    <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                    <div className="font-bold text-indigo-300">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
