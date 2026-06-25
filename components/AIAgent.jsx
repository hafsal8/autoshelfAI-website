"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Bot, CheckCircle, Clock } from "lucide-react";

const conversation = [
  {
    id: 1,
    from: "ai",
    name: "AutoShelf Agent",
    message: "Hello! I need to place an urgent order for Rice (50kg). Stock has dropped to 8% capacity. Can you fulfill this?",
    time: "10:31 AM",
    delay: 0.5,
  },
  {
    id: 2,
    from: "supplier",
    name: "Supplier",
    message: "Yes, we have stock available. Tomorrow works for delivery.",
    time: "10:32 AM",
    delay: 1.5,
  },
  {
    id: 3,
    from: "ai",
    name: "AutoShelf Agent",
    message: "What delivery time can we expect tomorrow?",
    time: "10:32 AM",
    delay: 2.5,
  },
  {
    id: 4,
    from: "supplier",
    name: "Supplier",
    message: "Afternoon delivery, around 2-4 PM.",
    time: "10:33 AM",
    delay: 3.5,
  },
  {
    id: 5,
    from: "ai",
    name: "AutoShelf Agent",
    message: "Delivery confirmed. ✅ Order #ASH-2026-0847 logged. Inventory will be updated upon arrival. Thank you!",
    time: "10:33 AM",
    delay: 4.5,
  },
];

function ChatBubble({ msg, visible }) {
  const isAi = msg.from === "ai";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex gap-3 ${isAi ? "flex-row-reverse" : ""}`}
    >
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm ${
          isAi
            ? "bg-gradient-to-br from-indigo-600 to-purple-600"
            : "bg-slate-700"
        }`}
      >
        {isAi ? "🤖" : "🏭"}
      </div>

      {/* Bubble */}
      <div className={`max-w-[75%] flex flex-col ${isAi ? "items-end" : "items-start"}`}>
        <span className="text-xs text-slate-500 mb-1 px-1">{msg.name}</span>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isAi
              ? "bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-tr-sm"
              : "glass text-slate-200 rounded-tl-sm"
          }`}
        >
          {msg.message}
        </div>
        <span className="text-xs text-slate-600 mt-1 px-1">{msg.time}</span>
      </div>
    </motion.div>
  );
}

function AgentCapability({ icon, title, desc, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
        style={{ background: color + "20" }}
      >
        {icon}
      </div>
      <div>
        <div className="font-semibold text-white text-sm">{title}</div>
        <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</div>
      </div>
    </motion.div>
  );
}

export default function AIAgent() {
  const [visibleMessages, setVisibleMessages] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          conversation.forEach((msg) => {
            setTimeout(() => {
              setVisibleMessages((prev) =>
                prev.includes(msg.id) ? prev : [...prev, msg.id]
              );
            }, msg.delay * 1000);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    const el = document.getElementById("ai-agent");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const capabilities = [
    { icon: "🧠", title: "Autonomous Decision Making", desc: "Evaluates stock levels, usage rates, and supplier history to decide when and how much to order.", color: "#6366f1" },
    { icon: "💬", title: "Natural Language Negotiation", desc: "Converses with suppliers via WhatsApp in natural language using Gemini AI language understanding.", color: "#8b5cf6" },
    { icon: "📋", title: "Order Documentation", desc: "Auto-generates order IDs, logs all communications, and creates audit trails for every transaction.", color: "#06b6d4" },
    { icon: "✅", title: "Delivery Confirmation", desc: "Monitors for delivery confirmations and automatically updates inventory records on completion.", color: "#10b981" },
    { icon: "🔄", title: "24/7 Operation", desc: "Operates continuously without breaks, ensuring stock is always monitored and orders placed promptly.", color: "#a78bfa" },
    { icon: "📊", title: "Performance Reporting", desc: "Generates summaries of purchasing activity, cost analysis, and supplier response times.", color: "#f59e0b" },
  ];

  return (
    <section id="ai-agent" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />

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
            Autonomous Agent
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Meet <span className="gradient-text">AutoShelf Agent</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            An AI agent that independently manages supplier communication from
            start to finish — no human in the loop.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: WhatsApp chat */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Phone mockup */}
            <div className="relative mx-auto max-w-sm">
              {/* Glow */}
              <div className="absolute -inset-4 bg-indigo-600/15 rounded-3xl blur-2xl" />

              <div className="relative glass rounded-3xl overflow-hidden">
                {/* Chat header */}
                <div className="bg-gradient-to-r from-[#075e54] to-[#128c7e] px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg">
                    🏭
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">Supplier — Fresh Foods Co.</div>
                    <div className="text-xs text-green-200 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                      Online
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <Bot className="w-4 h-4 text-white/70" />
                    <span className="text-xs text-white/70">AutoShelf AI</span>
                  </div>
                </div>

                {/* Chat background */}
                <div
                  className="p-4 flex flex-col gap-4 min-h-[420px]"
                  style={{ background: "rgba(11, 20, 38, 0.95)" }}
                >
                  {/* Date badge */}
                  <div className="text-center">
                    <span className="text-xs bg-white/10 px-3 py-1 rounded-full text-slate-400">
                      Today, June 24
                    </span>
                  </div>

                  {conversation.map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      msg={msg}
                      visible={visibleMessages.includes(msg.id)}
                    />
                  ))}
                </div>

                {/* Input bar */}
                <div className="bg-[#1f2c34] px-4 py-3 flex items-center gap-3">
                  <div className="flex-1 bg-[#2a3942] rounded-full px-4 py-2 text-sm text-slate-500">
                    AI Agent is active...
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#00a884] flex items-center justify-center text-sm">
                    🎤
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Capabilities */}
          <div className="flex flex-col gap-4">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-white mb-2"
            >
              Agent Capabilities
            </motion.h3>
            {capabilities.map((cap, i) => (
              <AgentCapability key={cap.title} {...cap} index={i} />
            ))}

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-2 glass rounded-2xl p-4 flex items-center gap-4"
              style={{ borderColor: "rgba(16,185,129,0.3)" }}
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="font-semibold text-white">Agent Status: Active</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Monitoring inventory 24/7 · Last check: 2 seconds ago
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
