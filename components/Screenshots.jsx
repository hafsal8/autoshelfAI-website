"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

const screenshots = [
  {
    id: 1,
    title: "Inventory Dashboard",
    desc: "Real-time stock levels across all shelf units with live weight data from ESP32 sensors.",
    emoji: "📊",
    color: "#6366f1",
    bg: "from-indigo-900/40 to-indigo-950/80",
    accent: "#6366f1",
    content: {
      header: "AutoShelf Dashboard",
      stats: [
        { label: "Total SKUs", val: "48", trend: "+3" },
        { label: "Low Stock", val: "3", trend: "⚠️" },
        { label: "Orders Today", val: "2", trend: "✅" },
        { label: "Efficiency", val: "94%", trend: "↑" },
      ],
      items: [
        { name: "Rice (Basmati)", level: 72, color: "#6366f1" },
        { name: "Sugar", level: 18, color: "#f59e0b", low: true },
        { name: "Wheat Flour", level: 55, color: "#8b5cf6" },
        { name: "Salt", level: 90, color: "#06b6d4" },
        { name: "Cooking Oil", level: 12, color: "#ef4444", low: true },
      ],
    },
  },
  {
    id: 2,
    title: "Smart Notifications",
    desc: "AI-powered alerts with contextual suggestions for immediate restocking action.",
    emoji: "🔔",
    color: "#f59e0b",
    bg: "from-amber-900/30 to-amber-950/80",
    accent: "#f59e0b",
    content: {
      header: "Notifications",
      alerts: [
        { type: "critical", icon: "🚨", title: "Critical: Cooking Oil", msg: "Stock at 12% — Auto-order initiated", time: "2 min ago" },
        { type: "warning", icon: "⚠️", title: "Low: Sugar", msg: "Stock at 18% — Review recommended", time: "15 min ago" },
        { type: "success", icon: "✅", title: "Order Confirmed", msg: "Rice (50kg) delivery confirmed for PM", time: "1 hr ago" },
        { type: "info", icon: "🤖", title: "AI Agent Active", msg: "Monitoring 48 SKUs across 6 shelves", time: "Ongoing" },
      ],
    },
  },
  {
    id: 3,
    title: "AI Purchase Orders",
    desc: "Automatically generated purchase orders with optimal quantities based on consumption patterns.",
    emoji: "🛒",
    color: "#a78bfa",
    bg: "from-violet-900/30 to-violet-950/80",
    accent: "#a78bfa",
    content: {
      header: "AI Purchase Orders",
      orders: [
        { id: "ASH-0847", item: "Cooking Oil", qty: "48L", status: "Sent", ai: true },
        { id: "ASH-0846", item: "Sugar", qty: "25kg", status: "Confirmed", ai: true },
        { id: "ASH-0845", item: "Rice", qty: "50kg", status: "Delivered", ai: true },
        { id: "ASH-0844", item: "Wheat Flour", qty: "30kg", status: "Delivered", ai: false },
      ],
    },
  },
  {
    id: 4,
    title: "Supplier Communication",
    desc: "Full WhatsApp conversation history between the AI agent and suppliers.",
    emoji: "💬",
    color: "#10b981",
    bg: "from-emerald-900/30 to-emerald-950/80",
    accent: "#10b981",
    content: {
      header: "Supplier Chat",
      msgs: [
        { from: "ai", text: "Hi! Need 48L cooking oil. Can you deliver today?", time: "10:28" },
        { from: "sup", text: "Hi! Yes we can. Tomorrow morning earliest.", time: "10:29" },
        { from: "ai", text: "Tomorrow is fine. What time exactly?", time: "10:30" },
        { from: "sup", text: "9AM-11AM slot available.", time: "10:31" },
        { from: "ai", text: "Confirmed! Order #ASH-0847. Thank you! ✅", time: "10:31" },
      ],
    },
  },
];

