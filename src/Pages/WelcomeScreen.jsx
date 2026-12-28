import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, Github, Globe, User } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const TypewriterEffect = ({ text }) => {
  const [displayText, setDisplayText] = useState("");
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= text.length) {
        setDisplayText(text.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 85);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const WelcomeScreen = ({ onLoadingComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadingComplete?.();
    }, 2600);
    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      onClick={() => onLoadingComplete?.()}
      className="fixed inset-0 z-[120] bg-[#04030c] flex items-center justify-center px-4 cursor-pointer select-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: "blur(8px)" }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 blur-3xl animate-pulse" />
      <div className="relative w-full max-w-4xl mx-auto text-center">
        <div className="flex justify-center gap-5 sm:gap-8 mb-8">
          {[Code2, User, Github].map((Icon, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.14, duration: 0.45 }}
              className="relative p-3 sm:p-4 bg-black/50 backdrop-blur-md rounded-full border border-indigo-400/30 shadow-[0_0_25px_rgba(99,102,241,0.35)]"
            >
              <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </motion.div>
          ))}
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold space-y-2 mb-8"
        >
          <div className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            Welcome To My
          </div>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Portfolio Website
          </div>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.45 }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-lg sm:text-xl font-mono text-indigo-300"
        >
          <Globe className="w-5 h-5 text-indigo-400" />
          <TypewriterEffect text={PROFILE.siteDomain} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;
