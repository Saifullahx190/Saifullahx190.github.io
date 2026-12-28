import React, { useState, useEffect } from "react";
import { Cpu, FileArchive, ShieldAlert, Zap, CheckCircle2, Sparkles, Activity } from "lucide-react";
import { playClick, playPulse, playSyncChime, playFailover } from "../utils/soundEngine";

const SAMPLE_PAYLOAD = JSON.stringify(
  {
    platform: "Polytechnic Strangers + Titil Dot Net",
    engineer: "Md Abdur Rahman Saifullah",
    bteb_engine: { probidhan: [2022, 2016], tests_passing: 339, indexeddb_cache_ms: 0 },
    isp_field: { brand: "TITIL.NET Madhabpur", wifi_rooms: 4, ptt_enabled: true, reseller_wallet: true },
    android_apps: ["Lost Modesty", "My Teletalk Redesign", "Titil Dot Net"],
    security: ["ECDH-P256", "HKDF-SHA-256", "AES-256-GCM", "Firebase App Check"],
  },
  null,
  2
);

const SCENARIOS = [
  {
    id: "normal",
    label: "Normal Traffic",
    rps: "1,240 req/s",
    latency: "14 ms",
    sla: "99.99%",
    route: "Cloudflare Edge -> Anti-DDoS Nginx -> Node API -> 0ms IndexedDB",
    status: "OPTIMAL",
    color: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  },
  {
    id: "bteb-spike",
    label: "10k BTEB Result Spike",
    rps: "11,850 req/s",
    latency: "28 ms",
    sla: "99.98%",
    route: "Cloudflare Cache + Disk-Backed Index + IndexedDB Zero-Network Replay",
    status: "AUTO-SCALED",
    color: "text-sky-300 border-sky-500/30 bg-sky-500/10",
  },
  {
    id: "ddos",
    label: "L7 DDoS Burst",
    rps: "48,000 req/s",
    latency: "19 ms",
    sla: "99.99%",
    route: "Anti-DDoS Auto-Shield Rate Limiter -> Challenge Edge -> Clean Origin",
    status: "MITIGATED",
    color: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  },
  {
    id: "zero-signal",
    label: "Zero-Signal Mobile",
    rps: "0 KB/s Data",
    latency: "0 ms Local",
    sla: "100% Offline",
    route: "Room Local Vault -> USSD (*111# / *152#) + 16222 SMS + 21x21 Offline QR",
    status: "FALLBACK ACTIVE",
    color: "text-purple-300 border-purple-500/30 bg-purple-500/10",
  },
];

