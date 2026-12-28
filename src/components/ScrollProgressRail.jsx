import React, { useEffect, useState } from "react";

const ScrollProgressRail = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
        rafId = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="no-print fixed top-0 left-0 right-0 h-[2.5px] z-[90] bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7] origin-left will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

export default ScrollProgressRail;
