import React, { useState, useMemo, useRef, useEffect } from "react";
import { Brain, Search, Sun, Pipette, Sparkles, CheckCircle2 } from "lucide-react";
import { playClick, playSyncChime } from "../utils/soundEngine";

const CORPUS = [
  {
    id: "polytechnic-strangers",
    title: "Polytechnic Strangers",
    tag: "Web • Full-Stack • Live",
    text: "bteb pdf result parser probidhan 2022 2016 gpa cgpa calculator indexeddb 0ms offline cache webrtc datachannel ecdh p256 hkdf sha256 aes256gcm encrypted study rooms nginx cloudflare anti ddos 339 tests vps",
  },
  {
    id: "lost-modesty",
    title: "Lost Modesty Android App",
    tag: "Android • Play Store",
    text: "kotlin jetpack compose room database firebase firestore google play signed aab github actions 365 day haya habit heatmap oled true black circadian theme editorial footnote parser sakinah voice tts reading sanctuary",
  },
  {
    id: "my-teletalk",
    title: "My Teletalk Redesign",
    tag: "Android • Telecom",
    text: "kotlin jetpack compose offline telecom 30 day account digital twin banglish smart search zero signal fallback bridge ussd *111# *152# 16222 sms sha256 deep link 21x21 family recharge qr flag secure exam vault 32 jvm tests",
  },
  {
    id: "titil-dot-net",
    title: "Titil Dot Net — ISP Field & HR",
    tag: "Android • ISP Field Ops",
    text: "kotlin jetpack compose gradle kts firebase ai logic app check firestore rules madhabpur titil net 4 room wifi blueprint mapper brushed titanium netpulse ui sub dealer reseller wallet tj box tracking push to talk ptt",
  },
  {
    id: "portfolio-os",
    title: "Saifullah Apex V11 Portfolio OS",
    tag: "Systems • Browser Native",
    text: "webgl2 glsl shader webassembly wasm binary webrtc loopback broadcastchannel multi tab sync offscreencanvas worker physics web audio fft spectrum ecdsa p256 compressionstream gzip sql engine pwa 120hz",
  },
];

const tokenize = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9*#]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 1);

const vectorize = (tokens) => {
  const map = {};
  for (const t of tokens) map[t] = (map[t] || 0) + 1;
  return map;
};

const cosineSim = (a, b) => {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const k in a) {
    magA += a[k] * a[k];
    if (b[k]) dot += a[k] * b[k];
  }
  for (const k in b) magB += b[k] * b[k];
  if (!magA || !magB) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
};

const PRESET_THEMES = [
  { name: "Quantum Indigo", accent: "#6366f1", glow: "rgba(99,102,241,0.35)" },
  { name: "Cyber Emerald", accent: "#10b981", glow: "rgba(16,185,129,0.35)" },
  { name: "Solar Amber", accent: "#f59e0b", glow: "rgba(245,158,11,0.35)" },
  { name: "Hyper Crimson", accent: "#ec4899", glow: "rgba(236,72,153,0.35)" },
];

