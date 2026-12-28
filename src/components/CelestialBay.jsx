import React, { useState, useEffect } from "react";
import { Lock, Globe2, Play, Sparkles, CheckCircle2, Clock } from "lucide-react";
import { playClick, playPulse, playSyncChime } from "../utils/soundEngine";

const CelestialBay = () => {
  const [lockState, setLockState] = useState({ held: [], pending: [], log: "Ready to acquire cross-tab Web Lock mutex." });
  const [locking, setLocking] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const visitorTz =
    typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone || "Local" : "Local";

  const formatInTz = (date, timeZone) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(date);
    } catch {
      return date.toLocaleTimeString();
    }
  };

  const dhakaTime = formatInTz(now, "Asia/Dhaka");
  const localTime = formatInTz(now, visitorTz);
  const dhakaHour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", hour12: false }).format(now)
  );
  const availability =
    dhakaHour >= 9 && dhakaHour < 17
      ? "Daytime • CST Study & Android/Web Dev"
      : dhakaHour >= 17 && dhakaHour < 22
      ? "Evening • ISP Field/Office Operations & Async"
      : "Night • Async Messages Welcome";

  const runDistributedLock = async () => {
    if (locking) return;
    playPulse();
    if (!navigator.locks?.request) {
      setLockState((s) => ({ ...s, log: "Web Locks API unavailable in this browser." }));
      return;
    }
    setLocking(true);
    const t0 = performance.now();
    try {
      await navigator.locks.request("saifullah_cluster_mutex", { mode: "exclusive" }, async () => {
        const snapshot = await navigator.locks.query();
        setLockState({
          held: snapshot.held || [],
          pending: snapshot.pending || [],
          log: "Exclusive cross-tab mutex HELD on 'saifullah_cluster_mutex' (simulating atomic DB write)...",
        });
        await new Promise((r) => setTimeout(r, 900));
      });
      const elapsed = Math.round(performance.now() - t0);
      const after = await navigator.locks.query();
      setLockState({
        held: after.held || [],
        pending: after.pending || [],
        log: `Mutex committed & released cleanly in ${elapsed} ms (0 deadlocks).`,
      });
      playSyncChime();
    } catch {
      setLockState((s) => ({ ...s, log: "Lock acquisition interrupted." }));
    } finally {
      setLocking(false);
    }
  };

  return (
    <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-violet-500/25 p-5 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-300 text-xs font-medium mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          APEX V13 CELESTIAL • WEB LOCKS DISTRIBUTED MUTEX + GLOBAL TIMEZONE SYNC
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Cross-Tab Concurrency Mutex &amp; Real-Time Bangladesh Availability
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Web Locks API Mutex */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <Lock className="w-4 h-4 text-violet-300" />
              Native Web Locks API (navigator.locks)
            </span>
            <button
              onClick={() => {
                playClick();
                runDistributedLock();
              }}
              disabled={locking}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white text-xs font-semibold disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" />
              {locking ? "Holding Mutex..." : "Acquire Exclusive Lock"}
            </button>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Coordinates exclusive atomic locks across all open tabs of this origin via the browser&apos;s native <code className="text-violet-300">navigator.locks</code> manager.
          </p>
          <div className="p-3 rounded-xl bg-black/45 border border-white/10 font-mono text-xs space-y-1.5">
            <div className="text-emerald-300">{lockState.log}</div>
            <div className="text-slate-400">
              Active Held Locks: <span className="text-white">{lockState.held.length}</span> • Pending Queue:{" "}
              <span className="text-white">{lockState.pending.length}</span>
            </div>
          </div>
        </div>

        {/* Live Bangladesh vs Visitor Timezone Sync */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Globe2 className="w-4 h-4 text-sky-300" />
            Live Global Timezone Sync
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-black/40 border border-white/10">
              <div className="text-[11px] text-slate-400">Saifullah (Asia/Dhaka • UTC+6)</div>
              <div className="text-lg font-bold font-mono text-sky-300 mt-1 flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {dhakaTime}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/10">
              <div className="text-[11px] text-slate-400 truncate">Your Time ({visitorTz})</div>
              <div className="text-lg font-bold font-mono text-indigo-300 mt-1 flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {localTime}
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-emerald-300 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {availability}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CelestialBay;
