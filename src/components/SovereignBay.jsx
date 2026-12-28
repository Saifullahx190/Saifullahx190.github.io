import React, { useState } from "react";
import { HardDrive, Radar, Play, FileText, Trash2, Sparkles, CheckCircle2 } from "lucide-react";
import { playClick, playPulse, playSyncChime } from "../utils/soundEngine";

const TARGETS = [
  { name: "Portfolio Edge", host: "saifullahx190.github.io", url: "https://saifullahx190.github.io/favicon.svg" },
  { name: "Polytechnic Strangers", host: "polytechnicstrangers.bd", url: "https://polytechnicstrangers.bd" },
  { name: "Lost Modesty Web", host: "lostmodesty.org", url: "https://lostmodesty.org" },
  { name: "GitHub API Edge", host: "api.github.com", url: "https://api.github.com" },
];

const SovereignBay = () => {
  const [opfsStatus, setOpfsStatus] = useState("Ready to mount Origin Private File System (OPFS)");
  const [opfsFiles, setOpfsFiles] = useState([]);
  const [opfsPreview, setOpfsPreview] = useState("");
  const [radarRunning, setRadarRunning] = useState(false);
  const [radarResults, setRadarResults] = useState([]);

  const runOpfsWriteRead = async () => {
    playPulse();
    if (!navigator.storage?.getDirectory) {
      setOpfsStatus("OPFS requires a modern Chromium/Firefox/Safari secure context.");
      return;
    }
    try {
      const t0 = performance.now();
      const dir = await navigator.storage.getDirectory();
      const fname = "saifullah_os_state.json";
      const handle = await dir.getFileHandle(fname, { create: true });
      const writable = await handle.createWritable();
      const payload = JSON.stringify(
        {
          os: "Saifullah Apex V12 Sovereign",
          writtenAt: new Date().toISOString(),
          apps: ["Polytechnic Strangers", "Lost Modesty", "My Teletalk", "Titil Dot Net"],
          engine: "Origin Private File System (OPFS)",
        },
        null,
        2
      );
      await writable.write(payload);
      await writable.close();

      const file = await handle.getFile();
      const readBack = await file.text();
      const elapsed = +(performance.now() - t0).toFixed(2);

      const names = [];
      for await (const [name, entry] of dir.entries()) {
        names.push({ name, kind: entry.kind });
      }
      setOpfsFiles(names);
      setOpfsPreview(readBack);
      setOpfsStatus(`OPFS write + read verified in ${elapsed} ms (${file.size} bytes)`);
      playSyncChime();
    } catch (err) {
      setOpfsStatus(`OPFS unavailable: ${err?.message || "restricted context"}`);
    }
  };

  const clearOpfs = async () => {
    playClick();
    try {
      const dir = await navigator.storage.getDirectory();
      await dir.removeEntry("saifullah_os_state.json").catch(() => {});
      setOpfsFiles([]);
      setOpfsPreview("");
      setOpfsStatus("OPFS sandbox cleaned.");
    } catch {
      setOpfsStatus("OPFS cleanup skipped.");
    }
  };

  const runLatencyRadar = async () => {
    if (radarRunning) return;
    playPulse();
    setRadarRunning(true);
    const out = await Promise.all(
      TARGETS.map(async (t) => {
        const start = performance.now();
        try {
          await fetch(t.url, { mode: "no-cors", cache: "no-store" });
          const ms = Math.max(1, Math.round(performance.now() - start));
          return { ...t, ms, ok: true };
        } catch {
          return { ...t, ms: null, ok: false };
        }
      })
    );
    setRadarResults(out);
    setRadarRunning(false);
    playSyncChime();
  };

  return (
    <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-amber-500/25 p-5 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-medium mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          APEX V12 SOVEREIGN • ORIGIN PRIVATE FILE SYSTEM (OPFS) + LIVE EDGE RADAR
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Browser Sandbox Filesystem &amp; Live Infrastructure Latency Radar
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* OPFS Sandbox */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <HardDrive className="w-4 h-4 text-amber-300" />
              Origin Private File System (OPFS)
            </span>
            <div className="flex gap-2">
              <button
                onClick={runOpfsWriteRead}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#f59e0b] to-[#ec4899] text-slate-950 text-xs font-bold"
              >
                <Play className="w-3.5 h-3.5" />
                Write &amp; Read File
              </button>
              {opfsFiles.length > 0 && (
                <button
                  onClick={clearOpfs}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-red-500/20 text-slate-300 hover:text-red-300"
                  title="Clear OPFS file"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="text-xs font-mono text-emerald-300">{opfsStatus}</div>

          {opfsFiles.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {opfsFiles.map((f) => (
                <span
                  key={f.name}
                  className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200"
                >
                  <FileText className="w-3 h-3" /> {f.name}
                </span>
              ))}
            </div>
          )}

          {opfsPreview && (
            <pre className="p-3 rounded-xl bg-black/45 border border-white/10 font-mono text-[11px] text-slate-200 overflow-x-auto max-h-40">
              {opfsPreview}
            </pre>
          )}
        </div>

        {/* Live Edge Latency Radar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <Radar className="w-4 h-4 text-sky-300" />
              Live Infrastructure Ping Radar
            </span>
            <button
              onClick={runLatencyRadar}
              disabled={radarRunning}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#6366f1] text-white text-xs font-semibold disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" />
              {radarRunning ? "Probing Edges..." : "Ping Live Hosts"}
            </button>
          </div>

          {radarResults.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-300">
              Measures real browser round-trip latency from your device to Saifullah&apos;s live web platforms and GitHub API edge nodes.
            </p>
          ) : (
            <div className="space-y-2">
              {radarResults.map((r) => (
                <div
                  key={r.host}
                  className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-white truncate">{r.name}</div>
                    <div className="text-[11px] font-mono text-slate-400 truncate">{r.host}</div>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono ${
                      r.ok
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                        : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {r.ok ? `${r.ms} ms` : "Blocked/Offline"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SovereignBay;
