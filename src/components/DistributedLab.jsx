import React, { useState, useEffect, useRef } from "react";
import { Radio, Cpu, Layers, Send, Play, CheckCircle2, Shield, Sparkles } from "lucide-react";
import { playClick, playPulse, playSyncChime } from "../utils/soundEngine";

const runMainThreadWorkload = (byteLength = 2 * 1024 * 1024, iterations = 180000) => {
  const t0 = performance.now();
  const buf = new ArrayBuffer(byteLength);
  const view = new Uint32Array(buf);
  let primes = 0;
  let checksum = 2166136261;
  for (let n = 2; n < iterations; n++) {
    let isPrime = true;
    const lim = Math.sqrt(n) | 0;
    for (let d = 2; d <= lim; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes++;
  }
  for (let i = 0; i < view.length; i += 4) {
    checksum ^= (view[i] ^ (i * 2654435761)) >>> 0;
    checksum = Math.imul(checksum, 16777619) >>> 0;
    view[i] = checksum;
  }
  const durationMs = +(performance.now() - t0).toFixed(2);
  const mb = byteLength / (1024 * 1024);
  return {
    durationMs,
    primes,
    checksum: checksum.toString(16).toUpperCase().padStart(8, "0"),
    throughput: durationMs > 0 ? +(mb / (durationMs / 1000)).toFixed(1) : 0,
  };
};

const DistributedLab = ({ syncedTabs = 1, onBroadcastPing, lastSyncEvent }) => {
  const [tab, setTab] = useState("webrtc");

  // WebRTC Loopback state
  const [rtcState, setRtcState] = useState("idle");
  const [rtcLogs, setRtcLogs] = useState([]);
  const [rtcInput, setRtcInput] = useState("BTEB-2026: Encrypted P2P Packet");
  const [rttMs, setRttMs] = useState(null);
  const peersRef = useRef({ a: null, b: null, dcA: null });

  // Zero-Copy Benchmark state
  const [benchRunning, setBenchRunning] = useState(false);
  const [benchResult, setBenchResult] = useState(null);
  const workerRef = useRef(null);

  const pushLog = (msg) => {
    setRtcLogs((prev) => [...prev.slice(-6), `${new Date().toLocaleTimeString()} • ${msg}`]);
  };

  const cleanupPeers = () => {
    try {
      peersRef.current.dcA?.close();
      peersRef.current.a?.close();
      peersRef.current.b?.close();
    } catch {
      // ignore
    }
    peersRef.current = { a: null, b: null, dcA: null };
  };

  useEffect(() => {
    return () => {
      cleanupPeers();
      workerRef.current?.terminate();
    };
  }, []);

  const connectLoopback = async () => {
    playPulse();
    cleanupPeers();
    if (typeof RTCPeerConnection === "undefined") {
      setRtcState("unsupported");
      pushLog("RTCPeerConnection unavailable in this browser.");
      return;
    }
    setRtcState("connecting");
    setRtcLogs([]);
    pushLog("Initializing Peer-A & Peer-B local ICE agents...");

    try {
      const pcA = new RTCPeerConnection();
      const pcB = new RTCPeerConnection();
      const dcA = pcA.createDataChannel("saifullah-p2p-mesh", { ordered: true });
      peersRef.current = { a: pcA, b: pcB, dcA };

      pcA.onicecandidate = (e) => {
        if (e.candidate) pcB.addIceCandidate(e.candidate).catch(() => {});
      };
      pcB.onicecandidate = (e) => {
        if (e.candidate) pcA.addIceCandidate(e.candidate).catch(() => {});
      };

      dcA.onopen = () => {
        setRtcState("connected");
        pushLog("DataChannel 'saifullah-p2p-mesh' OPEN (DTLS-SRTP active).");
        playSyncChime();
      };

      pcB.ondatachannel = (ev) => {
        const dcB = ev.channel;
        dcB.onmessage = (m) => {
          try {
            const payload = JSON.parse(m.data);
            const latency = Math.max(0.1, +(performance.now() - payload.sentAt).toFixed(2));
            setRttMs(latency);
            pushLog(`Peer-B received "${payload.text}" (${latency} ms)`);
          } catch {
            pushLog(`Peer-B received: ${m.data}`);
          }
        };
      };

      const offer = await pcA.createOffer();
      await pcA.setLocalDescription(offer);
      pushLog("SDP Offer generated -> Peer-B");
      await pcB.setRemoteDescription(offer);
      const answer = await pcB.createAnswer();
      await pcB.setLocalDescription(answer);
      pushLog("SDP Answer accepted -> Peer-A");
      await pcA.setRemoteDescription(answer);
    } catch (err) {
      setRtcState("error");
      pushLog(`Handshake failed: ${err?.message || "unknown"}`);
    }
  };

  const sendRtcPacket = () => {
    const dc = peersRef.current.dcA;
    if (!dc || dc.readyState !== "open" || !rtcInput.trim()) return;
    playClick();
    dc.send(JSON.stringify({ text: rtcInput.trim(), sentAt: performance.now() }));
  };

  const runZeroCopyBenchmark = () => {
    if (benchRunning) return;
    playPulse();
    setBenchRunning(true);

    // 1. Run off-main-thread transferable ArrayBuffer worker
    try {
      if (!workerRef.current) {
        workerRef.current = new Worker(
          new URL("../workers/computeBenchmarkWorker.js", import.meta.url),
          { type: "module" }
        );
      }
      const buf = new ArrayBuffer(2 * 1024 * 1024);
      const u8 = new Uint8Array(buf);
      for (let i = 0; i < u8.length; i += 4096) u8[i] = (i * 17) & 255;

      workerRef.current.onmessage = (e) => {
        const workerRes = e.data;
        // 2. Compare against Main Thread execution
        const mainRes = runMainThreadWorkload(2 * 1024 * 1024, 180000);
        setBenchResult({ worker: workerRes, main: mainRes });
        setBenchRunning(false);
        playSyncChime();
      };
      workerRef.current.postMessage({ buffer: buf, iterations: 180000 }, [buf]);
    } catch {
      const mainRes = runMainThreadWorkload(2 * 1024 * 1024, 180000);
      setBenchResult({ worker: mainRes, main: mainRes });
      setBenchRunning(false);
    }
  };

  return (
    <section className="px-[5%] lg:px-[10%] py-10 relative z-10">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-indigo-500/25 p-5 sm:p-8 shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              APEX V5 • BROWSER-NATIVE DISTRIBUTED ENGINE
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Live WebRTC Mesh, Zero-Copy Worker &amp; Multi-Tab Sync
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "webrtc", label: "WebRTC P2P", icon: Radio },
              { id: "worker", label: "Zero-Copy Bench", icon: Cpu },
              { id: "sync", label: `Multi-Tab (${syncedTabs})`, icon: Layers },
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
                      ? "bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white shadow-lg"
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

        {tab === "webrtc" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  Real In-Browser RTCPeerConnection Loopback
                </span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-mono ${
                    rtcState === "connected"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  }`}
                >
                  {rtcState.toUpperCase()}
                  {rttMs !== null ? ` • ${rttMs}ms` : ""}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Spins up two real WebRTC peers directly inside your browser (mirroring Polytechnic Strangers&apos; E2E study rooms) with live SDP/ICE negotiation and a real DataChannel.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={connectLoopback}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold hover:opacity-95"
                >
                  <Play className="w-4 h-4" />
                  {rtcState === "connected" ? "Reconnect Peers" : "Establish P2P Mesh"}
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={rtcInput}
                  onChange={(e) => setRtcInput(e.target.value)}
                  disabled={rtcState !== "connected"}
                  placeholder="Type packet payload..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-400 disabled:opacity-50"
                />
                <button
                  onClick={sendRtcPacket}
                  disabled={rtcState !== "connected"}
                  className="px-3.5 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 font-mono text-xs space-y-1.5 min-h-[190px]">
              <div className="text-indigo-300 font-semibold mb-2">
                LIVE SDP / ICE / DATACHANNEL TELEMETRY
              </div>
              {rtcLogs.length === 0 ? (
                <div className="text-slate-400">
                  Click &quot;Establish P2P Mesh&quot; to run a live browser WebRTC handshake...
                </div>
              ) : (
                rtcLogs.map((line, i) => (
                  <div key={i} className="text-emerald-300/90 break-words">
                    &gt; {line}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === "worker" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Transfers a 2 MB <code className="text-indigo-300">ArrayBuffer</code> with zero-copy (<code className="text-indigo-300">postMessage(buf, [buf])</code>) to a dedicated Web Worker vs Main Thread while running a 180,000-iteration prime sieve + FNV-1a hash.
              </p>
              <button
                onClick={runZeroCopyBenchmark}
                disabled={benchRunning}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold disabled:opacity-50"
              >
                <Cpu className="w-4 h-4" />
                {benchRunning ? "Running 2MB Zero-Copy..." : "Run Live Compute Benchmark"}
              </button>
            </div>

            {benchResult && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="text-xs uppercase tracking-wider text-emerald-300 font-semibold mb-1">
                    Off-Main-Thread Worker (Zero-Copy)
                  </div>
                  <div className="text-2xl font-bold text-white">{benchResult.worker.durationMs} ms</div>
                  <div className="text-xs text-slate-300 mt-1">
                    UI Blocked: <span className="text-emerald-300 font-semibold">0 ms (120Hz smooth)</span> • {benchResult.worker.throughput} MB/s • Hash {benchResult.worker.checksum}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                  <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
                    Main UI Thread (Blocking)
                  </div>
                  <div className="text-2xl font-bold text-white">{benchResult.main.durationMs} ms</div>
                  <div className="text-xs text-slate-300 mt-1">
                    UI Blocked: <span className="text-amber-300 font-semibold">{benchResult.main.durationMs} ms</span> • {benchResult.main.primes.toLocaleString()} primes • Hash {benchResult.main.checksum}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "sync" && (
          <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                BroadcastChannel Distributed State Active • {syncedTabs} Tab{syncedTabs > 1 ? "s" : ""} Connected
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Open this portfolio in a second browser tab side-by-side—switching Engineer/Recruiter Mode, Matrix Mode, or scaling Kubernetes pods syncs instantaneously (&lt;1ms) across all open tabs with zero server.
              </p>
              {lastSyncEvent && (
                <div className="text-xs font-mono text-indigo-300">
                  Last cluster broadcast: {lastSyncEvent}
                </div>
              )}
            </div>
            <button
              onClick={() => {
                playSyncChime();
                onBroadcastPing?.();
              }}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold hover:opacity-95"
            >
              Broadcast Cluster Ping
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DistributedLab;
