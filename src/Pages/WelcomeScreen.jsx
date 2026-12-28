import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const WelcomeScreen = ({ onLoadingComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadingComplete?.();
    }, 450);
    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      onClick={() => onLoadingComplete?.()}
      className="fixed inset-0 z-[120] bg-[#04030c] flex items-center justify-center cursor-pointer select-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="text-center space-y-3 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-mono">
          <Globe className="w-3.5 h-3.5" />
          {PROFILE.siteDomain}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-400 bg-clip-text text-transparent">
          {PROFILE.name}
        </h1>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;
