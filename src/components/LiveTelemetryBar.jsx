import React, { useEffect, useState } from "react";
import { Activity, Clock, GitBranch, Star, Terminal, Volume2, VolumeX, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { isSoundEnabled, toggleSound, playClick } from "../utils/soundEngine";

const LiveTelemetryBar = ({ onOpenTerminal, matrixMode, onToggleMatrix }) => {
  const [fps, setFps] = useState(60);
  const [dhakaTime, setDhakaTime] = useState("");
  const [ghStats, setGhStats] = useState({ repos: null, followers: null, stars: null });
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  // Live Dhaka Time (UTC+6)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setDhakaTime(formatted);
      } catch {
        setDhakaTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const t = setInterval(updateClock, 1000);
    return () => clearInterval(t);
  }, []);

  // Live FPS Counter
  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let rafId;
    const loop = (now) => {
      frames++;
      if (now - last >= 1000) {
        setFps(frames);
        frames = 0;
        last = now;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Live GitHub Telemetry (cached 15 min in sessionStorage)
  useEffect(() => {
    const CACHE_KEY = "gh_telemetry_saifullah_v1";
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        setGhStats(JSON.parse(cached));
        return;
      } catch {
        // continue
      }
    }

    const fetchGitHub = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`),
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100`),
        ]);
        if (!userRes.ok) return;
        const user = await userRes.json();
        const repos = reposRes.ok ? await reposRes.json() : [];
        const stars = Array.isArray(repos)
          ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
          : 0;
        const payload = {
          repos: user.public_repos ?? 0,
          followers: user.followers ?? 0,
          stars,
        };
        setGhStats(payload);
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Silent fallback if offline or rate-limited
      }
    };
    fetchGitHub();
  }, []);

  const handleSound = () => {
    setSoundOn(toggleSound());
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-4 mb-2 px-4">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl text-xs text-slate-300 shadow-lg">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            SYSTEM ONLINE
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            Dhaka {dhakaTime || "BD"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <Activity className="w-3.5 h-3.5 text-purple-400" />
            {fps} FPS
          </span>
          {ghStats.repos !== null && (
            <span className="hidden md:inline-flex items-center gap-3 text-slate-300 border-l border-white/10 pl-4">
              <span className="inline-flex items-center gap-1">
                <GitBranch className="w-3.5 h-3.5 text-sky-400" />
                {ghStats.repos} Repos
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                {ghStats.stars} Stars
              </span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClick();
              onToggleMatrix();
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              matrixMode
                ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
            }`}
            title="Toggle Matrix Neural Rain"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{matrixMode ? "Matrix ON" : "Matrix"}</span>
          </button>

          <button
            onClick={handleSound}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              soundOn
                ? "bg-indigo-500/20 border-indigo-400/50 text-indigo-300"
                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
            }`}
            title="Toggle Synthesized UI Audio"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{soundOn ? "SFX ON" : "SFX"}</span>
          </button>

          <button
            onClick={() => {
              playClick();
              onOpenTerminal();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-[#6366f1]/30 to-[#a855f7]/30 border border-indigo-400/40 text-white hover:from-[#6366f1]/50 hover:to-[#a855f7]/50 transition-all font-mono"
            title="Open SaifullahOS Terminal (Ctrl+K)"
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-300" />
            <span>SaifullahOS</span>
            <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-indigo-200">
              Ctrl+K
            </kbd>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveTelemetryBar;
