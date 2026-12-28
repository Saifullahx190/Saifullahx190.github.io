import React, { useEffect, useRef } from "react";

const MagneticSpotlight = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(pointer: coarse)").matches ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    let x = -500;
    let y = -500;
    let tx = -500;
    let ty = -500;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 210}px, ${y - 210}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hidden md:block fixed top-0 left-0 w-[420px] h-[420px] rounded-full pointer-events-none z-0 opacity-35"
      style={{
        background:
          "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(168,85,247,0.10) 40%, transparent 72%)",
        willChange: "transform",
        transform: "translate3d(-500px, -500px, 0)",
      }}
    />
  );
};

export default MagneticSpotlight;
