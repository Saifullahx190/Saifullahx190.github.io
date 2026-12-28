import React, { useState } from "react";
import { Cpu, ShieldCheck, Smartphone, Server, Database, Globe, Zap, Lock } from "lucide-react";
import { playClick } from "../utils/soundEngine";

const ARCHITECTURES = [
  {
    id: "polytechnic-strangers",
    name: "Polytechnic Strangers",
    badge: "FULL-STACK + E2E CRYPTO",
    accent: "from-sky-400 to-indigo-500",
    border: "border-sky-500/30",
    summary:
      "Production BTEB PDF parsing & real-time encrypted student hub running on Ubuntu VPS behind Anti-DDoS Nginx + Cloudflare.",
    metrics: [
      { label: "Automated Tests", value: "339 Passing" },
      { label: "Offline Cache", value: "0ms IndexedDB" },
      { label: "Encryption", value: "ECDH + AES-256-GCM" },
    ],
    nodes: [
      {
        title: "BTEB PDF Stream",
        role: "Input Layer",
        icon: Globe,
        detail: "Ingests official multi-page BTEB result PDFs with Bangla digits, repeating headers, and cross-page wraps.",
      },
      {
        title: "Hardened Parser Engine",
        role: "Core Compute",
        icon: Cpu,
        detail: "State-machine parser handling 8th-sem CGPA breakdowns, referred subjects, and zero-collision sheet IDs.",
      },
      {
        title: "Disk-Backed Index",
        role: "Low-RAM Storage",
        icon: Database,
        detail: "Indexes up to 160 published sheets on a 2GB RAM VPS with polite Retry-After bulk batching.",
      },
      {
        title: "WebRTC + E2E Shield",
        role: "Realtime Layer",
        icon: Lock,
        detail: "Peer-to-peer DataChannels, Walkie-Talkie voice mask, and ECDH P-256 + HKDF-SHA-256 + AES-256-GCM.",
      },
    ],
  },
  {
    id: "lost-modesty",
    name: "Lost Modesty Android",
    badge: "KOTLIN + JETPACK COMPOSE",
    accent: "from-amber-400 to-purple-500",
    border: "border-amber-500/30",
    summary:
      "Google Play native Android reading sanctuary engineered with Room local-first storage, Firebase sync, and automated signed AAB builds.",
    metrics: [
      { label: "UI Polish", value: "120Hz OLED" },
      { label: "CI/CD Release", value: "GitHub Actions AAB" },
      { label: "Habit Engine", value: "365-Day Heatmap" },
    ],
    nodes: [
      {
        title: "Jetpack Compose UI",
        role: "Presentation",
        icon: Smartphone,
        detail: "Adaptive circadian & OLED True-Black night mode, one-handed thumb-zone bar, and Home-Screen Sanctuary widget.",
      },
      {
        title: "Editorial Footnote Parser",
        role: "Reader Engine",
        icon: Zap,
        detail: "Separates printed-book Bengali footnotes & references cleanly while excluding raw footnotes from Sakinah Voice TTS.",
      },
      {
        title: "Encrypted Room Vault",
        role: "Local Privacy",
        icon: ShieldCheck,
        detail: "Offline-first Room database powering the Private Recovery Zone, encrypted habit tracker, and Urge SOS.",
      },
      {
        title: "Firestore Super Admin",
        role: "Cloud Sync",
        icon: Server,
        detail: "Real-time bookmark sync and bulk Unicode JSON book ingestion with automated GitHub Actions release signing.",
      },
    ],
  },
  {
    id: "my-teletalk",
    name: "My Teletalk Redesign",
    badge: "OFFLINE-FIRST TELECOM",
    accent: "from-emerald-400 to-teal-500",
    border: "border-emerald-500/30",
    summary:
      "Resilient native Android telecom companion built to work even with zero mobile data using USSD/SMS fallback and cryptographic deep links.",
    metrics: [
      { label: "JVM Unit Tests", value: "32/32 Passing" },
      { label: "Fallback Bridge", value: "*111# / 16222 SMS" },
      { label: "Security", value: "SHA-256 Deep Links" },
    ],
    nodes: [
      {
        title: "Account Digital Twin",
        role: "Simulation",
        icon: Cpu,
        detail: "30-day interactive time-scrubber predicting pack expiry and balance usage across 52 official Teletalk packs.",
      },
      {
        title: "Smart Banglish Search",
        role: "Offline NLP",
        icon: Zap,
        detail: "Instant offline Bengali & Banglish command search with global HindSiliguri typography.",
      },
      {
        title: "Zero-Signal Fallback",
        role: "Resilience",
        icon: ShieldCheck,
        detail: "Automatically bridges to *111# / *152# USSD, 16222 SMS, and 21x21 offline Family Recharge QR passes.",
      },
      {
        title: "StateGuard & Vault",
        role: "Android System",
        icon: Smartphone,
        detail: "Dual-slot self-healing checkpoints, FLAG_SECURE Exam Vault, 4x2 widget, and PPU Lock Quick Settings tile.",
      },
    ],
  },
];

