"use client";

import { motion } from "framer-motion";

const technologies = [
  {
    name: "Flutter",
    icon: "📱",
    color: "#54C5F8",
    category: "Frontend",
    desc: "Cross-platform mobile app development for iOS and Android with a single codebase and beautiful UI.",
  },
  {
    name: "Firebase",
    icon: "🔥",
    color: "#FFCA28",
    category: "Backend",
    desc: "Google's realtime database and authentication platform powering live sync between hardware and app.",
  },
  {
    name: "ESP32",
    icon: "🔌",
    color: "#E7352C",
    category: "IoT Hardware",
    desc: "Dual-core microcontroller with built-in WiFi/BLE for reading sensor data and cloud connectivity.",
  },
  {
    name: "Gemini AI",
    icon: "🤖",
    color: "#8AB4F8",
    category: "Artificial Intelligence",
    desc: "Google's multimodal AI model used for generating purchase orders and orchestrating the autonomous agent.",
  },
  {
    name: "Node.js",
    icon: "⬡",
    color: "#68A063",
    category: "Backend Runtime",
    desc: "Event-driven JavaScript runtime powering the backend API, AI agent logic, and automation scripts.",
  },
  {
    name: "Baileys",
    icon: "💬",
    color: "#25D366",
    category: "WhatsApp API",
    desc: "Open-source WhatsApp Web API library enabling the AI agent to send, receive, and parse messages.",
  },
  {
    name: "HX711",
    icon: "⚖️",
    color: "#94A3B8",
    category: "IoT Sensor",
    desc: "24-bit ADC amplifier module for load cells, providing precise weight measurements for stock detection.",
  },
  {
    name: "Tailwind CSS",
    icon: "🎨",
    color: "#38BDF8",
    category: "Styling",
    desc: "Utility-first CSS framework used for the AutoShelf AI website, enabling rapid responsive design.",
  },
];

function TechCard({ tech, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -8, scale: 1.03 }}
      className="glass rounded-2xl p-6 flex flex-col gap-4 group cursor-default relative overflow-hidden"
    >
      {/* Hover gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at top left, ${tech.color}10, transparent 60%)` }}
      />

      <div className="relative z-10 flex items-center justify-between">
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl text-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{ background: tech.color + "15", boxShadow: `0 0 20px ${tech.color}15` }}
        >
          {tech.icon}
        </div>

        {/* Category badge */}
        <span
          className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
          style={{ background: tech.color + "15", color: tech.color }}
        >
          {tech.category}
        </span>
      </div>

      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-1.5">{tech.name}</h3>
        <p className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-400 transition-colors">
          {tech.desc}
        </p>
      </div>

      {/* Bottom color bar */}
      <div
        className="relative z-10 mt-auto h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
        style={{ background: `linear-gradient(90deg, ${tech.color}, transparent)` }}
      />
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />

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
            Technology
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Carefully selected technologies that work together to create a seamless,
            intelligent, and reliable inventory system.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {technologies.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} />
          ))}
        </div>

        {/* Integration graphic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 glass rounded-3xl p-8"
          style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.08), rgba(124,58,237,0.08))" }}
        >
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-white mb-2">Technology Integration</h3>
            <p className="text-slate-400 text-sm">How all components connect in the AutoShelf AI ecosystem</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { label: "HX711", side: "left" },
              { label: "→" },
              { label: "ESP32", side: "left" },
              { label: "→" },
              { label: "Firebase", side: "center" },
              { label: "→" },
              { label: "Flutter", side: "right" },
              { label: "+" },
              { label: "Node.js", side: "center" },
              { label: "→" },
              { label: "Gemini AI", side: "right" },
              { label: "→" },
              { label: "Baileys", side: "right" },
            ].map((item, i) => (
              <span
                key={i}
                className={
                  item.label === "→" || item.label === "+"
                    ? "text-indigo-500 font-bold text-xl"
                    : "text-xs px-4 py-2 rounded-xl bg-white/[0.07] text-slate-200 font-medium border border-white/[0.08]"
                }
              >
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
