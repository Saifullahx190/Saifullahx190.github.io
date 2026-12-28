import React from "react";
import { PROFILE, PROJECTS, TECH_STACKS } from "../data/portfolioData";

const PrintResume = () => (
  <div className="print-resume-only p-8 max-w-4xl mx-auto text-slate-900 bg-white">
    <div className="border-b-2 border-slate-900 pb-4 mb-5 flex justify-between items-end">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{PROFILE.name}</h1>
        <p className="text-sm font-medium text-slate-600 mt-1">{PROFILE.roleTitle} — Bangladesh</p>
      </div>
      <div className="text-right text-xs text-slate-700 space-y-0.5">
        <div>{PROFILE.email}</div>
        <div>{PROFILE.siteUrl}</div>
        <div>{PROFILE.githubUrl}</div>
      </div>
    </div>

    <div className="mb-5">
      <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 mb-1.5">Summary</h2>
      <p className="text-xs leading-relaxed text-slate-800">{PROFILE.aboutBio}</p>
    </div>

    <div className="mb-5">
      <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 mb-2">Featured Engineering Projects</h2>
      <div className="space-y-3">
        {PROJECTS.map((p) => (
          <div key={p.id}>
            <div className="flex justify-between items-baseline">
              <h3 className="text-sm font-bold text-slate-900">{p.Title}</h3>
              <span className="text-[11px] font-mono text-slate-600">{p.Link || p.Github}</span>
            </div>
            <p className="text-xs text-slate-700 mt-0.5">{p.Description}</p>
            <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-700 space-y-0.5">
              {p.Features.slice(0, 3).map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-2 gap-6">
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 mb-1.5">Education</h2>
        <p className="text-xs font-semibold text-slate-900">Diploma in Engineering — Computer Science &amp; Technology (CST)</p>
        <p className="text-xs text-slate-600">6th Semester (Ongoing) • SSC Completed 2023</p>
      </div>
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 mb-1.5">Core Technologies</h2>
        <p className="text-xs text-slate-700 leading-relaxed">
          {TECH_STACKS.map((t) => t.language).join(" • ")}
        </p>
      </div>
    </div>
  </div>
);

export default PrintResume;
