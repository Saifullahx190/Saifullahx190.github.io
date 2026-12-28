import React, { useState, lazy, Suspense } from "react";
import {
  Smartphone,
  Server,
  Cpu,
  Radio,
  ShieldAlert,
  Orbit,
  Lock,
  BadgeCheck,
  Sparkles,
  Database,
  Brain,
  HardDrive,
  Globe2,
  Languages,
  Gauge,
} from "lucide-react";
import { runViewTransition } from "../utils/viewTransition";
import { playClick } from "../utils/soundEngine";
import ErrorBoundary from "./ErrorBoundary";

const AndroidLiveStage = lazy(() => import("./AndroidLiveStage"));
const ArchitectureLab = lazy(() => import("./ArchitectureLab"));
const QuantumSystemsDeck = lazy(() => import("./QuantumSystemsDeck"));
const DistributedLab = lazy(() => import("./DistributedLab"));
const SingularityLab = lazy(() => import("./SingularityLab"));
const HypernovaLab = lazy(() => import("./HypernovaLab"));
const CryptoLab = lazy(() => import("./CryptoLab"));
const HolographicGitHubBay = lazy(() => import("./HolographicGitHubBay"));
const ZenithBay = lazy(() => import("./ZenithBay"));
const GenesisBay = lazy(() => import("./GenesisBay"));
const SovereignBay = lazy(() => import("./SovereignBay"));
const CelestialBay = lazy(() => import("./CelestialBay"));
const TranscendenceBay = lazy(() => import("./TranscendenceBay"));
const EternityBay = lazy(() => import("./EternityBay"));

const BAYS = [
  { id: "android", label: "3-App Android", icon: Smartphone },
  { id: "holo", label: "3D ID & GitHub", icon: BadgeCheck },
  { id: "k8s", label: "K8s Chaos", icon: Server },
  { id: "wasm", label: "WASM & Vitals", icon: Cpu },
  { id: "webrtc", label: "WebRTC & Sync", icon: Radio },
  { id: "silicon", label: "WebGPU & GZIP", icon: ShieldAlert },
  { id: "physics", label: "Physics & FFT", icon: Orbit },
  { id: "crypto", label: "AES-256 Lab", icon: Lock },
  { id: "sql", label: "Live SQL & PDF", icon: Database },
  { id: "vector", label: "Vector AI & Demo", icon: Brain },
  { id: "opfs", label: "OPFS & Radar", icon: HardDrive },
  { id: "locks", label: "Web Locks & TZ", icon: Globe2 },
  { id: "codec", label: "Codec & Bengali", icon: Languages },
  { id: "waterfall", label: "Waterfall & Pitch", icon: Gauge },
];

const EngineeringOSHub = ({
  clusterState,
  setClusterState,
  syncedTabs,
  onBroadcastPing,
  lastSyncEvent,
  onOpenTerminal,
  onToggleMatrix,
}) => {
  const [activeBay, setActiveBay] = useState("android");

  const switchBay = (id) => {
    playClick();
    runViewTransition(() => setActiveBay(id));
  };

  return (
    <section id="Singularity" className="px-[5%] lg:px-[10%] py-10 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            APEX V15 ETERNITY • 14-BAY INTERACTIVE ENGINEERING OS
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#c084fc]">
            Live Systems Command Center
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto mt-2">
            Switch between 14 real browser-native engines—zero heavy bloat, only the active module mounts for locked 120Hz scrolling.
          </p>
        </div>

        {/* Sleek 8-Bay Selector Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {BAYS.map((bay) => {
            const Icon = bay.icon;
            const active = activeBay === bay.id;
            return (
              <button
                key={bay.id}
                onClick={() => switchBay(bay.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] scale-[1.02]"
                    : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{bay.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Bay Viewport */}
        <ErrorBoundary>
        <Suspense
          fallback={
            <div className="h-64 rounded-3xl bg-white/5 border border-white/10 animate-pulse flex items-center justify-center text-xs text-slate-400">
              Hydrating Engineering Module...
            </div>
          }
        >
          {activeBay === "android" && <AndroidLiveStage />}
          {activeBay === "holo" && (
            <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-indigo-500/25 p-5 sm:p-8 shadow-2xl">
              <HolographicGitHubBay />
            </div>
          )}
          {activeBay === "k8s" && (
            <ArchitectureLab clusterState={clusterState} setClusterState={setClusterState} />
          )}
          {activeBay === "wasm" && (
            <QuantumSystemsDeck onOpenTerminal={onOpenTerminal} onToggleMatrix={onToggleMatrix} />
          )}
          {activeBay === "webrtc" && (
            <DistributedLab
              syncedTabs={syncedTabs}
              onBroadcastPing={onBroadcastPing}
              lastSyncEvent={lastSyncEvent}
            />
          )}
          {activeBay === "silicon" && <SingularityLab />}
          {activeBay === "physics" && <HypernovaLab />}
          {activeBay === "crypto" && <CryptoLab />}
          {activeBay === "sql" && <ZenithBay />}
          {activeBay === "vector" && <GenesisBay />}
          {activeBay === "opfs" && <SovereignBay />}
          {activeBay === "locks" && <CelestialBay />}
          {activeBay === "codec" && <TranscendenceBay />}
          {activeBay === "waterfall" && <EternityBay />}
        </Suspense>
        </ErrorBoundary>
      </div>
    </section>
  );
};

export default EngineeringOSHub;
