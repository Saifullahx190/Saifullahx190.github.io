import React, { useState, useEffect, useRef } from "react";
import { Terminal, X, Play, Shield, Sparkles } from "lucide-react";
import { PROFILE, PROJECTS, TECH_STACKS } from "../data/portfolioData";
import { playClick, playPulse } from "../utils/soundEngine";

const CommandTerminal = ({ isOpen, onClose, onToggleMatrix }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: "SaifullahOS v2.0 [WebKernel • Android/Web Engineering Shell]",
    },
    {
      type: "info",
      text: 'Type "help" to explore commands, or try: github | projects | crypto hello | voice | matrix',
    },
  ]);
  const [isBusy, setIsBusy] = useState(false);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const append = (entries) => {
    setHistory((prev) => [...prev, ...entries]);
  };

  const runCommand = async (raw) => {
    const cmdLine = raw.trim();
    if (!cmdLine) return;
    playClick();
    append([{ type: "cmd", text: `saifullah@portfolio:~$ ${cmdLine}` }]);

    const [cmd, ...args] = cmdLine.split(" ");
    const lower = cmd.toLowerCase();
    const argText = args.join(" ");

    if (lower === "clear") {
      setHistory([]);
      return;
    }

    if (lower === "exit" || lower === "close") {
      onClose();
      return;
    }

    if (lower === "help") {
      append([
        { type: "success", text: "Available Commands:" },
        { type: "output", text: "  whoami          -> Developer profile & education" },
        { type: "output", text: "  projects        -> List flagship Android & Web builds" },
        { type: "output", text: "  skills          -> Core languages & frameworks" },
        { type: "output", text: "  github          -> Fetch LIVE GitHub API stats for Saifullahx190" },
        { type: "output", text: "  crypto <text>   -> Real browser SHA-256 + AES-GCM demo" },
        { type: "output", text: "  voice           -> Speak developer intro via Web Speech API" },
        { type: "output", text: "  matrix          -> Toggle Matrix Neural Rain background" },
        { type: "output", text: "  contact         -> Direct email & GitHub links" },
        { type: "output", text: "  clear / exit    -> Clear terminal or close overlay" },
      ]);
      return;
    }

    if (lower === "whoami") {
      append([
        { type: "success", text: `${PROFILE.name} (@${PROFILE.handle}) — ${PROFILE.roleTitle}` },
        { type: "output", text: "Education: Diploma in Engineering (CST), 6th Semester — Bangladesh" },
        { type: "output", text: "Focus: Kotlin, Jetpack Compose, Firebase, React, Node.js, E2E Security" },
        { type: "output", text: `Live Site: ${PROFILE.siteUrl}` },
      ]);
      return;
    }

    if (lower === "projects") {
      append(
        PROJECTS.map((p, i) => ({
          type: "output",
          text: `[0${i + 1}] ${p.Title} — ${p.TechStack.join(", ")}${p.Link ? ` (${p.Link})` : ""}`,
        }))
      );
      return;
    }

    if (lower === "skills") {
      append([
        { type: "success", text: `Core Stack (${TECH_STACKS.length} technologies):` },
        { type: "output", text: TECH_STACKS.map((t) => t.language).join(" • ") },
      ]);
      return;
    }

    if (lower === "contact") {
      append([
        { type: "success", text: `Email:  ${PROFILE.email}` },
        { type: "output", text: `GitHub: ${PROFILE.githubUrl}` },
        { type: "output", text: "Live:   https://polytechnicstrangers.bd | https://lostmodesty.org" },
      ]);
      return;
    }

    if (lower === "matrix") {
      playPulse();
      onToggleMatrix();
      append([{ type: "success", text: "Toggled Matrix Neural Rain mode." }]);
      return;
    }

    if (lower === "voice") {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          `Hello! I am ${PROFILE.name}, an Android and Full-Stack Web Developer from Bangladesh building with Kotlin, Jetpack Compose, React, and Node JS.`
        );
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
        append([{ type: "success", text: "Speaking developer intro via browser Web Speech API..." }]);
      } else {
        append([{ type: "error", text: "Web Speech API is not supported in this browser." }]);
      }
      return;
    }

    if (lower === "crypto") {
      const sample = argText || "PolytechnicStrangers-E2E";
      setIsBusy(true);
      try {
        const enc = new TextEncoder().encode(sample);
        const hashBuf = await crypto.subtle.digest("SHA-256", enc);
        const hashHex = Array.from(new Uint8Array(hashBuf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc);
        const cipherB64 = btoa(String.fromCharCode(...new Uint8Array(cipherBuf)));
        append([
          { type: "success", text: `Real Web Crypto Engine (Input: "${sample}")` },
          { type: "output", text: `SHA-256:     ${hashHex}` },
          { type: "output", text: `AES-256-GCM: ${cipherB64}` },
        ]);
      } catch (err) {
        append([{ type: "error", text: `Crypto error: ${err.message}` }]);
      } finally {
        setIsBusy(false);
      }
      return;
    }

    if (lower === "github") {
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
          {
            type: "success",
            text: `GitHub @${u.login || PROFILE.handle} | Public Repos: ${u.public_repos ?? 0} | Followers: ${u.followers ?? 0}`,
          },
        ];
        if (Array.isArray(repos)) {
          repos.slice(0, 5).forEach((r) => {
            lines.push({
              type: "output",
              text: `  • ${r.name} [${r.language || "Code"}] ★ ${r.stargazers_count}`,
            });
          });
        }
        append(lines);
      } catch {
        append([{ type: "error", text: "Unable to reach GitHub API right now." }]);
      } finally {
        setIsBusy(false);
      }
      return;
    }

    append([
      {
        type: "error",
        text: `Command not found: "${cmd}". Type "help" to see available commands.`,
      },
    ]);
  };

  if (!isOpen) return null;

  const quickCommands = ["whoami", "github", "projects", "crypto hello", "voice", "matrix"];

  return (
    <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl rounded-2xl bg-[#070518]/95 border border-indigo-500/40 shadow-[0_0_60px_rgba(99,102,241,0.28)] overflow-hidden flex flex-col max-h-[82vh]">
        {/* Window Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <Terminal className="w-4 h-4 text-indigo-400 ml-2" />
            <span className="text-xs sm:text-sm font-mono text-slate-200">
              saifullah@SaifullahOS:~ (Interactive Kernel)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-black/40 border-b border-white/5">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-400" /> Quick run:
          </span>
          {quickCommands.map((qc) => (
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

        {/* Terminal Output */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-sm space-y-1.5 min-h-[260px]">
          {history.map((item, i) => {
            const color =
              item.type === "cmd"
                ? "text-indigo-300 font-semibold mt-2"
                : item.type === "success"
                ? "text-emerald-400"
                : item.type === "error"
                ? "text-rose-400"
                : item.type === "system"
                ? "text-purple-300 font-bold"
                : item.type === "info"
                ? "text-sky-300"
                : "text-slate-300";
            return (
              <div key={i} className={`${color} whitespace-pre-wrap break-all`}>
                {item.text}
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Row */}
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
            placeholder="Type a command (e.g., github, crypto test, help)..."
            className="flex-1 bg-transparent text-white font-mono text-sm focus:outline-none placeholder-slate-500"
          />
          <button
            type="submit"
            disabled={isBusy}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono transition-colors"
          >
            <Play className="w-3.5 h-3.5" />
            Run
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommandTerminal;