const GenesisBay = () => {
  const [query, setQuery] = useState("offline telecom ussd kotlin");
  const [wakeActive, setWakeActive] = useState(false);
  const [wakeMsg, setWakeMsg] = useState("Off");
  const [pickedColor, setPickedColor] = useState("#6366f1");
  const wakeRef = useRef(null);

  useEffect(() => {
    return () => {
      wakeRef.current?.release?.().catch(() => {});
    };
  }, []);

  const searchResult = useMemo(() => {
    const t0 = performance.now();
    const qTokens = tokenize(query);
    const qVec = vectorize(qTokens);
    const ranked = CORPUS.map((doc) => {
      const dTokens = tokenize(`${doc.title} ${doc.text}`);
      const dVec = vectorize(dTokens);
      let score = cosineSim(qVec, dVec);
      // Substring boost for partial technical tokens
      const matched = [];
      for (const qt of qTokens) {
        if (dTokens.some((dt) => dt.includes(qt))) {
          matched.push(qt);
          score += 0.14;
        }
      }
      return { ...doc, score: Math.min(0.99, +score.toFixed(2)), matched: [...new Set(matched)] };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
    const ms = Math.max(0.05, +(performance.now() - t0).toFixed(2));
    return { ranked, ms };
  }, [query]);

  const toggleWakeLock = async () => {
    playClick();
    if (wakeActive && wakeRef.current) {
      await wakeRef.current.release().catch(() => {});
      wakeRef.current = null;
      setWakeActive(false);
      setWakeMsg("Released");
      return;
    }
    if (!navigator.wakeLock?.request) {
      setWakeMsg("Wake Lock API unsupported on this browser");
      return;
    }
    try {
      wakeRef.current = await navigator.wakeLock.request("screen");
      setWakeActive(true);
      setWakeMsg("Screen Locked Awake (Demo Mode)");
      playSyncChime();
    } catch {
      setWakeMsg("Requires active visible tab");
    }
  };

  const pickColor = async () => {
    playClick();
    if (typeof window.EyeDropper === "undefined") {
      setPickedColor("#38bdf8");
      document.documentElement.style.setProperty("--saifullah-accent", "#38bdf8");
      return;
    }
    try {
      const dropper = new window.EyeDropper();
      const res = await dropper.open();
      if (res?.sRGBHex) {
        setPickedColor(res.sRGBHex);
        document.documentElement.style.setProperty("--saifullah-accent", res.sRGBHex);
        playSyncChime();
      }
    } catch {
      // cancelled
    }
  };

  return (
    <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-cyan-500/25 p-5 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-medium mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            APEX V11 GENESIS • CLIENT-SIDE VECTOR SEARCH + WAKE LOCK + EYEDROPPER
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Zero-Server Semantic Vector Search &amp; Interview Demo Controls
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={toggleWakeLock}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
              wakeActive
                ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                : "bg-white/5 border-white/15 text-slate-200 hover:bg-white/10"
            }`}
          >
            <Sun className="w-4 h-4" />
            {wakeActive ? "Wake Lock ON" : "Demo Wake Lock"}
          </button>
          <button
            onClick={pickColor}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-slate-200"
          >
            <Pipette className="w-4 h-4" style={{ color: pickedColor }} />
            EyeDropper ({pickedColor})
          </button>
        </div>
      </div>

      {/* Live Semantic Vector Search */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            "offline telecom ussd kotlin",
            "bteb pdf gpa webrtc encryption",
            "isp wifi 4 room ptt wallet",
            "play store heatmap oled",
          ].map((preset) => (
            <button
              key={preset}
              onClick={() => {
                playClick();
                setQuery(preset);
              }}
              className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-cyan-200"
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by concept, tech, or architecture..."
            className="w-full bg-transparent text-xs sm:text-sm text-white focus:outline-none"
          />
          <span className="text-[11px] font-mono text-emerald-300 whitespace-nowrap">
            {searchResult.ms} ms
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {searchResult.ranked.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-white">{item.title}</div>
                  <div className="text-[11px] text-slate-400">{item.tag}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 shrink-0">
                  cos {item.score.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {item.matched.length > 0 ? (
                  item.matched.map((tok) => (
                    <span
                      key={tok}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200"
                    >
                      #{tok}
                    </span>
                  ))
                ) : (
                  <span className="text-[10px] text-slate-500 font-mono">semantic baseline</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accent Swatches + Wake Lock Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Brain className="w-4 h-4 text-cyan-300" />
          <span className="text-slate-400">Live Accent Swatch:</span>
          {PRESET_THEMES.map((th) => (
            <button
              key={th.name}
              onClick={() => {
                playClick();
                setPickedColor(th.accent);
                document.documentElement.style.setProperty("--saifullah-accent", th.accent);
              }}
              className="w-5 h-5 rounded-full border border-white/30 transition-transform hover:scale-110"
              style={{ backgroundColor: th.accent }}
              title={th.name}
            />
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Wake Lock: {wakeMsg}
        </span>
      </div>
    </div>
  );
};

export default GenesisBay;
