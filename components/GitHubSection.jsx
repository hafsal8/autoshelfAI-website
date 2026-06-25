"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";

const repos = [
  {
    name: "AutoShelf AI",
    handle: "AutoShelf-AI",
    desc: "Main platform repository — Flutter app, Firebase integration, ESP32 firmware, and the complete IoT pipeline for autonomous inventory management.",
    stars: 48,
    forks: 12,
    language: "Dart",
    langColor: "#54C5F8",
    topics: ["Flutter", "Firebase", "ESP32", "IoT", "Inventory", "HX711"],
    link: "https://github.com/hafsal8",
    icon: "📦",
    color: "#6366f1",
    updated: "2 days ago",
  },
  {
    name: "AutoShelf Agent",
    handle: "AutoShelf-Agent",
    desc: "Autonomous AI purchasing agent — Node.js backend with Gemini AI integration and Baileys WhatsApp automation for fully autonomous supplier communication.",
    stars: 63,
    forks: 18,
    language: "JavaScript",
    langColor: "#F7DF1E",
    topics: ["Node.js", "Gemini AI", "WhatsApp", "Baileys", "Agentic AI", "Automation"],
    link: "https://github.com/hafsal8",
    icon: "🤖",
    color: "#8b5cf6",
    updated: "1 day ago",
  },
];

function RepoCard({ repo, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl p-7 flex flex-col gap-5 group relative overflow-hidden cursor-default"
    >
      {/* Hover gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at top left, ${repo.color}10, transparent 60%)` }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl text-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
            style={{ background: repo.color + "20" }}
          >
            {repo.icon}
          </div>
          <div>
            <h3 className="font-bold text-white text-lg leading-tight">{repo.name}</h3>
            <span className="text-xs text-slate-500 font-mono">hafsal8/{repo.handle}</span>
          </div>
        </div>
        <a
          href={repo.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </a>
      </div>

      {/* Description */}
      <p className="relative z-10 text-sm text-slate-400 leading-relaxed flex-1">{repo.desc}</p>

      {/* Topics */}
      <div className="relative z-10 flex flex-wrap gap-2">
        {repo.topics.map((topic) => (
          <span
            key={topic}
            className="text-xs px-2.5 py-1 rounded-lg"
            style={{ background: repo.color + "15", color: repo.color }}
          >
            {topic}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/[0.06]">
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ background: repo.langColor }} />
            {repo.language}
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5" />
            {repo.stars}
          </span>
          <span className="flex items-center gap-1">
            <GitFork className="w-3.5 h-3.5" />
            {repo.forks}
          </span>
        </div>
        <span className="text-xs text-slate-600">Updated {repo.updated}</span>
      </div>

      {/* GitHub button */}
      <a
        href={repo.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 w-full flex items-center justify-center gap-2 py-2.5 glass rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition-all duration-200 group-hover:border-opacity-60"
        style={{ borderColor: repo.color + "40" }}
      >
        <GithubIcon className="w-4 h-4" />
        View on GitHub
      </a>
    </motion.div>
  );
}

export default function GitHubSection() {
  return (
    <section id="github" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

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
            Open Source
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="gradient-text">GitHub</span> Repositories
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            AutoShelf AI is open source. Explore the code, contribute, or fork
            it to build your own intelligent inventory system.
          </p>
        </motion.div>

        {/* Repo cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {repos.map((repo, i) => (
            <RepoCard key={repo.name} repo={repo} index={i} />
          ))}
        </div>

        {/* GitHub profile CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-4"
        >
          <a
            href="https://github.com/hafsal8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 glass rounded-2xl text-white font-semibold hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
          >
            <GithubIcon className="w-5 h-5" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </a>
          <p className="text-sm text-slate-500">github.com/hafsal8</p>
        </motion.div>
      </div>
    </section>
  );
}
