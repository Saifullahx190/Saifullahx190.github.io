import React, { useState } from "react";
import { Smartphone, Moon, Sun, WifiOff, Signal, Shield, Flame, Wifi, Radio } from "lucide-react";
import { playClick, playPulse } from "../utils/soundEngine";

const ROOMS = [
  { id: 0, name: "Living Room", x: 0, y: 0 },
  { id: 1, name: "Office", x: 1, y: 0 },
  { id: 2, name: "Bedroom", x: 0, y: 1 },
  { id: 3, name: "Hallway", x: 1, y: 1 },
];

const AndroidLiveStage = () => {
  const [appTab, setAppTab] = useState("lost-modesty");
  const [oledMode, setOledMode] = useState(true);
  const [streakDays, setStreakDays] = useState([1, 2, 1, 3, 2, 3, 3, 2, 1, 3, 3, 2, 3, 3, 1, 2, 3, 3, 2, 3, 3]);
  const [twinDay, setTwinDay] = useState(12);
  const [zeroSignal, setZeroSignal] = useState(false);
  const [routerRoom, setRouterRoom] = useState(0);
  const [pttActive, setPttActive] = useState(false);

  const toggleHeatCell = (idx) => {
    playClick();
    setStreakDays((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 4 : v)));
  };

  const getRoomDbm = (room) => {
    const r = ROOMS[routerRoom];
    const dist = Math.abs(room.x - r.x) + Math.abs(room.y - r.y);
    if (dist === 0) return -38;
    if (dist === 1) return -56;
    return -71;
  };

  const predictedGb = Math.max(0.4, (25 - twinDay * 0.78).toFixed(1));
  const predictedTk = Math.max(12, Math.round(180 - twinDay * 4.5));

  return (
    <section className="no-print relative z-10 px-[5%] lg:px-[10%] pb-14 text-white">
      <div className="max-w-7xl mx-auto rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
              <Smartphone className="w-3.5 h-3.5" />
              INTERACTIVE ANDROID LIVE DEVICE STAGE
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              Test All 3 Native Android Apps{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#a855f7] bg-clip-text text-transparent">
                Right in Your Browser
              </span>
            </h3>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Interact directly with live UI simulations of my Kotlin &amp; Jetpack Compose builds — tap the Haya Habit Heatmap, scrub the Teletalk Digital Twin, or move the Wi-Fi Router across the 4-room TITIL.NET blueprint!
            </p>

            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => { playClick(); setAppTab("lost-modesty"); }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  appTab === "lost-modesty"
                    ? "bg-gradient-to-r from-amber-400 to-purple-500 text-slate-950 border-transparent shadow-lg"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                Lost Modesty
              </button>
              <button
                onClick={() => { playClick(); setAppTab("my-teletalk"); }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  appTab === "my-teletalk"
                    ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 border-transparent shadow-lg"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                My Teletalk
              </button>
              <button
                onClick={() => { playClick(); setAppTab("titil-dot-net"); }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  appTab === "titil-dot-net"
                    ? "bg-gradient-to-r from-cyan-400 to-slate-300 text-slate-950 border-transparent shadow-lg"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                Titil Dot Net ISP
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-[335px] rounded-[34px] p-3 bg-gradient-to-b from-slate-700/60 to-slate-900/90 border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
              <div
                className={`rounded-[26px] p-4 min-h-[420px] flex flex-col justify-between transition-colors duration-300 ${
                  appTab === "lost-modesty"
                    ? oledMode
                      ? "bg-[#000000] text-amber-50 border border-amber-500/20"
                      : "bg-[#1a1429] text-purple-50 border border-purple-400/25"
                    : appTab === "my-teletalk"
                    ? "bg-[#07160f] text-emerald-50 border border-emerald-400/25"
                    : "bg-[#0b1220] text-cyan-50 border border-cyan-400/25"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono opacity-75 mb-3">
                  <span>9:41</span>
                  <div className="w-16 h-4 rounded-full bg-black/70 border border-white/10" />
                  <span className="inline-flex items-center gap-1">
                    {zeroSignal && appTab === "my-teletalk" ? (
                      <WifiOff className="w-3 h-3 text-amber-400" />
                    ) : (
                      <Signal className="w-3 h-3 text-emerald-400" />
                    )}
                    5G
                  </span>
                </div>

                {appTab === "lost-modesty" && (
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-amber-400 uppercase">Sanctuary v4.0</div>
                        <div className="text-base font-bold">Lost Modesty</div>
                      </div>
                      <button
                        onClick={() => { playClick(); setOledMode((o) => !o); }}
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20"
                        title="Toggle OLED True-Black"
                      >
                        {oledMode ? <Moon className="w-4 h-4 text-amber-300" /> : <Sun className="w-4 h-4 text-purple-300" />}
                      </button>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold flex items-center gap-1 text-amber-300">
                          <Flame className="w-3.5 h-3.5" /> Haya Habit Heatmap
                        </span>
                        <span className="text-[10px] opacity-70">Tap cells</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5">
                        {streakDays.map((lvl, idx) => (
                          <button
                            key={idx}
                            onClick={() => toggleHeatCell(idx)}
                            className={`h-6 rounded-md transition-transform active:scale-90 ${
                              lvl === 0 ? "bg-white/10" : lvl === 1 ? "bg-amber-500/30" : lvl === 2 ? "bg-amber-500/65" : "bg-amber-400"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/15 to-purple-500/15 border border-amber-400/20 text-xs">
                      <div className="font-semibold text-amber-200 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" /> Encrypted Recovery Vault
                      </div>
                      <p className="text-[11px] opacity-80 mt-1">
                        Mode: <strong>{oledMode ? "OLED True-Black" : "Adaptive Circadian"}</strong> • Room DB Active
                      </p>
                    </div>
                  </div>
                )}

                {appTab === "my-teletalk" && (
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-emerald-400 uppercase">Gold Master v1.0</div>
                        <div className="text-base font-bold">My Teletalk</div>
                      </div>
                      <button
                        onClick={() => { playClick(); setZeroSignal((z) => !z); }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono border ${
                          zeroSignal ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                        }`}
                      >
                        {zeroSignal ? "OFFLINE USSD" : "ONLINE"}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-2xl bg-white/5 border border-emerald-400/20">
                        <div className="text-[10px] text-emerald-300">Predicted Data</div>
                        <div className="text-xl font-bold mt-0.5">{predictedGb} GB</div>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/5 border border-emerald-400/20">
                        <div className="text-[10px] text-emerald-300">Balance Forecast</div>
                        <div className="text-xl font-bold mt-0.5">৳ {predictedTk}</div>
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-semibold text-emerald-300">30-Day Digital Twin</span>
                        <span className="font-mono text-[11px]">Day +{twinDay}</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={30}
                        value={twinDay}
                        onChange={(e) => setTwinDay(Number(e.target.value))}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                    </div>
                    <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 text-[11px]">
                      {zeroSignal
                        ? "Zero-Signal Fallback: Dialing *111# / *152# & 16222 SMS Bridge"
                        : "SHA-256 signed teletalk:// deep links & 21×21 Offline QR Pass ready."}
                    </div>
                  </div>
                )}

                {appTab === "titil-dot-net" && (
                  <div className="space-y-3.5 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-cyan-400 uppercase">NetPulse Titanium</div>
                        <div className="text-base font-bold">TITIL.NET Field</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400/40 text-[10px] font-mono text-cyan-200">
                        Madhabpur
                      </span>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex justify-between items-center text-[11px] mb-2">
                        <span className="font-semibold text-cyan-300 flex items-center gap-1">
                          <Wifi className="w-3.5 h-3.5" /> 4-Room Wi-Fi Blueprint
                        </span>
                        <span className="text-[10px] opacity-70">Tap room to place router</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {ROOMS.map((room) => {
                          const dbm = getRoomDbm(room);
                          const isRouter = routerRoom === room.id;
                          return (
                            <button
                              key={room.id}
                              onClick={() => { playClick(); setRouterRoom(room.id); }}
                              className={`p-2.5 rounded-xl border text-left transition-all ${
                                isRouter
                                  ? "bg-cyan-500/25 border-cyan-400 text-white"
                                  : dbm > -60
                                  ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-100"
                                  : "bg-amber-500/15 border-amber-400/30 text-amber-100"
                              }`}
                            >
                              <div className="text-[11px] font-semibold">{room.name}</div>
                              <div className="text-[10px] font-mono opacity-85 mt-0.5">
                                {isRouter ? "ROUTER • " : ""}{dbm} dBm
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      onMouseDown={() => { playPulse(); setPttActive(true); }}
                      onMouseUp={() => setPttActive(false)}
                      onMouseLeave={() => setPttActive(false)}
                      onClick={() => { playPulse(); setPttActive((p) => !p); }}
                      className={`w-full py-2.5 rounded-xl font-mono text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                        pttActive
                          ? "bg-rose-500/30 border-rose-400 text-rose-200 animate-pulse"
                          : "bg-cyan-500/15 border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/25"
                      }`}
                    >
                      <Radio className="w-4 h-4" />
                      {pttActive ? "PTT TRANSMITTING TO FIELD TEAM..." : "HOLD / TAP PTT DISPATCH"}
                    </button>
                  </div>
                )}

                <div className="mt-4 pt-2 flex justify-center">
                  <div className="w-24 h-1 rounded-full bg-white/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AndroidLiveStage;
