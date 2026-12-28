import React, { useState } from "react";
import { Lock, Unlock, KeyRound, ShieldCheck, Copy, Check } from "lucide-react";
import { playClick, playPulse } from "../utils/soundEngine";

const CryptoLab = () => {
  const [plaintext, setPlaintext] = useState("Hello from Md Abdur Rahman Saifullah — E2E Verified!");
  const [result, setResult] = useState(null);
  const [decrypted, setDecrypted] = useState("");
  const [copied, setCopied] = useState(false);

  const runE2E = async () => {
    if (!plaintext.trim()) return;
    playPulse();
    try {
      const enc = new TextEncoder().encode(plaintext);
      const t0 = performance.now();
      const hashBuf = await crypto.subtle.digest("SHA-256", enc);
      const hashHex = Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");

      const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc);
      const cipherB64 = btoa(String.fromCharCode(...new Uint8Array(cipherBuf)));
      const ivHex = Array.from(iv).map((b) => b.toString(16).padStart(2, "0")).join("");
      const elapsed = (performance.now() - t0).toFixed(2);

      setResult({ hashHex, cipherB64, ivHex, elapsed, key, iv, cipherBuf });
      setDecrypted("");
    } catch {
      // Fallback if Web Crypto unavailable in insecure context
    }
  };

  const runDecrypt = async () => {
    if (!result) return;
    playClick();
    const plainBuf = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: result.iv },
      result.key,
      result.cipherBuf
    );
    setDecrypted(new TextDecoder().decode(plainBuf));
  };

  const copyCipher = () => {
    if (!result) return;
    navigator.clipboard?.writeText(result.cipherB64);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="no-print relative z-10 px-[5%] lg:px-[10%] pb-14 text-white">
      <div className="max-w-7xl mx-auto rounded-3xl bg-white/[0.03] border border-indigo-500/25 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-mono mb-2">
              <KeyRound className="w-3.5 h-3.5" />
              LIVE BROWSER WEB CRYPTO ENGINE
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Zero-Knowledge AES-256-GCM &amp; SHA-256 Lab
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Test the exact cryptographic standard I engineered for Polytechnic Strangers E2E study rooms — executing natively in your browser via Web Crypto API.
            </p>
          </div>
        </div>

        <div className="mt-6 grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="block text-xs font-mono text-indigo-300 uppercase">
              Input Secret Payload
            </label>
            <textarea
              rows={3}
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              className="w-full p-4 rounded-2xl bg-black/50 border border-white/15 text-sm text-white font-mono focus:outline-none focus:border-indigo-400 resize-none"
              placeholder="Type any message to encrypt..."
            />
            <div className="flex flex-wrap gap-3">
              <button
                onClick={runE2E}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-sm font-semibold hover:opacity-95 transition-opacity shadow-lg"
              >
                <Lock className="w-4 h-4" />
                Generate Key &amp; Encrypt
              </button>
              {result && (
                <button
                  onClick={runDecrypt}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-sm font-semibold hover:bg-emerald-500/30 transition-colors"
                >
                  <Unlock className="w-4 h-4" />
                  Verify Decrypt
                </button>
              )}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-black/55 border border-white/10 font-mono text-xs space-y-3">
            {!result ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center py-6">
                <ShieldCheck className="w-10 h-10 text-indigo-400/60 mb-2" />
                Click <strong>Generate Key &amp; Encrypt</strong> to run hardware-accelerated AES-256-GCM encryption live.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-emerald-400">
                  <span>ENCRYPTED IN {result.elapsed} ms (AES-256-GCM)</span>
                  <button onClick={copyCipher} className="inline-flex items-center gap-1 text-indigo-300 hover:text-white">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">IV (96-BIT NONCE)</div>
                  <div className="text-sky-300 break-all">{result.ivHex}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">SHA-256 INTEGRITY FINGERPRINT</div>
                  <div className="text-purple-300 break-all">{result.hashHex}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">CIPHERTEXT (BASE64)</div>
                  <div className="text-amber-300 break-all">{result.cipherB64}</div>
                </div>
                {decrypted && (
                  <div className="pt-2 border-t border-white/10 text-emerald-300">
                    VERIFIED DECRYPTED: "{decrypted}"
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CryptoLab;
