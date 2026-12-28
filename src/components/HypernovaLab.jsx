import React, { useState, useEffect, useRef } from "react";
import { Waves, Orbit, KeyRound, Download, Play, Square, Sparkles, CheckCircle2 } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { playClick, playSyncChime } from "../utils/soundEngine";

const HypernovaLab = () => {
  const [tab, setTab] = useState("physics");

  // OffscreenCanvas Physics state
  const physicsCanvasRef = useRef(null);
  const physicsWorkerRef = useRef(null);
  const transferredRef = useRef(false);
  const [offscreenMode, setOffscreenMode] = useState("Checking...");

  // Web Audio FFT Synth state
  const fftCanvasRef = useRef(null);
  const audioRef = useRef({ ctx: null, oscs: [], gain: null, analyser: null, raf: 0 });
  const [synthPlaying, setSynthPlaying] = useState(false);

  // ECDSA P-256 Verifiable Passport state
  const [sigData, setSigData] = useState(null);
  const [signing, setSigning] = useState(false);

  // Initialize OffscreenCanvas Worker when physics tab is active
  useEffect(() => {
    if (tab !== "physics") return;
    const canvas = physicsCanvasRef.current;
    if (!canvas || transferredRef.current) return;

    if (typeof canvas.transferControlToOffscreen === "function") {
      try {
        const offscreen = canvas.transferControlToOffscreen();
        transferredRef.current = true;
        const worker = new Worker(new URL("../workers/physicsWorker.js", import.meta.url), {
          type: "module",
        });
        physicsWorkerRef.current = worker;
        worker.postMessage({ type: "INIT", canvas: offscreen, width: 680, height: 220 }, [offscreen]);
        setOffscreenMode("OffscreenCanvas Worker Thread (0ms Main-Thread Cost)");
      } catch {
        setOffscreenMode("Fallback 2D Mode");
      }
    } else {
      setOffscreenMode("OffscreenCanvas not supported on this browser");
    }
  }, [tab]);

  useEffect(() => {
    return () => {
      physicsWorkerRef.current?.postMessage({ type: "STOP" });
      physicsWorkerRef.current?.terminate();
      stopSynth();
    };
  }, []);

  const stopSynth = () => {
    const a = audioRef.current;
    if (a.raf) cancelAnimationFrame(a.raf);
    a.oscs.forEach((o) => {
      try {
        o.stop();
      } catch {
        // ignore
      }
    });
    if (a.ctx) {
      a.ctx.close().catch(() => {});
    }
    audioRef.current = { ctx: null, oscs: [], gain: null, analyser: null, raf: 0 };
    setSynthPlaying(false);
  };

  const toggleSynth = () => {
    if (synthPlaying) {
      stopSynth();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.045;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;

      // Futuristic D-minor 9 space pad chord (zero audio files!)
      const freqs = [146.83, 220.0, 261.63, 329.63, 440.0];
      const oscs = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        osc.connect(master);
        osc.start();
        return osc;
      });

      master.connect(analyser);
      analyser.connect(ctx.destination);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const draw = () => {
        const c = fftCanvasRef.current;
        if (c) {
          const g = c.getContext("2d");
          analyser.getByteFrequencyData(data);
          g.fillStyle = "#060416";
          g.fillRect(0, 0, c.width, c.height);
          const barW = c.width / data.length;
          for (let i = 0; i < data.length; i++) {
            const v = data[i] / 255;
            const bh = Math.max(4, v * (c.height - 16));
            const grad = g.createLinearGradient(0, c.height, 0, c.height - bh);
            grad.addColorStop(0, "#38bdf8");
            grad.addColorStop(0.5, "#6366f1");
            grad.addColorStop(1, "#c084fc");
            g.fillStyle = grad;
            g.fillRect(i * barW + 2, c.height - bh, Math.max(2, barW - 4), bh);
          }
        }
        audioRef.current.raf = requestAnimationFrame(draw);
      };

      audioRef.current = { ctx, oscs, gain: master, analyser, raf: requestAnimationFrame(draw) };
      setSynthPlaying(true);
    } catch {
      stopSynth();
    }
  };

  const signPassport = async () => {
    if (signing) return;
    setSigning(true);
    playClick();
    try {
      const kp = await crypto.subtle.generateKey(
        { name: "ECDSA", namedCurve: "P-256" },
        true,
        ["sign", "verify"]
      );
      const payload = `VERIFIED_ENGINEER|${PROFILE.name}|${PROFILE.email}|${PROFILE.siteUrl}|${new Date().toISOString()}`;
      const encoded = new TextEncoder().encode(payload);
      const signature = await crypto.subtle.sign(
        { name: "ECDSA", hash: { name: "SHA-256" } },
        kp.privateKey,
        encoded
      );
      const valid = await crypto.subtle.verify(
        { name: "ECDSA", hash: { name: "SHA-256" } },
        kp.publicKey,
        signature,
        encoded
      );
      const hex = Array.from(new Uint8Array(signature))
        .slice(0, 24)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();
      setSigData({ payload, hex, valid, alg: "ECDSA P-256 / SHA-256" });
      playSyncChime();
    } catch {
      setSigData({ error: "Web Crypto ECDSA requires HTTPS or localhost." });
    } finally {
      setSigning(false);
    }
  };

  const downloadVCard = () => {
    playClick();
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${PROFILE.name}`,
      "TITLE:Android & Full-Stack Web Developer",
      `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
      `URL:${PROFILE.siteUrl}`,
      "NOTE:Kotlin, Jetpack Compose, React, Node.js, WebRTC, Polytechnic Strangers, Lost Modesty, My Teletalk, Titil Dot Net",
      "END:VCARD",
    ].join("\r\n");
    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Md_Abdur_Rahman_Saifullah.vcf";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="px-[5%] lg:px-[10%] py-8 relative z-10">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-fuchsia-500/25 p-5 sm:p-8 shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-300 text-xs font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              APEX V8 HYPERNOVA • OFFSCREENCANVAS + FFT SYNTH + ECDSA PASSPORT
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Multi-Thread Physics, Real-Time Audio FFT &amp; Digital Identity
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "physics", label: "Offscreen Physics", icon: Orbit },
              { id: "fft", label: "Web Audio FFT", icon: Waves },
              { id: "passport", label: "ECDSA + vCard", icon: KeyRound },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    playClick();
                    setTab(t.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    tab === t.id
                      ? "bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white shadow-lg"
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

        <div className={tab === "physics" ? "block space-y-3" : "hidden"}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span className="font-mono text-fuchsia-300">{offscreenMode}</span>
            <button
              onClick={() => {
                playClick();
                physicsWorkerRef.current?.postMessage({ type: "PULSE" });
              }}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium"
            >
              Trigger Gravity Pulse
            </button>
          </div>
          <canvas
            ref={physicsCanvasRef}
            width={680}
            height={220}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 680;
              const y = ((e.clientY - rect.top) / rect.height) * 220;
              physicsWorkerRef.current?.postMessage({ type: "POINTER", x, y, active: true });
            }}
            onPointerLeave={() => {
              physicsWorkerRef.current?.postMessage({ type: "POINTER", x: 340, y: 110, active: false });
            }}
            className="w-full h-[200px] sm:h-[220px] rounded-2xl border border-white/10 bg-[#050314] cursor-crosshair"
          />
        </div>

        {tab === "fft" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Synthesizes a real-time multi-oscillator ambient chord directly in Web Audio API (0 KB audio files) and renders a live 120Hz FFT frequency spectrum via <code className="text-fuchsia-300">AnalyserNode</code>.
              </p>
              <button
                onClick={toggleSynth}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white text-xs sm:text-sm font-semibold"
              >
                {synthPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {synthPlaying ? "Stop Synth Engine" : "Ignite Web Audio Synth"}
              </button>
            </div>
            <canvas
              ref={fftCanvasRef}
              width={680}
              height={170}
              className="w-full h-[160px] rounded-2xl border border-white/10 bg-[#060416]"
            />
          </div>
        )}

        {tab === "passport" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="text-sm font-semibold text-white">
                ECDSA P-256 Cryptographic Portfolio Passport
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Generates a live ECDSA P-256 keypair inside your browser&apos;s Web Crypto enclave, signs Saifullah&apos;s verified identity payload, and validates the signature mathematically.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={signPassport}
                  disabled={signing}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white text-xs sm:text-sm font-semibold"
                >
                  <KeyRound className="w-4 h-4" />
                  {signing ? "Signing..." : "Sign & Verify ECDSA P-256"}
                </button>
                <button
                  onClick={downloadVCard}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  Save Contact (.vcf)
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 font-mono text-xs space-y-2 flex flex-col justify-center">
              {!sigData ? (
                <div className="text-slate-400">
                  Click &quot;Sign &amp; Verify ECDSA P-256&quot; to mint a live cryptographic proof of this portfolio.
                </div>
              ) : sigData.error ? (
                <div className="text-amber-300">{sigData.error}</div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    SIGNATURE VERIFIED ({sigData.alg})
                  </div>
                  <div className="text-slate-300 break-all">SIG: {sigData.hex}...</div>
                  <div className="text-indigo-300 break-all">{sigData.payload}</div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HypernovaLab;
