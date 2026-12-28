import React, { useState, useEffect, useRef } from "react";
import { Cpu, Database, Activity, Mic, MicOff, Zap, CheckCircle2, Sparkles } from "lucide-react";
import { runWasmVsJsBenchmark } from "../utils/wasmEngine";
import { idbGet, idbSet, getStorageTelemetry } from "../utils/idbVault";
import { PROJECTS } from "../data/portfolioData";
import { playClick, playPulse, playSyncChime } from "../utils/soundEngine";

const QuantumSystemsDeck = ({ onOpenTerminal, onToggleMatrix }) => {
  const [activeTab, setActiveTab] = useState("wasm");

  // WASM state
  const [wasmRunning, setWasmRunning] = useState(false);
  const [wasmResult, setWasmResult] = useState(null);

  // IndexedDB Vault state
  const [idbStats, setIdbStats] = useState({ visits: 1, readMs: 0, usageKb: 0, quotaMb: 0, cachedCount: 0 });
  const [idbStatus, setIdbStatus] = useState("Ready");

  // Live Hardware & Core Web Vitals state
  const [fps, setFps] = useState(60);
  const [vitals, setVitals] = useState({
    lcp: "Measuring...",
    cls: "0.000",
    cores: typeof navigator !== "undefined" ? navigator.hardwareConcurrency || "N/A" : "N/A",
    memory: typeof navigator !== "undefined" && navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "Browser Managed",
    network: typeof navigator !== "undefined" && navigator.connection ? `${navigator.connection.effectiveType?.toUpperCase()} (${navigator.connection.rtt || 0}ms)` : "Online",
  });

  // Voice Command state
  const [listening, setListening] = useState(false);
  const [voiceLog, setVoiceLog] = useState('Try saying: "projects", "about", "contact", "terminal", or "matrix"');
  const recognitionRef = useRef(null);

  // Hydrate IndexedDB Vault on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const t0 = performance.now();
        const prev = (await idbGet("visit_count")) || 0;
        const nextVisits = prev + 1;
        await idbSet("visit_count", nextVisits);
        await idbSet("cached_projects", PROJECTS.map((p) => ({ id: p.id, Title: p.Title })));
        const readStart = performance.now();
        const cached = (await idbGet("cached_projects")) || [];
        const readMs = +(performance.now() - readStart).toFixed(2);
        const storage = await getStorageTelemetry();
        if (mounted) {
          setIdbStats({
            visits: nextVisits,
            readMs,
            usageKb: storage.usageKb,
            quotaMb: storage.quotaMb,
            cachedCount: cached.length,
          });
          setIdbStatus(`Hydrated in ${+(performance.now() - t0).toFixed(1)} ms`);
        }
      } catch {
        if (mounted) setIdbStatus("Private browsing / IDB restricted");
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Real-time FPS + Core Web Vitals PerformanceObserver
  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now) => {
      frames++;
      if (now - last >= 1000) {
        setFps(Math.min(240, Math.round((frames * 1000) / (now - last))));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    let lcpObs;
    let clsObs;
    try {
      if (typeof PerformanceObserver !== "undefined") {
        lcpObs = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          if (lastEntry) {
            setVitals((v) => ({ ...v, lcp: `${Math.round(lastEntry.startTime)} ms` }));
          }
        });
        lcpObs.observe({ type: "largest-contentful-paint", buffered: true });

        let clsScore = 0;
        clsObs = new PerformanceObserver((list) => {
          for (const e of list.getEntries()) {
            if (!e.hadRecentInput) clsScore += e.value;
          }
          setVitals((v) => ({ ...v, cls: clsScore.toFixed(3) }));
        });
        clsObs.observe({ type: "layout-shift", buffered: true });
      }
    } catch {
      // ignore unsupported observer types
    }

    return () => {
      cancelAnimationFrame(raf);
      lcpObs?.disconnect();
      clsObs?.disconnect();
    };
  }, []);

  const handleRunWasm = async () => {
    if (wasmRunning) return;
    playPulse();
    setWasmRunning(true);
    try {
      const res = await runWasmVsJsBenchmark(15000000);
      setWasmResult(res);
      await idbSet("last_wasm_bench", res).catch(() => {});
      playSyncChime();
    } catch {
      setWasmResult({ error: "WebAssembly execution unavailable in this browser." });
    } finally {
      setWasmRunning(false);
    }
  };

  const handleReReadIdb = async () => {
    playClick();
    const t0 = performance.now();
    const cached = (await idbGet("cached_projects").catch(() => [])) || [];
    const readMs = +(performance.now() - t0).toFixed(2);
    const storage = await getStorageTelemetry();
    setIdbStats((s) => ({ ...s, readMs, cachedCount: cached.length, usageKb: storage.usageKb, quotaMb: storage.quotaMb }));
    setIdbStatus(`Zero-network IndexedDB read completed in ${readMs} ms`);
  };

  const toggleVoice = () => {
    playClick();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setVoiceLog("Web Speech API is supported on Chrome/Edge desktop & Android.");
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;
    setListening(true);
    setVoiceLog("Listening... say 'projects', 'about', 'contact', 'terminal', or 'matrix'");

    rec.onresult = (ev) => {
      const spoken = (ev.results[0]?.[0]?.transcript || "").toLowerCase();
      setVoiceLog(`Heard: "${spoken}"`);
      if (spoken.includes("project") || spoken.includes("work")) {
        document.getElementById("Portofolio")?.scrollIntoView({ behavior: "smooth" });
      } else if (spoken.includes("about")) {
        document.getElementById("About")?.scrollIntoView({ behavior: "smooth" });
      } else if (spoken.includes("contact") || spoken.includes("email")) {
        document.getElementById("Contact")?.scrollIntoView({ behavior: "smooth" });
      } else if (spoken.includes("terminal") || spoken.includes("console")) {
        onOpenTerminal?.();
      } else if (spoken.includes("matrix")) {
        onToggleMatrix?.();
      }
      playSyncChime();
    };
    rec.onerror = () => setVoiceLog("Microphone permission needed or no speech detected.");
    rec.onend = () => setListening(false);
    rec.start();
  };

  return (
    <section className="px-[5%] lg:px-[10%] py-8 relative z-10">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-purple-500/25 p-5 sm:p-8 shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              APEX V6 OMEGA • WASM + INDEXEDDB + CORE WEB VITALS + VOICE AI
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Native WebAssembly Kernel &amp; Live Browser Telemetry
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "wasm", label: "WASM Binary", icon: Cpu },
              { id: "idb", label: "0ms IndexedDB", icon: Database },
              { id: "vitals", label: `Vitals (${fps} FPS)`, icon: Activity },
              { id: "voice", label: "Voice OS", icon: Mic },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    playClick();
                    setActiveTab(t.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    activeTab === t.id
                      ? "bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white shadow-lg"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === "wasm" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Executes a real, hand-assembled <strong className="text-white">WebAssembly v1 binary module</strong> (<code className="text-indigo-300">WebAssembly.instantiate</code>) running 15,000,000 FNV-1a integer hash iterations directly in the browser&apos;s WASM VM vs JavaScript.
              </p>
              <button
                onClick={handleRunWasm}
                disabled={wasmRunning}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                {wasmRunning ? "Executing WASM..." : "Run 15M-Op WASM Binary"}
              </button>
            </div>

            {wasmResult && !wasmResult.error && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="text-xs uppercase text-emerald-300 font-semibold">Native WebAssembly</div>
                  <div className="text-2xl font-bold text-white mt-1">{wasmResult.wasmMs} ms</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Module: {wasmResult.binaryBytes} bytes • Hash {wasmResult.wasmHash}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30">
                  <div className="text-xs uppercase text-indigo-300 font-semibold">JavaScript Engine</div>
                  <div className="text-2xl font-bold text-white mt-1">{wasmResult.jsMs} ms</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Hash {wasmResult.jsHash} • {wasmResult.verified ? "Bit-Exact Match" : "Mismatch"}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30">
                  <div className="text-xs uppercase text-purple-300 font-semibold">Throughput Ratio</div>
                  <div className="text-2xl font-bold text-white mt-1">{wasmResult.speedup}x</div>
                  <div className="text-xs text-slate-300 mt-1">
                    15,000,000 native i32 ops verified
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "idb" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-xs text-slate-400">Your Local Visits</div>
              <div className="text-2xl font-bold text-white mt-1">#{idbStats.visits}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-xs text-slate-400">IndexedDB Read Latency</div>
              <div className="text-2xl font-bold text-emerald-300 mt-1">{idbStats.readMs} ms</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-xs text-slate-400">Cached Projects / Storage</div>
              <div className="text-lg font-bold text-indigo-300 mt-1">
                {idbStats.cachedCount} Apps • {idbStats.usageKb} KB
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={handleReReadIdb}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold"
              >
                Test 0ms Offline Read
              </button>
              <span className="text-[11px] text-emerald-300 font-mono">{idbStatus}</span>
            </div>
          </div>
        )}

        {activeTab === "vitals" && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: "Live Render", value: `${fps} FPS`, accent: "text-emerald-300" },
              { label: "LCP", value: vitals.lcp, accent: "text-indigo-300" },
              { label: "CLS Shift", value: vitals.cls, accent: "text-emerald-300" },
              { label: "CPU Cores", value: `${vitals.cores} Threads`, accent: "text-purple-300" },
              { label: "Network", value: vitals.network, accent: "text-sky-300" },
            ].map((item) => (
              <div key={item.label} className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-[11px] uppercase tracking-wide text-slate-400">{item.label}</div>
                <div className={`text-base sm:text-lg font-bold mt-1 ${item.accent} break-words`}>{item.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "voice" && (
          <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                Hands-Free Web Speech OS Navigator
              </div>
              <p className="text-xs sm:text-sm text-slate-300">{voiceLog}</p>
            </div>
            <button
              onClick={toggleVoice}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                listening
                  ? "bg-red-500/80 text-white animate-pulse"
                  : "bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white"
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {listening ? "Stop Listening" : "Start Voice Command"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default QuantumSystemsDeck;
