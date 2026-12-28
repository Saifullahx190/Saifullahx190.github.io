import React, { useState, useEffect } from "react";
import { Volume2, Square, Gauge, RefreshCw, Sparkles, CheckCircle2 } from "lucide-react";
import { playClick } from "../utils/soundEngine";

const PITCH_SCRIPT =
  "Hello! You are viewing the engineering portfolio of Md Abdur Rahman Saifullah, a Computer Science and Technology engineering student from Bangladesh. He builds production native Android apps with Kotlin and Jetpack Compose—including Lost Modesty on Google Play, My Teletalk Redesign with zero-signal USSD fallback, and Titil Dot Net for ISP field operations—alongside Polytechnic Strangers, a live full-stack BTEB platform with 339 passing tests and end-to-end encrypted WebRTC study rooms.";

const readWaterfall = () => {
  try {
    const nav = performance.getEntriesByType("navigation")?.[0];
    const resources = performance
      .getEntriesByType("resource")
      .slice(-6)
      .reverse()
      .map((r) => ({
        name: r.name.split("/").pop()?.split("?")[0] || r.name,
        type: r.initiatorType || "fetch",
        ms: Math.max(1, Math.round(r.duration)),
        kb: r.transferSize ? +(r.transferSize / 1024).toFixed(1) : 0,
      }));
    return {
      ttfb: nav ? Math.max(1, Math.round(nav.responseStart - nav.requestStart)) : 0,
      domReady: nav ? Math.max(1, Math.round(nav.domInteractive)) : 0,
      loadMs: nav ? Math.max(1, Math.round(nav.loadEventEnd || nav.domComplete)) : 0,
      resources,
    };
  } catch {
    return { ttfb: 0, domReady: 0, loadMs: 0, resources: [] };
  }
};

const EternityBay = () => {
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(1.05);
  const [waterfall, setWaterfall] = useState(() => readWaterfall());

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const togglePitch = () => {
    playClick();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(PITCH_SCRIPT);
    utter.rate = rate;
    utter.pitch = 1.0;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-teal-500/25 p-5 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-medium mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          APEX V15 ETERNITY • LIVE RESOURCE WATERFALL + EXECUTIVE AUDIO BRIEFING
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Real Page Load Telemetry &amp; 20-Second Spoken Recruiter Pitch
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Executive Spoken Pitch */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <Volume2 className="w-4 h-4 text-teal-300" />
              Zero-Asset SpeechSynthesis Pitch
            </span>
            <button
              onClick={togglePitch}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                speaking
                  ? "bg-red-500/80 text-white animate-pulse"
                  : "bg-gradient-to-r from-[#14b8a6] to-[#6366f1] text-white"
              }`}
            >
              {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {speaking ? "Stop Briefing" : "Play 20s Audio Pitch"}
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span>Speed: <strong className="text-white">{rate}x</strong></span>
            <input
              type="range"
              min={0.85}
              max={1.35}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="flex-1 accent-teal-400"
            />
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-black/35 p-3 rounded-xl border border-white/10">
            &ldquo;{PITCH_SCRIPT}&rdquo;
          </p>
        </div>

        {/* Live NavigationTiming & Resource Waterfall */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <Gauge className="w-4 h-4 text-sky-300" />
              Live PerformanceNavigationTiming
            </span>
            <button
              onClick={() => {
                playClick();
                setWaterfall(readWaterfall());
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-slate-200"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
              <div className="text-[10px] text-slate-400">TTFB</div>
              <div className="text-sm font-bold text-teal-300">{waterfall.ttfb} ms</div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
              <div className="text-[10px] text-slate-400">DOM Ready</div>
              <div className="text-sm font-bold text-sky-300">{waterfall.domReady} ms</div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
              <div className="text-[10px] text-slate-400">Full Load</div>
              <div className="text-sm font-bold text-emerald-300">{waterfall.loadMs} ms</div>
            </div>
          </div>

          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {waterfall.resources.map((r, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-black/35 border border-white/5 text-[11px] font-mono"
              >
                <span className="text-slate-200 truncate">{r.name}</span>
                <span className="text-teal-300 whitespace-nowrap shrink-0 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {r.ms}ms {r.kb > 0 ? `• ${r.kb}KB` : ""}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EternityBay;