const ArchitectureLab = () => {
  const [selectedId, setSelectedId] = useState(ARCHITECTURES[0].id);
  const [activeNode, setActiveNode] = useState(0);

  const current = ARCHITECTURES.find((a) => a.id === selectedId) || ARCHITECTURES[0];

  const handleSelectArch = (id) => {
    playClick();
    setSelectedId(id);
    setActiveNode(0);
  };

  return (
    <section className="relative z-10 px-[5%] lg:px-[10%] py-16 text-white" id="Architecture">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            INTERACTIVE SYSTEM BLUEPRINT LAB
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#6366f1] via-purple-400 to-sky-400 bg-clip-text text-transparent">
            Live Architecture Explorer
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
            Inspect how my production Android and web systems process data, stay resilient offline, and protect user privacy.
          </p>
        </div>

        {/* System Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {ARCHITECTURES.map((arch) => {
            const isSelected = arch.id === selectedId;
            return (
              <button
                key={arch.id}
                onClick={() => handleSelectArch(arch.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border ${
                  isSelected
                    ? `bg-gradient-to-r ${arch.accent} text-slate-950 border-transparent shadow-lg scale-105`
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {arch.name}
              </button>
            );
          })}
        </div>

        {/* Main Blueprint Panel */}
        <div className={`rounded-3xl bg-white/[0.03] backdrop-blur-xl border ${current.border} p-6 md:p-8 shadow-2xl`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-indigo-300 uppercase">
                {current.badge}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">{current.name}</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">{current.summary}</p>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-center"
                >
                  <div className="text-xs sm:text-sm font-bold text-white">{m.value}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Animated Pipeline Nodes */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {current.nodes.map((node, idx) => {
              const Icon = node.icon;
              const isActive = activeNode === idx;
              return (
                <button
                  key={node.title}
                  onClick={() => {
                    playClick();
                    setActiveNode(idx);
                  }}
                  className={`text-left relative p-4 rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "bg-indigo-500/15 border-indigo-400/60 shadow-lg shadow-indigo-500/10 -translate-y-1"
                      : "bg-black/30 border-white/10 hover:border-white/25 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-white/10 text-indigo-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-slate-400">
                      STAGE 0{idx + 1}
                    </span>
                  </div>
                  <div className="text-xs text-indigo-300 font-mono uppercase">{node.role}</div>
                  <div className="text-base font-semibold text-white mt-0.5">{node.title}</div>
                  <div className="mt-3 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${current.accent} transition-all duration-700 ${
                        isActive ? "w-full" : "w-1/3 opacity-50"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Node Deep-Dive */}
          <div className="mt-6 p-5 rounded-2xl bg-black/50 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-emerald-400 uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Active Node Telemetry — Stage 0{activeNode + 1}: {current.nodes[activeNode].title}
              </div>
              <p className="text-sm sm:text-base text-slate-200 mt-1.5 leading-relaxed">
                {current.nodes[activeNode].detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureLab;
