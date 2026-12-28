import React, { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles, Volume2 } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import { playClick } from "../utils/soundEngine";

const getReply = (query) => {
  const q = query.toLowerCase();
  if (q.includes("polytechnic") || q.includes("bteb") || q.includes("stranger")) {
    return "Polytechnic Strangers (polytechnicstrangers.bd) is Saifullah's live full-stack BTEB student platform with a hardened PDF result parser (339 passing tests), Probidhan-2022/2016 GPA calculator, 0ms IndexedDB offline cache, and E2E-encrypted WebRTC study rooms.";
  }
  if (q.includes("lost") || q.includes("modesty") || q.includes("play")) {
    return "Lost Modesty (lostmodesty.org) is Saifullah's native Android reading & habit-sanctuary app built with Kotlin, Jetpack Compose, Room, and Firebase. It includes a 365-day habit heatmap, OLED circadian themes, and automated GitHub Actions signed AAB releases.";
  }
  if (q.includes("titil") || q.includes("isp") || q.includes("wifi") || q.includes("reseller")) {
    return "Titil Dot Net is Saifullah's native Android ISP Field & HR app built for TITIL.NET (Madhabpur) with Kotlin, Jetpack Compose, Firebase AI Logic, App Check, a 4-room Wi-Fi blueprint mapper, sub-dealer reseller wallet, TJ box tracking, and Push-to-Talk (PTT).";
  }
  if (q.includes("teletalk") || q.includes("ussd") || q.includes("telecom")) {
    return "My Teletalk Redesign is an offline-first Kotlin & Jetpack Compose Android companion featuring a 30-day Account Digital Twin, Banglish smart search, SHA-256 signed deep links, and Zero-Signal USSD/SMS fallback (*111# / 16222).";
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("kotlin") || q.includes("react")) {
    return "Saifullah specializes in Native Android (Kotlin, Jetpack Compose, Room, Material 3) and Full-Stack Web (React, TypeScript, Node.js, Tailwind CSS, Firebase, WebRTC, Nginx VPS deployment).";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("work")) {
    return `You can reach Saifullah directly at ${PROFILE.email}, via the Contact form on this page, or on GitHub at github.com/${PROFILE.handle}. He is open to Android & full-stack collaborations!`;
  }
  if (q.includes("who") || q.includes("about") || q.includes("study") || q.includes("education")) {
    return "Md Abdur Rahman Saifullah is a 6th-semester Diploma in Engineering student in Computer Science & Technology (CST) from Bangladesh who builds high-craft Android apps and resilient web platforms.";
  }
  return `I can tell you about Saifullah's projects (${PROJECTS.map((p) => p.Title).join(", ")}), tech stack, education, or how to contact him at ${PROFILE.email}. Try clicking a quick question below!`;
};

const SaifullahCopilot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Saifullah's Portfolio AI Copilot. Ask me about his Android apps, web architecture, skills, or availability.",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text) => {
    const q = text.trim();
    if (!q) return;
    playClick();
    const reply = getReply(q);
    setMessages((prev) => [...prev, { role: "user", text: q }, { role: "bot", text: reply }]);
    setInput("");
  };

  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  };

  const prompts = [
    "Tell me about Polytechnic Strangers",
    "What is Lost Modesty?",
    "What tech stack does he use?",
    "How can I contact him?",
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 max-w-[calc(100vw-2rem)]">
      {open ? (
        <div className="w-[calc(100vw-2rem)] max-w-[370px] rounded-2xl bg-[#09061d]/95 backdrop-blur-xl border border-indigo-500/40 shadow-[0_0_40px_rgba(99,102,241,0.3)] overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-gradient-to-r from-[#6366f1]/25 to-[#a855f7]/25 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-500/30">
                <Bot className="w-4 h-4 text-indigo-200" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Saifullah AI Copilot</div>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Instant Local Assistant
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-3 max-h-[290px] overflow-y-auto text-xs sm:text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                    m.role === "user"
                      ? "bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white"
                      : "bg-white/10 text-slate-200 border border-white/10"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.role === "bot" && (
                    <button
                      onClick={() => speak(m.text)}
                      className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-indigo-300 hover:text-white"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3 h-3" /> Listen
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {prompts.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-indigo-500/20 border border-white/10 text-slate-300 hover:text-white transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-white/10 flex items-center gap-2 bg-black/30"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Saifullah..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white hover:opacity-90"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => {
            playClick();
            setOpen(true);
          }}
          className="group relative flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white shadow-[0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-all"
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="text-xs sm:text-sm font-semibold">Ask AI Copilot</span>
        </button>
      )}
    </div>
  );
};

export default SaifullahCopilot;
