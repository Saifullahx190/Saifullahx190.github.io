import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, isSupabaseConfigured } from "../supabase";
import { PROJECTS, CERTIFICATES, TECH_STACKS } from "../data/portfolioData";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes } from "lucide-react";
import { playClick } from "../utils/soundEngine";

const TABS = [
  { id: 0, label: "Projects", icon: Code },
  { id: 1, label: "Certificates", icon: Award },
  { id: 2, label: "Tech Stack", icon: Boxes },
];

export default function FullWidthTabs() {
  const [value, setValue] = useState(0);
  const [projects, setProjects] = useState(PROJECTS);
  const [certificates, setCertificates] = useState(CERTIFICATES);

  const fetchData = useCallback(async () => {
    localStorage.setItem("projects", JSON.stringify(PROJECTS));
    localStorage.setItem("certificates", JSON.stringify(CERTIFICATES));
    window.dispatchEvent(new Event("portfolioDataUpdated"));

    if (!isSupabaseConfigured || !supabase) return;
    try {
      const [pRes, cRes] = await Promise.all([
        supabase.from("projects").select("*").order("id", { ascending: false }),
        supabase.from("certificates").select("*").order("id", { ascending: false }),
      ]);
      if (!pRes.error && pRes.data?.length) {
        setProjects(pRes.data);
        localStorage.setItem("projects", JSON.stringify(pRes.data));
      }
      if (!cRes.error && cRes.data?.length) {
        setCertificates(cRes.data);
        localStorage.setItem("certificates", JSON.stringify(cRes.data));
      }
      window.dispatchEvent(new Event("portfolioDataUpdated"));
    } catch {
      // Static local data already active
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="no-print md:px-[10%] px-[5%] w-full py-12 bg-transparent overflow-hidden" id="Portofolio">
      <div className="text-center pb-10">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
          Portfolio Showcase
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Explore my Android applications, live web platforms, and core technical stack.
        </p>
      </div>

      {/* Zero-Bloat Native Tailwind + Framer Motion Tabs */}
      <div className="max-w-3xl mx-auto mb-10 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl grid grid-cols-3 gap-1.5">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = value === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                playClick();
                setValue(t.id);
              }}
              className={`relative py-3.5 px-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                active ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="portfolio-tab-pill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6366f1]/30 to-[#a855f7]/30 border border-indigo-400/40"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="relative w-4 h-4" />
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {value === 0 && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6"
          >
            {projects.map((project, index) => (
              <CardProject
                key={project.id || index}
                Img={project.Img}
                Title={project.Title}
                Description={project.Description}
                Link={project.Link}
                id={project.id}
              />
            ))}
          </motion.div>
        )}

        {value === 1 && (
          <motion.div
            key="certificates"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {certificates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {certificates.map((c, idx) => (
                  <Certificate key={c.id || idx} ImgSertif={c.Img} />
                ))}
              </div>
            ) : (
              <div className="w-full max-w-xl mx-auto text-center py-12 px-6 rounded-2xl bg-white/5 border border-white/10">
                <Award className="w-12 h-12 text-purple-400 mx-auto mb-3 opacity-80" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  Certificates &amp; Credentials
                </h3>
                <p className="text-sm text-slate-400">
                  Currently pursuing a Diploma in Engineering in Computer Science &amp; Technology (6th Semester). Certificate uploads will be added here soon.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {value === 2 && (
          <motion.div
            key="techstack"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5"
          >
            {TECH_STACKS.map((stack, index) => (
              <TechStackIcon key={index} TechStackIcon={stack.icon} Language={stack.language} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
