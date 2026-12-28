import React, { useState } from "react";
import { Database, Play, FileJson, Printer, Sparkles, Terminal } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import { playClick, playSyncChime } from "../utils/soundEngine";

const TABLES = {
  projects: PROJECTS.map((p, idx) => ({
    id: idx + 1,
    title: p.Title,
    platform: p.Title.includes("Polytechnic") ? "Web" : "Android",
    stack: (p.TechStack || []).slice(0, 3).join(", "),
    live: p.Link && p.Link !== "#" ? p.Link : "Private / Internal",
  })),
  skills: [
    { id: 1, name: "Kotlin & Jetpack Compose", domain: "Android", level: "Production" },
    { id: 2, name: "React, Vite & Tailwind CSS", domain: "Web", level: "Production" },
    { id: 3, name: "Node.js, Nginx & Cloudflare", domain: "Backend", level: "Production" },
    { id: 4, name: "Firebase, Firestore & Room", domain: "Data", level: "Production" },
    { id: 5, name: "WebRTC, WebCrypto & WASM", domain: "Systems", level: "Advanced" },
  ],
  metrics: [
    { id: 1, system: "Polytechnic Strangers", verified_metric: "339 Passing Tests • 0ms IndexedDB" },
    { id: 2, system: "Lost Modesty", verified_metric: "Google Play Signed AAB • 365-Day Heatmap" },
    { id: 3, system: "My Teletalk Redesign", verified_metric: "32/32 JVM Tests • Zero-Signal USSD" },
    { id: 4, system: "Titil Dot Net", verified_metric: "4-Room Wi-Fi Mapper • Sub-Dealer Wallet • PTT" },
  ],
};

const PRESET_QUERIES = [
  "SELECT * FROM projects;",
  "SELECT title, stack FROM projects WHERE platform = 'Android';",
  "SELECT * FROM metrics;",
  "SELECT name, domain, level FROM skills;",
];

const executeSql = (raw) => {
  const t0 = performance.now();
  const q = raw.trim().replace(/;+$/, "");
  const m = q.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(\w+)\s*=\s*['"]([^'"]+)['"])?/i);
  if (!m) {
    return { error: "Syntax: SELECT <cols|*> FROM <projects|skills|metrics> [WHERE col = 'value'];", rows: [], cols: [], ms: 0 };
  }
  const [, colPart, tableNameRaw, whereCol, whereVal] = m;
  const tableKey = tableNameRaw.toLowerCase();
  const baseRows = TABLES[tableKey];
  if (!baseRows) {
    return { error: `Unknown table "${tableNameRaw}". Available tables: projects, skills, metrics.`, rows: [], cols: [], ms: 0 };
  }

  let rows = baseRows;
  if (whereCol && whereVal) {
    const wc = whereCol.toLowerCase();
    rows = rows.filter((r) => String(r[wc] ?? "").toLowerCase() === whereVal.toLowerCase());
  }

  const allCols = baseRows.length ? Object.keys(baseRows[0]) : [];
  const cols =
    colPart.trim() === "*"
      ? allCols
      : colPart
          .split(",")
          .map((c) => c.trim().toLowerCase())
          .filter((c) => allCols.includes(c));

  if (!cols.length) {
    return { error: `Invalid columns. Available in ${tableKey}: ${allCols.join(", ")}`, rows: [], cols: [], ms: 0 };
  }

  const ms = Math.max(0.05, +(performance.now() - t0).toFixed(2));
  return { error: null, rows, cols, ms };
};

const ZenithBay = () => {
  const [query, setQuery] = useState(PRESET_QUERIES[0]);
  const [result, setResult] = useState(() => executeSql(PRESET_QUERIES[0]));

  const run = (qText = query) => {
    playClick();
    setQuery(qText);
    const res = executeSql(qText);
    setResult(res);
    if (!res.error) playSyncChime();
  };

  const downloadManifest = () => {
    playClick();
    const manifest = {
      schema: "saifullah-engineer-manifest/v10",
      generatedAt: new Date().toISOString(),
      engineer: PROFILE,
      projects: TABLES.projects,
      skills: TABLES.skills,
      verifiedMetrics: TABLES.metrics,
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "saifullah-engineer-manifest.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="rounded-3xl bg-[#07051a]/85 backdrop-blur-xl border border-emerald-500/25 p-5 sm:p-8 shadow-2xl space-y-5 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            APEX V10 ZENITH • SUB-MS BROWSER SQL ENGINE + ATS EXPORTER
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Query Saifullah&apos;s Portfolio Using Live SQL
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              playClick();
              window.print();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-medium text-white"
          >
            <Printer className="w-4 h-4 text-sky-300" />
            Print / PDF Resume
          </button>
          <button
            onClick={downloadManifest}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#10b981] to-[#38bdf8] text-slate-950 text-xs sm:text-sm font-semibold hover:opacity-95"
          >
            <FileJson className="w-4 h-4" />
            Export JSON Manifest
          </button>
        </div>
      </div>

      {/* Preset Queries */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_QUERIES.map((pq) => (
          <button
            key={pq}
            onClick={() => run(pq)}
            className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/20 border border-white/10 text-emerald-200 transition-colors text-left"
          >
            {pq}
          </button>
        ))}
      </div>

      {/* SQL Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
        className="flex flex-col sm:flex-row gap-2"
      >
        <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15">
          <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent font-mono text-xs sm:text-sm text-white focus:outline-none"
            aria-label="SQL Query"
          />
        </div>
        <button
          type="submit"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs sm:text-sm font-semibold"
        >
          <Play className="w-4 h-4" />
          Execute SQL
        </button>
      </form>

      {/* Output Table */}
      {result.error ? (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 font-mono text-xs text-amber-300">
          {result.error}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <Database className="w-3.5 h-3.5" />
              {result.rows.length} row(s) returned in {result.ms} ms (0 network calls)
            </span>
            <span>Tables: projects, skills, metrics</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 text-indigo-300 font-mono text-[11px] uppercase">
                <tr>
                  {result.cols.map((col) => (
                    <th key={col} className="px-3.5 py-2.5 whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                {result.rows.map((r, i) => (
                  <tr key={i} className="hover:bg-white/5">
                    {result.cols.map((col) => (
                      <td key={col} className="px-3.5 py-2.5 break-words">
                        {String(r[col] ?? "")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ZenithBay;
