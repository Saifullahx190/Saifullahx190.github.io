import React, { useState, useEffect } from "react";
import { Share2, Check, Github, ExternalLink, Sparkles, ShieldCheck, Copy } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { playClick, playSyncChime } from "../utils/soundEngine";

const GH_CACHE_KEY = "saifullah_gh_pulse_v1";

const HolographicGitHubBay = () => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [copied, setCopied] = useState(false);
  const [ghData, setGhData] = useState({
    loading: true,
    user: null,
    repos: [],
    error: false,
  });

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const cached = JSON.parse(localStorage.getItem(GH_CACHE_KEY) || "null");
        if (cached && Date.now() - cached.ts < 10 * 60 * 1000) {
          if (active) setGhData({ loading: false, user: cached.user, repos: cached.repos, error: false });
          return;
        }
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`),
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=4`),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error("GitHub API rate-limited");
        const user = await uRes.json();
        const repos = await rRes.json();
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
        if (active) setGhData({ loading: false, user, repos: Array.isArray(repos) ? repos : [], error: false });
      } catch {
        if (active) setGhData({ loading: false, user: null, repos: [], error: true });
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleShare = async () => {
    playClick();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${PROFILE.name} — Portfolio`,
          text: "Check out Md Abdur Rahman Saifullah's Android & Full-Stack Engineering Portfolio",
          url: PROFILE.siteUrl,
        });
        playSyncChime();
        return;
      } catch {
        // user cancelled
      }
    }
    try {
      await navigator.clipboard.writeText(PROFILE.siteUrl);
      setCopied(true);
      playSyncChime();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: 3D Holographic Foil Engineer ID Card */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div
          onPointerMove={handleMove}
          onPointerLeave={resetTilt}
          className="relative w-full max-w-[340px] rounded-3xl p-5 border border-white/20 bg-gradient-to-br from-[#0e0a29] via-[#130d38] to-[#08051a] shadow-[0_20px_50px_rgba(99,102,241,0.3)] overflow-hidden select-none transition-transform duration-150 ease-out"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Dynamic holographic sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen transition-opacity"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(56,189,248,0.45), rgba(168,85,247,0.22) 35%, transparent 70%)`,
            }}
          />

          <div className="relative z-10 flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[10px] font-mono text-indigo-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              VERIFIED ENGINEER ID
            </span>
            <span className="text-[10px] font-mono text-slate-400">BD • CST-6</span>
          </div>

          <div className="relative z-10 flex items-center gap-3.5 mb-4">
            <img
              src="/profile.webp"
              alt={PROFILE.name}
              className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-indigo-400/60 shadow-lg shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-white leading-snug break-words">
                {PROFILE.name}
              </div>
              <div className="text-xs text-indigo-300 font-medium mt-0.5">
                Android &amp; Full-Stack Engineer
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                @{PROFILE.handle}
              </div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-2 text-center mb-4">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs font-bold text-white">4</div>
              <div className="text-[10px] text-slate-400">Systems</div>
            </div>
            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs font-bold text-emerald-300">339+</div>
              <div className="text-[10px] text-slate-400">Tests</div>
            </div>
            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs font-bold text-sky-300">120Hz</div>
              <div className="text-[10px] text-slate-400">Runtime</div>
            </div>
          </div>

          <div className="relative z-10 flex gap-2">
            <button
              onClick={handleShare}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-white text-xs font-semibold hover:opacity-95"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? "Link Copied!" : "Share Card"}
            </button>
            <button
              onClick={() => {
                playClick();
                navigator.clipboard?.writeText(PROFILE.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs text-slate-200 inline-flex items-center gap-1"
              title="Copy email"
            >
              <Copy className="w-3.5 h-3.5" />
              Email
            </button>
          </div>
        </div>
      </div>

      {/* Right: Live GitHub REST API Sync */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-white">
            <Github className="w-5 h-5 text-indigo-300" />
            Live GitHub Telemetry (@{PROFILE.handle})
          </div>
          {ghData.user && (
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-sky-300">
                Public Repos: {ghData.user.public_repos}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-300">
                Followers: {ghData.user.followers}
              </span>
            </div>
          )}
        </div>

        {ghData.loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-24 rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
            ))}
          </div>
        ) : ghData.error || ghData.repos.length === 0 ? (
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-300">
            Live GitHub API temporarily cached/offline. View all public builds directly at{" "}
            <a
              href={`https://github.com/${PROFILE.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-300 underline"
            >
              github.com/{PROFILE.handle}
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ghData.repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/40 transition-all flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-white group-hover:text-indigo-300 break-words">
                    {repo.name}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                </div>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {repo.description || "Production repository by Md Abdur Rahman Saifullah."}
                </p>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 pt-1">
                  <span className="text-indigo-300">{repo.language || "Multi-Stack"}</span>
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Sparkles className="w-3 h-3" /> {repo.stargazers_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HolographicGitHubBay;
