"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const steps = [
  {
    id: 1,
    icon: "📉",
    title: "Stock Low Detected",
    desc: "HX711 sensor registers weight drop below threshold. ESP32 pushes alert to Firebase in real-time.",
    color: "#ef4444",
    duration: 1000,
  },
  {
    id: 2,
    icon: "🤖",
    title: "AI Generates Order",
    desc: "Gemini AI analyzes consumption patterns and generates an optimized purchase order with optimal quantity.",
    color: "#6366f1",
    duration: 2000,
  },
  {
    id: 3,
    icon: "💬",
    title: "Supplier Communication",
    desc: "WhatsApp agent sends order to supplier, negotiates terms, and requests delivery confirmation.",
    color: "#8b5cf6",
    duration: 3000,
  },
  {
    id: 4,
    icon: "✅",
    title: "Delivery Confirmed",
    desc: "Supplier confirms delivery schedule. AI agent logs confirmation and schedules inventory update.",
    color: "#10b981",
    duration: 4000,
  },
  {
    id: 5,
    icon: "📦",
    title: "Inventory Updated",
    desc: "On delivery, weight sensors register new stock. Firebase and Flutter app sync updated inventory levels.",
    color: "#a78bfa",
    duration: 5000,
  },
];

function StepCard({ step, index, isActive, isCompleted }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="flex items-start gap-4"
    >
      {/* Step indicator */}
      <div className="flex flex-col items-center shrink-0">
        <motion.div
          animate={
            isActive
              ? { scale: [1, 1.15, 1], boxShadow: [`0 0 0px ${step.color}`, `0 0 30px ${step.color}`, `0 0 0px ${step.color}`] }
              : {}
          }
          transition={{ duration: 1.5, repeat: isActive ? Infinity : 0 }}
          className="w-14 h-14 rounded-2xl text-2xl flex items-center justify-center transition-all duration-500"
          style={{
            background: isCompleted || isActive ? step.color + "25" : "rgba(255,255,255,0.04)",
            boxShadow: isCompleted || isActive ? `0 0 20px ${step.color}30` : "none",
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: isCompleted || isActive ? step.color + "50" : "rgba(255,255,255,0.08)",
          }}
        >
          {isCompleted ? "✓" : step.icon}
        </motion.div>
        {index < steps.length - 1 && (
          <div className="w-0.5 h-8 mt-2" style={{
            background: isCompleted
              ? `linear-gradient(180deg, ${step.color}, ${steps[index + 1].color})`
              : "rgba(255,255,255,0.08)"
          }} />
        )}
      </div>

      {/* Content */}
      <div
        className="flex-1 pb-6 transition-all duration-500"
        style={{ opacity: isActive || isCompleted ? 1 : 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1.5">
          <h3 className="font-bold text-white">{step.title}</h3>
          {isActive && (
            <span
              className="text-xs px-2 py-0.5 rounded-full animate-pulse"
              style={{ background: step.color + "25", color: step.color }}
            >
              Processing…
            </span>
          )}
          {isCompleted && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
              Done
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}

export default function LiveWorkflow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timers = steps.map((step, i) =>
      setTimeout(() => setActiveStep(i), step.duration)
    );
    const reset = setTimeout(() => setActiveStep(0), 7000);
    return () => { timers.forEach(clearTimeout); clearTimeout(reset); };
  }, [isInView]);

  return (
    <section id="workflow" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-indigo-300 text-sm font-medium mb-4 border border-indigo-500/30">
            End-to-End Automation
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Live <span className="gradient-text">Workflow</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Watch AutoShelf AI handle a complete restocking cycle autonomously —
            from stock detection to delivery confirmation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start" ref={ref}>
          {/* Steps */}
          <div className="flex flex-col">
            {steps.map((step, i) => (
              <StepCard
                key={step.id}
                step={step}
                index={i}
                isActive={activeStep === i}
                isCompleted={activeStep > i}
              />
            ))}
          </div>

          {/* Stats + Highlight */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            {/* Animated status display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass rounded-3xl p-8"
              style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.12))", borderColor: "rgba(99,102,241,0.2)" }}
            >
              <div className="text-center mb-6">
                <motion.div
                  key={activeStep}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-5xl mb-3"
                >
                  {steps[Math.min(activeStep, steps.length - 1)].icon}
                </motion.div>
                <motion.div
                  key={activeStep + "title"}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-lg font-bold text-white mb-1"
                >
                  {steps[Math.min(activeStep, steps.length - 1)].title}
                </motion.div>
                <div className="text-sm text-slate-400">
                  Step {Math.min(activeStep + 1, steps.length)} of {steps.length}
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #6366f1, #a78bfa)" }}
                  animate={{ width: `${((activeStep) / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Avg Detection Time", val: "< 1s", icon: "⚡" },
                { label: "Order Generation", val: "< 2s", icon: "🤖" },
                { label: "Supplier Response", val: "~2 min", icon: "💬" },
                { label: "Full Cycle Time", val: "< 5 min", icon: "🔄" },
              ].map((kpi) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass rounded-xl p-4"
                >
                  <div className="text-2xl mb-1.5">{kpi.icon}</div>
                  <div className="text-lg font-bold gradient-text">{kpi.val}</div>
                  <div className="text-xs text-slate-500">{kpi.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Note */}
            <div className="glass rounded-2xl p-5 border-l-4 border-indigo-500">
              <p className="text-sm text-slate-300 leading-relaxed">
                <span className="font-semibold text-white">Zero human intervention required.</span>{" "}
                The entire workflow runs autonomously 24/7 — AutoShelf AI handles everything from
                detection through delivery confirmation and stock update.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
