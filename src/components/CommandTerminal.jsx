import React, { useState, useEffect, useRef } from "react";
import { Terminal, X, Play, Sparkles } from "lucide-react";
import { PROFILE, PROJECTS, TECH_STACKS } from "../data/portfolioData";
import { playClick, playPulse } from "../utils/soundEngine";

const CommandTerminal = ({ isOpen, onClose, onToggleMatrix, clusterState, setClusterState }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", text: "SaifullahOS Kernel v3.0 [WebWorker K8s • WebCrypto • GitHub Live]" },
    { type: "info", text: 'Type "help" or try: kubectl get pods | kubectl scale 6 | bench | crypto hello | github | print' },
  ]);
  const [isBusy, setIsBusy] = useState(false);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const append = (entries) => setHistory((prev) => [...prev, ...entries]);

  const runCommand = async (raw) => {
    const cmdLine = raw.trim();
    if (!cmdLine) return;
    playClick();
    append([{ type: "cmd", text: `saifullah@kernel:~$ ${cmdLine}` }]);

    const parts = cmdLine.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const argText = args.join(" ");

    if (cmd === "clear") { setHistory([]); return; }
    if (cmd === "exit" || cmd === "close") { onClose(); return; }

    if (cmd === "help") {
      append([
        { type: "success", text: "SaifullahOS v3 Commands:" },
        { type: "output", text: "  kubectl get pods       -> Inspect live Cluster Control Plane pods" },
        { type: "output", text: "  kubectl scale <1-8>    -> Live-scale replicas in Architecture Lab" },
        { type: "output", text: "  bench                  -> Run real 400ms browser SHA-256 benchmark" },
        { type: "output", text: "  crypto <text>          -> Real Web Crypto ECDH + SHA-256 + AES-256-GCM" },
        { type: "output", text: "  github                 -> Fetch LIVE GitHub API stats & repos" },
        { type: "output", text: "  whoami / projects      -> Developer bio & flagship builds" },
        { type: "output", text: "  print                  -> Open 1-Page Print/Save Resume PDF" },
        { type: "output", text: "  voice / matrix         -> Web Speech intro or Matrix Neural Rain" },
      ]);
      return;
    }

    if (cmd === "kubectl") {
      const sub = (args[0] || "").toLowerCase();
      if (sub === "get" && (args[1] || "").toLowerCase() === "pods") {
        const lines = [
          { type: "success", text: "NAMESPACE            NAME                      READY   STATUS    RESTARTS" },
        ];
        for (let i = 1; i <= clusterState.replicas; i++) {
          lines.push({
            type: "output",
            text: `saifullah-prod       bteb-parser-pod-0${i}        1/1     Running   0`,
          });
        }
        lines.push({
          type: "info",
          text: `TrafficSpike=${clusterState.trafficSpike} | ZeroSignal=${clusterState.zeroSignal}`,
        });
        append(lines);
        return;
      }
      if (sub === "scale") {
        const n = Math.max(1, Math.min(8, parseInt(args[1], 10) || 3));
        setClusterState((prev) => ({ ...prev, replicas: n }));
        playPulse();
        append([{ type: "success", text: `deployment.apps/saifullah-cluster scaled to ${n} replicas.` }]);
        return;
      }
      append([{ type: "info", text: 'Usage: "kubectl get pods" or "kubectl scale 5"' }]);
      return;
    }

    if (cmd === "bench") {
      setIsBusy(true);
      append([{ type: "info", text: "Running 400ms Web Crypto SHA-256 throughput benchmark..." }]);
      try {
        const data = new TextEncoder().encode("SaifullahOS-Benchmark-Payload-120Hz");
        const start = performance.now();
        let ops = 0;
        while (performance.now() - start < 400) {
          await crypto.subtle.digest("SHA-256", data);
          ops++;
        }
        const elapsed = (performance.now() - start) / 1000;
        const rate = Math.round(ops / elapsed);
        append([
          { type: "success", text: `Benchmark Complete: ${ops} hashes in ${(elapsed * 1000).toFixed(0)}ms` },
          { type: "output", text: `Throughput: ~${rate.toLocaleString()} SHA-256 ops/sec on your device` },
        ]);
      } catch (e) {
        append([{ type: "error", text: `Benchmark error: ${e.message}` }]);
      } finally {
        setIsBusy(false);
      }
      return;
    }

    if (cmd === "print") {
      onClose();
      setTimeout(() => window.print(), 200);
      return;
    }

    if (cmd === "whoami") {
      append([
        { type: "success", text: `${PROFILE.name} (@${PROFILE.handle}) — ${PROFILE.roleTitle}` },
        { type: "output", text: "Education: Diploma in Engineering (CST), 6th Semester — Bangladesh" },
        { type: "output", text: `Stack: ${TECH_STACKS.map((t) => t.language).join(" • ")}` },
      ]);
      return;
    }

    if (cmd === "projects") {
      append(
        PROJECTS.map((p, i) => ({
          type: "output",
          text: `[0${i + 1}] ${p.Title} — ${p.TechStack.join(", ")}${p.Link ? ` (${p.Link})` : ""}`,
        }))
      );
      return;
    }

    if (cmd === "matrix") {
      playPulse();
      onToggleMatrix();
      append([{ type: "success", text: "Toggled Matrix Neural Rain mode." }]);
      return;
    }

    if (cmd === "voice") {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(
          new SpeechSynthesisUtterance(
            `Hello! I am ${PROFILE.name}, an Android and Full-Stack Web Developer from Bangladesh building Kotlin, Jetpack Compose, React, and Node JS systems.`
          )
        );
        append([{ type: "success", text: "Speaking intro via Web Speech API..." }]);
      } else {
        append([{ type: "error", text: "Web Speech API not supported." }]);
      }
      return;
    }

    if (cmd === "crypto") {
      const sample = argText || "PolytechnicStrangers-E2E";
      setIsBusy(true);
      try {
        const enc = new TextEncoder().encode(sample);
        const hashBuf = await crypto.subtle.digest("SHA-256", enc);
        const hashHex = Array.from(new Uint8Array(hashBuf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        const kp = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]);
        const aesKey = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, enc);
        const cipherB64 = btoa(String.fromCharCode(...new Uint8Array(cipherBuf)));
        append([
          { type: "success", text: `Real Web Crypto Engine (ECDH P-256 + AES-256-GCM)` },
          { type: "output", text: `ECDH Keypair: ${kp.publicKey.algorithm.namedCurve} Generated` },
          { type: "output", text: `SHA-256:      ${hashHex}` },
          { type: "output", text: `AES-256-GCM:  ${cipherB64}` },
        ]);
      } catch (err) {
        append([{ type: "error", text: `Crypto error: ${err.message}` }]);
      } finally {
        setIsBusy(false);
      }
      return;
    }

    if (cmd === "github") {
      setIsBusy(true);
      append([{ type: "info", text: `Fetching live GitHub API for @${PROFILE.handle}...` }]);
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`),
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=5`),
        ]);
        const u = await uRes.json();
        const repos = await rRes.json();
        const lines = [
          { type: "success", text: `GitHub @${u.login || PROFILE.handle} | Repos: ${u.public_repos ?? 0} | Followers: ${u.followers ?? 0}` },
        ];
        if (Array.isArray(repos)) {
          repos.slice(0, 5).forEach((r) => {
            lines.push({ type: "output", text: `  • ${r.name} [${r.language || "Code"}] ★ ${r.stargazers_count}` });
          });
        }
        append(lines);
      } catch {
        append([{ type: "error", text: "GitHub API unavailable right now." }]);
      } finally {
        setIsBusy(false);
      }
      return;
    }

    append([{ type: "error", text: `Unknown command: "${cmd}". Type "help".` }]);
  };

  if (!isOpen) return null;

  const quick = ["kubectl get pods", "kubectl scale 6", "bench", "crypto hello", "github", "print"];

  return (
    <div className="no-print fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl rounded-2xl bg-[#070518]/95 border border-indigo-500/40 shadow-[0_0_60px_rgba(99,102,241,0.3)] overflow-hidden flex flex-col max-h-[82vh]">
        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <Terminal className="w-4 h-4 text-indigo-400 ml-2" />
            <span className="text-xs sm:text-sm font-mono text-slate-200">
              saifullah@SaifullahOS:~ (Kernel v3.0)
            </span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-black/40 border-b border-white/5">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-400" /> Quick run:
          </span>
          {quick.map((qc) => (
            <button
              key={qc}
              onClick={() => runCommand(qc)}
              disabled={isBusy}
              className="px-2.5 py-1 rounded-md bg-indigo-500/15 hover:bg-indigo-500/30 border border-indigo-400/30 text-[11px] font-mono text-indigo-200 transition-colors"
            >
              {qc}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-sm space-y-1.5 min-h-[260px] custom-scrollbar">
          {history.map((item, i) => {
            const color =
              item.type === "cmd" ? "text-indigo-300 font-semibold mt-2"
              : item.type === "success" ? "text-emerald-400"
              : item.type === "error" ? "text-rose-400"
              : item.type === "system" ? "text-purple-300 font-bold"
              : item.type === "info" ? "text-sky-300"
              : "text-slate-300";
            return <div key={i} className={`${color} whitespace-pre-wrap break-all`}>{item.text}</div>;
          })}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 px-4 py-3 bg-black/60 border-t border-white/10"
        >
          <span className="text-emerald-400 font-mono text-sm">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isBusy}
            placeholder="Type a command (e.g., kubectl get pods, bench, crypto test)..."
            className="flex-1 bg-transparent text-white font-mono text-sm focus:outline-none placeholder-slate-500"
          />
          <button type="submit" disabled={isBusy} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono">
            <Play className="w-3.5 h-3.5" /> Run
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommandTerminal;
