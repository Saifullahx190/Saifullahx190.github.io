import React, { useEffect, useRef } from "react";

const ORBIT_LABELS = [
  { text: "KOTLIN", color: "#c084fc", radius: 1.55, speed: 0.009, tilt: 0.45, phase: 0 },
  { text: "COMPOSE", color: "#34d399", radius: 1.55, speed: 0.009, tilt: 0.45, phase: Math.PI },
  { text: "REACT", color: "#38bdf8", radius: 1.82, speed: -0.007, tilt: -0.55, phase: 0.8 },
  { text: "NODE.JS", color: "#4ade80", radius: 1.82, speed: -0.007, tilt: -0.55, phase: 0.8 + Math.PI },
  { text: "WEBRTC", color: "#818cf8", radius: 1.32, speed: 0.012, tilt: 1.05, phase: 1.7 },
  { text: "AES-256", color: "#fbbf24", radius: 1.32, speed: 0.012, tilt: 1.05, phase: 1.7 + Math.PI },
];

const Hero3DCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 480;
    let H = 480;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      W = Math.max(280, Math.floor(rect?.width || 460));
      H = Math.max(280, Math.floor(rect?.height || 460));
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Build Icosahedron vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i][0] - rawVerts[j][0],
          rawVerts[i][1] - rawVerts[j][1],
          rawVerts[i][2] - rawVerts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    let rotX = 0.4;
    let rotY = 0;
    let targetVelX = 0.004;
    let targetVelY = 0.007;
    let pulse = 0;
    let t = 0;

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetVelY = nx * 0.035;
      targetVelX = ny * 0.035;
    };

    const onLeave = () => {
      targetVelX = 0.004;
      targetVelY = 0.007;
    };

    const onClick = () => {
      pulse = 1;
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("click", onClick);
    window.addEventListener("resize", resize);

    const project = (x, y, z, scale) => {
      // Rotate Y then X
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const fov = 4.2;
      const p = fov / (fov + z2);
      return {
        sx: W / 2 + x1 * scale * p,
        sy: H / 2 + y2 * scale * p,
        z: z2,
        p,
      };
    };

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      t += 1;
      rotX += targetVelX;
      rotY += targetVelY;
      pulse *= 0.93;

      const baseScale = Math.min(W, H) * 0.255 * (1 + pulse * 0.14);

      // Center core volumetric glow
      const coreGrad = ctx.createRadialGradient(W / 2, H / 2, 8, W / 2, H / 2, baseScale * 1.9);
      coreGrad.addColorStop(0, `rgba(99, 102, 241, ${0.32 + pulse * 0.25})`);
      coreGrad.addColorStop(0.5, "rgba(168, 85, 247, 0.11)");
      coreGrad.addColorStop(1, "rgba(4, 3, 12, 0)");
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, W, H);

      // Project icosahedron vertices
      const projected = rawVerts.map(([x, y, z]) => project(x, y, z, baseScale));

      // Draw glowing wireframe edges
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depthAlpha = Math.max(0.18, Math.min(0.9, 0.55 - (a.z + b.z) * 0.22));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(129, 140, 248, ${depthAlpha})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      // Draw icosahedron nodes
      for (const v of projected) {
        const alpha = Math.max(0.3, Math.min(1, 0.7 - v.z * 0.3));
        ctx.beginPath();
        ctx.arc(v.sx, v.sy, 3.2 * v.p, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.fill();
      }

      // Draw orbiting satellite tech tags in 3D space
      ORBIT_LABELS.forEach((sat) => {
        const angle = t * sat.speed + sat.phase;
        const ox = Math.cos(angle) * sat.radius;
        const oz = Math.sin(angle) * sat.radius;
        const oy = Math.sin(angle) * Math.sin(sat.tilt) * sat.radius * 0.75;
        const pos = project(ox, oy, oz, baseScale);
        const alpha = Math.max(0.28, Math.min(1, 0.75 - pos.z * 0.25));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `600 ${Math.round(11 * pos.p)}px "JetBrains Mono", monospace`;
        const padX = 8 * pos.p;
        const textW = ctx.measureText(sat.text).width;
        const boxW = textW + padX * 2;
        const boxH = 22 * pos.p;

        ctx.fillStyle = "rgba(7, 5, 24, 0.82)";
        ctx.strokeStyle = sat.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pos.sx - boxW / 2, pos.sy - boxH / 2, boxW, boxH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = sat.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(sat.text, pos.sx, pos.sy + 0.5);
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[480px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400">
        3D NEURAL CORE • MOVE CURSOR OR CLICK TO PULSE
      </div>
    </div>
  );
};

export default Hero3DCanvas;
