import React from "react";
import { Home, User, Cpu, FolderKanban, Mail, Terminal } from "lucide-react";
import { playClick } from "../utils/soundEngine";

const ITEMS = [
  { id: "Home", label: "Home", icon: Home },
  { id: "About", label: "About", icon: User },
  { id: "Singularity", label: "Labs", icon: Cpu },
  { id: "Portofolio", label: "Projects", icon: FolderKanban },
  { id: "Contact", label: "Contact", icon: Mail },
];

const QuickJumpDock = ({ onOpenTerminal }) => {
  const jump = (id) => {
    playClick();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="hidden lg:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1 px-2.5 py-2 rounded-full bg-[#09061d]/85 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => jump(item.id)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            title={item.label}
          >
            <Icon className="w-3.5 h-3.5 text-indigo-300" />
            <span>{item.label}</span>
          </button>
        );
      })}
      <div className="w-px h-4 bg-white/15 mx-1" />
      <button
        onClick={() => {
          playClick();
          onOpenTerminal?.();
        }}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#6366f1] to-[#a855f7] hover:opacity-95"
        title="Open SaifullahOS Terminal (Ctrl+K)"
      >
        <Terminal className="w-3.5 h-3.5" />
        <span>OS</span>
      </button>
    </div>
  );
};

export default QuickJumpDock;