const SingularityLab = () => {
  const [tab, setTab] = useState("silicon");
  const [silicon, setSilicon] = useState({
    webgpu: "Probing...",
    gpuRenderer: "Detecting GPU...",
    colorGamut: "sRGB",
    dpr: "1x",
    battery: "N/A",
  });

  const [gzipInput, setGzipInput] = useState(SAMPLE_PAYLOAD);
  const [gzipResult, setGzipResult] = useState(null);
  const [scenario, setScenario] = useState(SCENARIOS[0]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      let webgpuStatus = "Fallback (WebGL2)";
      try {
        if (navigator.gpu) {
          const adapter = await navigator.gpu.requestAdapter();
          if (adapter) {
            const info = adapter.info || (await adapter.requestAdapterInfo?.());
            webgpuStatus = info?.architecture || info?.vendor || "WebGPU Ready";
          }
        }
      } catch {
        // ignore
      }

      let gpuRenderer = "Hardware Accelerated";
      try {
        const c = document.createElement("canvas");
        const gl = c.getContext("webgl2") || c.getContext("webgl");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        if (ext) {
          gpuRenderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || gpuRenderer;
        }
      } catch {
        // ignore
      }

      let batteryText = "Desktop / Restricted";
      try {
        if (navigator.getBattery) {
          const b = await navigator.getBattery();
          batteryText = `${Math.round(b.level * 100)}% ${b.charging ? "(Charging)" : "(Battery)"}`;
        }
      } catch {
        // ignore
      }

      const gamut = window.matchMedia?.("(color-gamut: p3)").matches ? "Display-P3 Wide" : "sRGB";
      const dpr = `${(window.devicePixelRatio || 1).toFixed(2).replace(/\.00$/, "")}x`;

      if (mounted) {
        setSilicon({ webgpu: webgpuStatus, gpuRenderer, colorGamut: gamut, dpr, battery: batteryText });
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const runCompression = async () => {
    playPulse();
    if (typeof CompressionStream === "undefined" || typeof DecompressionStream === "undefined") {
      setGzipResult({ error: "Native CompressionStream API requires a modern Chromium/Firefox/Safari browser." });
      return;
    }
    try {
      const t0 = performance.now();
      const rawBytes = new TextEncoder().encode(gzipInput);
      const cs = new CompressionStream("gzip");
      const writer = cs.writable.getWriter();
      writer.write(rawBytes);
      writer.close();
      const compressedBuf = await new Response(cs.readable).arrayBuffer();

      const ds = new DecompressionStream("gzip");
      const dWriter = ds.writable.getWriter();
      dWriter.write(new Uint8Array(compressedBuf));
      dWriter.close();
      const decompressedText = await new Response(ds.readable).text();

      const elapsedMs = +(performance.now() - t0).toFixed(2);
      const ratio = Math.max(0, +(100 - (compressedBuf.byteLength / Math.max(1, rawBytes.byteLength)) * 100)).toFixed(1);
      setGzipResult({
        rawBytes: rawBytes.byteLength,
        gzipBytes: compressedBuf.byteLength,
        ratio,
        elapsedMs,
        verified: decompressedText === gzipInput,
      });
      playSyncChime();
    } catch {
      setGzipResult({ error: "Compression failed in this browser context." });
    }
  };

  return (
    <section id="Singularity" className="px-[5%] lg:px-[10%] py-8 relative z-10">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-sky-500/25 p-5 sm:p-8 shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              APEX V7 SINGULARITY • WEBGPU SILICON + NATIVE GZIP + CHAOS ROUTER
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Live Hardware Silicon Probe &amp; Resilience Simulator
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "silicon", label: "WebGPU Silicon", icon: Cpu },
              { id: "gzip", label: "Native GZIP", icon: FileArchive },
              { id: "router", label: "Chaos Router", icon: ShieldAlert },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    playClick();
                    setTab(item.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    tab === item.id
                      ? "bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-white shadow-lg"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {tab === "silicon" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { label: "WebGPU Adapter", value: silicon.webgpu, accent: "text-sky-300" },
              { label: "Detected GPU", value: silicon.gpuRenderer, accent: "text-indigo-300" },
              { label: "Display Gamut", value: silicon.colorGamut, accent: "text-emerald-300" },
              { label: "Pixel Ratio", value: silicon.dpr, accent: "text-purple-300" },
              { label: "Power Telemetry", value: silicon.battery, accent: "text-amber-300" },
            ].map((card) => (
              <div key={card.label} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">{card.label}</div>
                <div className={`text-sm font-bold mt-1.5 break-words ${card.accent}`}>{card.value}</div>
              </div>
            ))}
          </div>
        )}

        {tab === "gzip" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-3">
              <textarea
                value={gzipInput}
                onChange={(e) => setGzipInput(e.target.value)}
                rows={6}
                className="w-full p-3.5 rounded-2xl bg-black/40 border border-white/10 font-mono text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
              <button
                onClick={runCompression}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold"
              >
                <Zap className="w-4 h-4" />
                Compress &amp; Verify via Native CompressionStream
              </button>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center space-y-3">
              {!gzipResult ? (
                <p className="text-xs sm:text-sm text-slate-300">
                  Runs the browser&apos;s native C++ <code className="text-sky-300">CompressionStream(&quot;gzip&quot;)</code> and <code className="text-sky-300">DecompressionStream(&quot;gzip&quot;)</code> pipelines with zero external JS libraries.
                </p>
              ) : gzipResult.error ? (
                <p className="text-xs text-amber-300">{gzipResult.error}</p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-black/30 border border-white/10">
                    <div className="text-[11px] text-slate-400">Raw -> GZIP</div>
                    <div className="text-lg font-bold text-white mt-0.5">
                      {gzipResult.rawBytes}B -&gt; {gzipResult.gzipBytes}B
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <div className="text-[11px] text-emerald-300">Space Saved</div>
                    <div className="text-lg font-bold text-emerald-300 mt-0.5">{gzipResult.ratio}%</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30 border border-white/10">
                    <div className="text-[11px] text-slate-400">Round-Trip Time</div>
                    <div className="text-base font-bold text-sky-300 mt-0.5">{gzipResult.elapsedMs} ms</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30 border border-white/10">
                    <div className="text-[11px] text-slate-400">Integrity</div>
                    <div className="text-sm font-bold text-emerald-300 mt-0.5 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      {gzipResult.verified ? "Bit-Exact" : "Error"}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "router" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => {
                    if (sc.id === "ddos" || sc.id === "zero-signal") playFailover();
                    else playClick();
                    setScenario(sc);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                    scenario.id === sc.id
                      ? "bg-indigo-500/25 border-indigo-400 text-white"
                      : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${scenario.color} space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-bold">
                  <Activity className="w-4 h-4 animate-pulse" />
                  STATUS: {scenario.status}
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-mono">
                  <span>Throughput: {scenario.rps}</span>
                  <span>Latency: {scenario.latency}</span>
                  <span>SLA: {scenario.sla}</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-black/40 font-mono text-xs sm:text-sm text-white break-words">
                ACTIVE ROUTE: {scenario.route}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SingularityLab;