function MockScreen({ screenshot }) {
  const s = screenshot.content;
  const c = screenshot.color;

  if (screenshot.id === 1) {
    return (
      <div className="flex flex-col gap-3 h-full">
        <div className="text-xs font-bold text-slate-300 mb-1">{s.header}</div>
        <div className="grid grid-cols-4 gap-2">
          {s.stats.map((stat) => (
            <div key={stat.label} className="bg-white/[0.06] rounded-lg p-2 text-center">
              <div className="text-lg font-bold" style={{ color: c }}>{stat.val}</div>
              <div className="text-[10px] text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {s.items.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 w-24 truncate">{item.name}</span>
              <div className="flex-1 h-2 bg-white/[0.08] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${item.level}%`, background: item.color }}
                />
              </div>
              <span className="text-[10px] font-mono w-8 text-right" style={{ color: item.low ? "#ef4444" : "#6b7280" }}>
                {item.level}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (screenshot.id === 2) {
    return (
      <div className="flex flex-col gap-2 h-full">
        <div className="text-xs font-bold text-slate-300 mb-1">{s.header}</div>
        {s.alerts.map((alert, i) => (
          <div key={i} className="flex items-start gap-2 bg-white/[0.05] rounded-xl p-2.5">
            <span className="text-sm">{alert.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-white truncate">{alert.title}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{alert.msg}</div>
            </div>
            <span className="text-[9px] text-slate-600 shrink-0">{alert.time}</span>
          </div>
        ))}
      </div>
    );
  }

  if (screenshot.id === 3) {
    return (
      <div className="flex flex-col gap-2 h-full">
        <div className="text-xs font-bold text-slate-300 mb-1">{s.header}</div>
        {s.orders.map((order) => (
          <div key={order.id} className="flex items-center gap-2 bg-white/[0.05] rounded-xl p-2.5">
            <span className="text-[10px] font-mono text-indigo-400">#{order.id}</span>
            <span className="text-[11px] text-white flex-1">{order.item}</span>
            <span className="text-[10px] text-slate-400">{order.qty}</span>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{
                background: order.status === "Delivered" ? "#10b98120" : order.status === "Confirmed" ? "#f59e0b20" : "#6366f120",
                color: order.status === "Delivered" ? "#10b981" : order.status === "Confirmed" ? "#f59e0b" : "#a78bfa",
              }}
            >
              {order.status}
            </span>
            {order.ai && <span className="text-[9px] text-indigo-400">🤖</span>}
          </div>
        ))}
      </div>
    );
  }

  if (screenshot.id === 4) {
    return (
      <div className="flex flex-col gap-2 h-full">
        <div className="text-xs font-bold text-slate-300 mb-1">{s.header}</div>
        {s.msgs.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "ai" ? "justify-end" : "justify-start"}`}>
            <div
              className="max-w-[80%] rounded-xl px-3 py-2 text-[11px]"
              style={{
                background: msg.from === "ai" ? "linear-gradient(135deg, #4f46e5, #7c3aed)" : "rgba(255,255,255,0.08)",
                color: msg.from === "ai" ? "white" : "#cbd5e1",
              }}
            >
              {msg.text}
              <span className="text-[9px] opacity-60 ml-2">{msg.time}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export default function Screenshots() {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const prev = () => setCurrent((c) => (c - 1 + screenshots.length) % screenshots.length);
  const next = () => setCurrent((c) => (c + 1) % screenshots.length);

  const active = screenshots[current];

  return (
    <section id="screenshots" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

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
            App Preview
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            App <span className="gradient-text">Screenshots</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A clean, intuitive Flutter interface that puts your entire inventory at your fingertips.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Thumbnails */}
          <div className="lg:col-span-1 flex lg:flex-col flex-row gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {screenshots.map((s, i) => (
              <motion.button
                key={s.id}
                onClick={() => setCurrent(i)}
                whileHover={{ scale: 1.05 }}
                className={`shrink-0 glass rounded-xl p-3 flex items-center gap-2 transition-all duration-200 ${
                  i === current ? "border-opacity-60" : "opacity-60 hover:opacity-100"
                }`}
                style={{
                  borderColor: i === current ? s.color + "60" : "rgba(255,255,255,0.08)",
                  boxShadow: i === current ? `0 0 20px ${s.color}20` : "none",
                }}
              >
                <span className="text-xl">{s.emoji}</span>
                <span className="text-xs text-slate-300 lg:block hidden truncate">{s.title}</span>
              </motion.button>
            ))}
          </div>

          {/* Main screen */}
          <div className="lg:col-span-3 relative">
            <div className="relative mx-auto max-w-md">
              {/* Glow */}
              <div
                className="absolute -inset-6 rounded-3xl blur-2xl opacity-30"
                style={{ background: `linear-gradient(135deg, ${active.color}, transparent)` }}
              />

              {/* Phone frame */}
              <div className="relative bg-[#0d0d1a] rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl">
                {/* Status bar */}
                <div className="bg-[#0d0d1a] px-6 pt-4 pb-2 flex justify-between items-center">
                  <span className="text-[10px] text-slate-500">9:41 AM</span>
                  <div className="w-20 h-4 bg-black rounded-full" />
                  <div className="flex gap-1">
                    <span className="text-[10px] text-slate-500">●●●</span>
                  </div>
                </div>

                {/* Screen content */}
                <div className={`bg-gradient-to-b ${active.bg} min-h-[400px] p-4`}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35 }}
                      className="h-[380px]"
                    >
                      <MockScreen screenshot={active} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Home bar */}
                <div className="bg-[#0d0d1a] py-3 flex justify-center">
                  <div className="w-32 h-1 bg-white/20 rounded-full" />
                </div>
              </div>

              {/* Zoom button */}
              <button
                onClick={() => setLightbox(active)}
                className="absolute top-4 right-4 w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ZoomIn className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Nav arrows */}
            <div className="flex justify-center gap-4 mt-6">
              <button onClick={prev} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
                <ChevronLeft className="w-5 h-5 text-slate-400" />
              </button>
              <div className="flex items-center gap-2">
                {screenshots.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all duration-200 ${
                      i === current ? "w-6 h-2" : "w-2 h-2 opacity-40"
                    }`}
                    style={{ background: i === current ? active.color : "white" }}
                  />
                ))}
              </div>
              <button onClick={next} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Info panel */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl p-6"
                style={{ borderColor: active.color + "30" }}
              >
                <div className="text-4xl mb-3">{active.emoji}</div>
                <h3 className="text-lg font-bold text-white mb-2">{active.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{active.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-sm w-full glass rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20"
              >
                <X className="w-4 h-4 text-white" />
              </button>
              <div className={`bg-gradient-to-b ${lightbox.bg} p-6`}>
                <div className="text-sm font-bold text-slate-300 mb-4">{lightbox.title}</div>
                <MockScreen screenshot={lightbox} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
