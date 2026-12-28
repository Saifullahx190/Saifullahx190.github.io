import React, { useState, useEffect, useRef } from "react";
import {
  Cpu,
  ShieldCheck,
  Smartphone,
  Server,
  Database,
  Globe,
  Zap,
  Lock,
  Flame,
  Skull,
  WifiOff,
  Activity,
} from "lucide-react";
import { playClick, playPulse } from "../utils/soundEngine";

const ARCHITECTURES = [
  {
    id: "polytechnic-strangers",
    name: "Polytechnic Strangers",
    badge: "K8S-STYLE MICRO-TOPOLOGY • BTEB ENGINE",
    accent: "from-sky-400 to-indigo-500",
    border: "border-sky-500/30",
    summary:
      "Production BTEB PDF parsing & real-time encrypted student hub running behind Anti-DDoS Nginx + Cloudflare with 0ms IndexedDB offline cache.",
    nodes: [
      { title: "Nginx + Cloudflare", role: "Ingress Shield", icon: Globe, detail: "SSL termination, Anti-DDoS Auto-Shield, and 150+ SSR SEO fallback pages." },
      { title: "BTEB PDF Parser", role: "Compute Pods", icon: Cpu, detail: "339 passing unit tests handling multiline 8th-sem CGPA, Bangla digits, and referred subjects." },
      { title: "Disk-Backed Index", role: "Low-RAM Store", icon: Database, detail: "Indexes 160+ published sheets cleanly on a 2GB RAM VPS with Retry-After batching." },
      { title: "WebRTC + E2E Core", role: "Realtime Mesh", icon: Lock, detail: "ECDH P-256 + HKDF-SHA-256 + AES-256-GCM study rooms and P2P DataChannels." },
    ],
  },
  {
    id: "lost-modesty",
    name: "Lost Modesty Android",
    badge: "KOTLIN • JETPACK COMPOSE • PLAY STORE",
    accent: "from-amber-400 to-purple-500",
    border: "border-amber-500/30",
    summary:
      "Google Play native Android reading sanctuary engineered with Room local-first storage, Firebase sync, and automated signed AAB builds.",
    nodes: [
      { title: "Compose 120Hz UI", role: "Presentation", icon: Smartphone, detail: "Adaptive circadian & OLED True-Black night mode, thumb-zone controls, and Sanctuary widget." },
      { title: "Editorial Parser", role: "Reader Engine", icon: Zap, detail: "Separates Bengali printed-book footnotes cleanly while excluding raw footnotes from Sakinah TTS." },
      { title: "Encrypted Room", role: "Local Vault", icon: ShieldCheck, detail: "Offline-first Room database powering the Private Recovery Zone, 365-day heatmap, and Urge SOS." },
      { title: "Firestore + CI/CD", role: "Cloud Sync", icon: Server, detail: "Real-time bookmark sync, Super Admin Unicode JSON importer, and GitHub Actions signed AAB." },
    ],
  },
  {
    id: "my-teletalk",
    name: "My Teletalk Redesign",
    badge: "OFFLINE-FIRST TELECOM • ZERO-SIGNAL",
    accent: "from-emerald-400 to-teal-500",
    border: "border-emerald-500/30",
    summary:
      "Resilient native Android telecom companion built to operate even at zero mobile data via USSD/SMS fallback and cryptographic deep links.",
    nodes: [
      { title: "Digital Twin Engine", role: "30-Day Sim", icon: Cpu, detail: "Interactive 30-day time-scrubber forecasting pack expiry across 52 official Teletalk packs." },
      { title: "Banglish Smart NLP", role: "Offline Search", icon: Zap, detail: "Instant offline Bengali & Banglish command search with HindSiliguri typography." },
      { title: "Zero-Signal Bridge", role: "USSD / SMS", icon: ShieldCheck, detail: "Seamless fallback to *111# / *152# USSD, 16222 SMS, and 21x21 offline Family Recharge QR." },
      { title: "StateGuard & Vault", role: "System Layer", icon: Smartphone, detail: "Dual-slot self-healing checkpoints, FLAG_SECURE Exam Vault, 4x2 widget, and PPU Lock tile." },
    ],
  },
  {
    id: "titil-dot-net",
    name: "Titil Dot Net ISP",
    badge: "ISP FIELD • HR • FIREBASE AI",
    accent: "from-cyan-400 to-slate-400",
    border: "border-cyan-500/30",
    summary:
      "Native Android ISP Field & HR operations app for TITIL.NET (Madhabpur) combining Wi-Fi blueprint mapping, sub-dealer wallets, and PTT comms.",
    nodes: [
      { title: "NetPulse Titanium UI", role: "Field UX", icon: Smartphone, detail: "Brushed Titanium Android interface featuring a 4-room interactive Wi-Fi blueprint mapper." },
      { title: "Reseller & TJ Box", role: "ISP Engine", icon: Cpu, detail: "Sub-dealer wallet engine and optical TJ box field tracking for ISP technicians." },
      { title: "Firebase AI + Check", role: "AI & Security", icon: ShieldCheck, detail: "Firebase AI Logic paired with Firebase App Check and unit-tested Firestore security rules." },
      { title: "PTT & HR Dispatch", role: "Realtime Ops", icon: Zap, detail: "Push-to-Talk (PTT) technician trigger behavior and real-time HR/field task coordination." },
    ],
  },
];

