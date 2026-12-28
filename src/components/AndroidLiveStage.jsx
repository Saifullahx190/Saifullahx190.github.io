import React, { useState } from "react";
import { Smartphone, Moon, Sun, WifiOff, Signal, Shield, Flame } from "lucide-react";
import { playClick } from "../utils/soundEngine";

const AndroidLiveStage = () => {
  const [appTab, setAppTab] = useState("lost-modesty");
  const [oledMode, setOledMode] = useState(true);
  const [streakDays, setStreakDays] = useState([1, 2, 1, 3, 2, 3, 3, 2, 1, 3, 3, 2, 3, 3, 1, 2, 3, 3, 2, 3, 3]);
  const [twinDay, setTwinDay] = useState(12);
  const [zeroSignal, setZeroSignal] = useState(false);

  const toggleHeatCell = (idx) => {
    playClick();
    setStreakDays((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 4 : v)));
  };

  const predictedGb = Math.max(0.4, (25 - twinDay * 0.78).toFixed(1));
  const predictedTk = Math.max(12, Math.round(180 - twinDay * 4.5));

  return (
    <section className="no-print relative z-10 px-[5%] lg:px-[10%] pb-14 text-white">
      <div className="max-w-7xl mx-auto rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Explanation + Switcher */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
              <Smartphone className="w-3.5 h-3.5" />
              INTERACTIVE ANDROID LIVE STAGE
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              Test My Native Android Apps{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#a855f7] bg-clip-text text-transparent">
                Right in Your Browser
              </span>
            </h3>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Instead of static screenshots, interact directly with live UI simulations of my Kotlin &amp; Jetpack Compose builds — tap the Haya Habit Heatmap, toggle OLED True-Black, or scrub the 30-day Teletalk Digital Twin.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  playClick();
                  setAppTab("lost-modesty");
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  appTab === "lost-modesty"
                    ? "bg-gradient-to-r from-amber-400 to-purple-500 text-slate-950 border-transparent shadow-lg"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                Lost Modesty (Play Store)
              </button>
              <button
                onClick={() => {
                  playClick();
                  setAppTab("my-teletalk");
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  appTab === "my-teletalk"
                    ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 border-transparent shadow-lg"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                My Teletalk Redesign
              </button>
            </div>
          </div>

          {/* Right Frameless Android Device Mockup */}
          <div className="flex justify-center">
            <div className="w-full max-w-[330px] rounded-[34px] p-3 bg-gradient-to-b from-slate-700/60 to-slate-900/90 border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
              <div
                className={`rounded-[26px] p-4 min-h-[410px] flex flex-col justify-between transition-colors duration-300 ${
                  appTab === "lost-modesty"
                    ? oledMode
                      ? "bg-[#000000] text-amber-50 border border-amber-500/20"
                      : "bg-[#1a1429] text-purple-50 border border-purple-400/25"
                    : "bg-[#07160f] text-emerald-50 border border-emerald-400/25"
                }`}
              >
                {/* Status Bar */}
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

                {appTab === "lost-modesty" ? (
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-amber-400 uppercase">Sanctuary v4.0</div>
                        <div className="text-base font-bold">Lost Modesty</div>
                      </div>
                      <button
                        onClick={() => {
                          playClick();
                          setOledMode((o) => !o);
                        }}
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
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
                              lvl === 0
                                ? "bg-white/10"
                                : lvl === 1
                                ? "bg-amber-500/30"
                                : lvl === 2
                                ? "bg-amber-500/65"
                                : "bg-amber-400"
                            }`}
                            aria-label={`Day ${idx + 1}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/15 to-purple-500/15 border border-amber-400/20 text-xs">
                      <div className="font-semibold text-amber-200 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" /> Encrypted Recovery Vault
                      </div>
                      <p className="text-[11px] opacity-80 mt-1">
                        Mode: <strong>{oledMode ? "OLED True-Black (0% pixel draw)" : "Adaptive Circadian"}</strong> • Room Encrypted DB Active
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-emerald-400 uppercase">Gold Master v1.0</div>
                        <div className="text-base font-bold">My Teletalk</div>
                      </div>
                      <button
                        onClick={() => {
                          playClick();
                          setZeroSignal((z) => !z);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono border ${
                          zeroSignal
                            ? "bg-amber-500/20 border-amber-400 text-amber-200"
                            : "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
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
                      {zeroSignal ? (
                        <span className="text-amber-200 font-mono">
                          Zero-Signal Fallback Engaged: Dialing *111# / *152# &amp; 16222 SMS Bridge
                        </span>
                      ) : (
                        <span className="text-emerald-200">
                          SHA-256 signed teletalk:// deep links &amp; 21×21 Offline QR Pass ready.
                        </span>
                      )}
                    </div>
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
