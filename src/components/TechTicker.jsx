import React from "react";

const ITEMS = [
  "KOTLIN & JETPACK COMPOSE",
  "WEBASSEMBLY (WASM) BINARY",
  "WEBGL2 GLSL SHADERS",
  "WEBRTC P2P DATACHANNEL",
  "AES-256-GCM + ECDSA P-256",
  "OFFSCREENCANVAS WORKER",
  "0MS INDEXEDDB VAULT",
  "ORIGIN PRIVATE FS (OPFS)",
  "WEB LOCKS MUTEX",
  "FIREBASE AI LOGIC + APP CHECK",
  "BTEB PDF ENGINE (339 TESTS)",
  "ZERO-SIGNAL USSD FALLBACK",
];

const TechTicker = () => (
  <div className="relative overflow-hidden py-3 border-y border-white/10 bg-[#050316]/70 backdrop-blur-md select-none">
    <div className="flex w-max animate-[marquee_34s_linear_infinite] hover:[animation-play-state:paused]">
      {[...ITEMS, ...ITEMS].map((item, idx) => (
        <span
          key={idx}
          className="mx-5 inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-wider text-indigo-200/85 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-sky-400 to-purple-400" />
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default TechTicker;