const ArchitectureLab = ({ clusterState, setClusterState }) => {
  const [selectedId, setSelectedId] = useState(ARCHITECTURES[0].id);
  const [activeNode, setActiveNode] = useState(0);
  const [metrics, setMetrics] = useState({ rps: 328, latencyMs: 14, cpuPct: 24 });
  const [killedPodIdx, setKilledPodIdx] = useState(null);
  const [eventLog, setEventLog] = useState("Cluster healthy — all pods running on Web Worker telemetry.");
  const workerRef = useRef(null);

  const current = ARCHITECTURES.find((a) => a.id === selectedId) || ARCHITECTURES[0];

  useEffect(() => {
    try {
      const w = new Worker(new URL("../workers/clusterWorker.js", import.meta.url), {
        type: "module",
      });
      workerRef.current = w;
      w.onmessage = (e) => {
        const d = e.data;
        setMetrics({ rps: d.rps, latencyMs: d.latencyMs, cpuPct: d.cpuPct });
      };
      return () => w.terminate();
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    workerRef.current?.postMessage({ type: "SET_REPLICAS", payload: clusterState.replicas });
    workerRef.current?.postMessage({ type: "SET_SPIKE", payload: clusterState.trafficSpike });
    workerRef.current?.postMessage({ type: "SET_ZERO_SIGNAL", payload: clusterState.zeroSignal });
  }, [clusterState]);

  const triggerSpike = () => {
    playPulse();
    const next = !clusterState.trafficSpike;
    setClusterState((prev) => ({
      ...prev,
      trafficSpike: next,
      zeroSignal: false,
      replicas: next ? 6 : 2,
    }));
    setEventLog(
      next
        ? "HPA Autoscaler triggered: Traffic spike detected -> scaled replicas from 2 to 6 pods."
        : "Traffic normalized -> HPA scaled replicas back to 2 pods."
    );
  };

  const triggerKillPod = () => {
    playPulse();
    const target = Math.floor(Math.random() * clusterState.replicas);
    setKilledPodIdx(target);
    setEventLog(`Pod #${target + 1} terminated (CrashLoopBackOff) -> Control Plane spinning replacement...`);
    setTimeout(() => {
      setKilledPodIdx(null);
      setEventLog(`Self-Healing complete: Replacement pod #${target + 1} Ready in 1.6s (zero downtime).`);
    }, 1600);
  };

  const triggerZeroSignal = () => {
    playClick();
    const next = !clusterState.zeroSignal;
    setClusterState((prev) => ({ ...prev, zeroSignal: next, trafficSpike: false }));
    setEventLog(
      next
        ? "Zero-Signal Mode Active: 0ms IndexedDB Cache + Offline Room Vault + *111# USSD Bridge engaged."
        : "Online connectivity restored -> Cloud sync & live edge telemetry resumed."
    );
  };

  return (
    <section className="no-print relative z-10 px-[5%] lg:px-[10%] py-16 text-white" id="Architecture">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            WEB WORKER • KUBERNETES-INSPIRED CONTROL PLANE
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
            Live Architecture &amp; Self-Healing Cluster Lab
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
            Test real chaos engineering directly in the browser — spike traffic, kill a pod, or cut network signal to watch auto-scaling and offline resilience in action.
          </p>
        </div>

        {/* System Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-7">
          {ARCHITECTURES.map((arch) => {
            const isSelected = arch.id === selectedId;
            return (
              <button
                key={arch.id}
                onClick={() => {
                  playClick();
                  setSelectedId(arch.id);
                  setActiveNode(0);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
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

        {/* Control Plane Box */}
        <div className={`rounded-3xl bg-white/[0.03] backdrop-blur-xl border ${current.border} p-6 md:p-8 shadow-2xl`}>
          {/* Top Metrics + Chaos Controls */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-6 border-b border-white/10">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-indigo-300 uppercase">
                {current.badge}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">{current.name}</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-xl">{current.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={triggerSpike}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  clusterState.trafficSpike
                    ? "bg-amber-500/25 border-amber-400 text-amber-200"
                    : "bg-white/5 border-white/15 text-slate-200 hover:bg-amber-500/15 hover:border-amber-400/40"
                }`}
              >
                <Flame className="w-4 h-4 text-amber-400" />
                {clusterState.trafficSpike ? "Stop Traffic Spike" : "Simulate Traffic Spike"}
              </button>

              <button
                onClick={triggerKillPod}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 border border-white/15 text-slate-200 hover:bg-rose-500/20 hover:border-rose-400/50 transition-all"
              >
                <Skull className="w-4 h-4 text-rose-400" />
                Kill Random Pod
              </button>

              <button
                onClick={triggerZeroSignal}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  clusterState.zeroSignal
                    ? "bg-emerald-500/25 border-emerald-400 text-emerald-200"
                    : "bg-white/5 border-white/15 text-slate-200 hover:bg-emerald-500/15 hover:border-emerald-400/40"
                }`}
              >
                <WifiOff className="w-4 h-4 text-emerald-400" />
                {clusterState.zeroSignal ? "Zero-Signal ON" : "Zero-Signal Mode"}
              </button>
            </div>
          </div>

          {/* Live Pod Grid + Telemetry Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-black/45 border border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400 mr-1">ACTIVE PODS ({clusterState.replicas}):</span>
              {Array.from({ length: clusterState.replicas }).map((_, i) => {
                const isKilled = killedPodIdx === i;
                return (
                  <span
                    key={i}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all ${
                      isKilled
                        ? "bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse"
                        : clusterState.zeroSignal
                        ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                        : "bg-indigo-500/15 border-indigo-400/35 text-indigo-200"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isKilled ? "bg-rose-400" : "bg-emerald-400 animate-pulse"
                      }`}
                    />
                    pod-0{i + 1} {isKilled ? "HEALING" : "READY"}
                  </span>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-sky-300">{metrics.rps} req/s</span>
              <span className="text-emerald-300">{metrics.latencyMs}ms p95</span>
              <span className="text-purple-300">CPU {metrics.cpuPct}%</span>
            </div>
          </div>

          {/* Pipeline Stages */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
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
                  className={`text-left relative p-4 rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isActive
                      ? "bg-indigo-500/15 border-indigo-400/60 shadow-lg -translate-y-1"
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
                  <div className="text-[11px] text-indigo-300 font-mono uppercase">{node.role}</div>
                  <div className="text-base font-semibold text-white mt-0.5">{node.title}</div>
                  <div className="mt-3 h-1 w-full rounded-full bg-white/10 overflow-hidden relative">
                    <div
                      className={`h-full w-1/2 rounded-full bg-gradient-to-r ${current.accent} animate-packet`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Event Log + Stage Detail */}
          <div className="mt-6 p-4 rounded-2xl bg-black/55 border border-white/10 space-y-2">
            <div className="text-xs font-mono text-emerald-400 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5" />
              <span>{eventLog}</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              <strong className="text-indigo-300">Stage 0{activeNode + 1} ({current.nodes[activeNode].title}):</strong>{" "}
              {current.nodes[activeNode].detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureLab;
