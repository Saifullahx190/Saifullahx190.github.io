import React, { useState, useMemo } from "react";
import { Image as ImageIcon, Languages, Play, Sparkles, CheckCircle2 } from "lucide-react";
import { playClick, playSyncChime } from "../utils/soundEngine";

const TranscendenceBay = () => {
  const [quality, setQuality] = useState(80);
  const [codecRes, setCodecRes] = useState(null);
  const [encoding, setEncoding] = useState(false);

  const [sampleText, setSampleText] = useState("বাংলাদেশ টেকনোলজি • Polytechnic Strangers 🚀");

  const runCodecBench = async () => {
    if (encoding) return;
    playClick();
    setEncoding(true);
    try {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      const g = c.getContext("2d");
      const grad = g.createLinearGradient(0, 0, 512, 512);
      grad.addColorStop(0, "#0b0824");
      grad.addColorStop(0.5, "#4f46e5");
      grad.addColorStop(1, "#a855f7");
      g.fillStyle = grad;
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 45; i++) {
        g.beginPath();
        g.arc((i * 73) % 512, (i * 137) % 512, 18 + (i % 24), 0, Math.PI * 2);
        g.fillStyle = `rgba(56, 189, 248, ${(i % 5) * 0.08 + 0.06})`;
        g.fill();
      }
      g.fillStyle = "#ffffff";
      g.font = "bold 42px sans-serif";
      g.fillText("SAIFULLAH OS", 105, 265);

      const toBlobSize = (mime, q) =>
        new Promise((resolve) => {
          const t0 = performance.now();
          c.toBlob(
            (blob) =>
              resolve({
                kb: blob ? +(blob.size / 1024).toFixed(1) : 0,
                ms: +(performance.now() - t0).toFixed(1),
              }),
            mime,
            q
          );
        });

      const qVal = quality / 100;
      const [png, jpeg, webp] = await Promise.all([
        toBlobSize("image/png"),
        toBlobSize("image/jpeg", qVal),
        toBlobSize("image/webp", qVal),
      ]);
      const savings = png.kb > 0 ? Math.max(0, +(100 - (webp.kb / png.kb) * 100)).toFixed(1) : 0;
      setCodecRes({ png, jpeg, webp, savings });
      playSyncChime();
    } finally {
      setEncoding(false);
    }
  };

  const unicodeStats = useMemo(() => {
    const utf16Len = sampleText.length;
    const utf8Bytes = new TextEncoder().encode(sampleText).length;
    let graphemes = [];
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
      graphemes = Array.from(seg.segment(sampleText), (s) => s.segment);
    } else {
      graphemes = Array.from(sampleText);
    }
    return { utf16Len, utf8Bytes, graphemeCount: graphemes.length, preview: graphemes.slice(0, 18) };
  }, [sampleText]);

  return (
    <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-pink-500/25 p-5 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-300 text-xs font-medium mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          APEX V14 TRANSCENDENCE • BROWSER IMAGE CODEC + BENGALI UNICODE ENGINE
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Live WebP/JPEG/PNG Encoder &amp; Bengali Intl.Segmenter Grapheme Lab
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Codec Lab */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <ImageIcon className="w-4 h-4 text-pink-300" />
              Native Canvas Codec Benchmark
            </span>
            <button
              onClick={runCodecBench}
              disabled={encoding}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#ec4899] to-[#6366f1] text-white text-xs font-semibold disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" />
              {encoding ? "Encoding..." : "Encode 512px Frame"}
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span>Quality: <strong className="text-white">{quality}%</strong></span>
            <input
              type="range"
              min={20}
              max={100}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="flex-1 accent-pink-400"
            />
          </div>

          {codecRes ? (
            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                <div className="text-[10px] text-slate-400">PNG</div>
                <div className="text-sm font-bold text-white">{codecRes.png.kb} KB</div>
              </div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                <div className="text-[10px] text-slate-400">JPEG</div>
                <div className="text-sm font-bold text-sky-300">{codecRes.jpeg.kb} KB</div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
                <div className="text-[10px] text-emerald-300">WebP (-{codecRes.savings}%)</div>
                <div className="text-sm font-bold text-emerald-300">{codecRes.webp.kb} KB</div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Compares live native browser WebP vs JPEG vs PNG encoding on a 512×512 procedural graphic.
            </p>
          )}
        </div>

        {/* Bengali Unicode Intl.Segmenter */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Languages className="w-4 h-4 text-sky-300" />
            Bengali + Emoji Intl.Segmenter Engine
          </div>
          <input
            type="text"
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/45 border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-pink-400"
          />
          <div className="flex flex-wrap gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Graphemes: {unicodeStats.graphemeCount}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/10">
              JS .length: {unicodeStats.utf16Len}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 text-sky-300 border border-white/10">
              UTF-8: {unicodeStats.utf8Bytes} B
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {unicodeStats.preview.map((ch, idx) => (
              <span
                key={idx}
                className="px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/25 text-xs text-indigo-100"
              >
                {ch === " " ? "␣" : ch}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranscendenceBay;
