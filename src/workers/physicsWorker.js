let canvas = null;
let ctx = null;
let w = 640;
let h = 240;
let particles = [];
let running = false;
let pointer = { x: 320, y: 120, active: false };

const initParticles = (count = 120) => {
  particles = Array.from({ length: count }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 0.5 + 0.5) * w,
    y: (Math.cos(i * 78.233) * 0.5 + 0.5) * h,
    vx: ((i % 7) - 3) * 0.45,
    vy: ((i % 5) - 2) * 0.45,
    r: 1.5 + (i % 3) * 0.8,
    hue: 200 + (i % 90),
  }));
};

const step = () => {
  if (!running || !ctx) return;
  ctx.fillStyle = "rgba(5, 3, 20, 0.24)";
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (pointer.active) {
      const dx = pointer.x - p.x;
      const dy = pointer.y - p.y;
      const d2 = dx * dx + dy * dy + 120;
      const force = Math.min(0.45, 90 / d2);
      p.vx += dx * force * 0.015;
      p.vy += dy * force * 0.015;
    }
    p.vx *= 0.992;
    p.vy *= 0.992;
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;
    p.x = Math.max(0, Math.min(w, p.x));
    p.y = Math.max(0, Math.min(h, p.y));

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${p.hue}, 90%, 68%)`;
    ctx.fill();
  }

  // Draw crisp proximity filaments
  ctx.lineWidth = 0.6;
  for (let i = 0; i < particles.length; i += 2) {
    const a = particles[i];
    for (let j = i + 1; j < Math.min(i + 10, particles.length); j++) {
      const b = particles[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 68) {
        ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 68) * 0.35})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(step);
};

self.onmessage = (e) => {
  const { type, canvas: offscreen, width, height, x, y, active } = e.data || {};
  if (type === "INIT" && offscreen) {
    canvas = offscreen;
    w = width || 640;
    h = height || 240;
    canvas.width = w;
    canvas.height = h;
    ctx = canvas.getContext("2d");
    initParticles(120);
    running = true;
    requestAnimationFrame(step);
  } else if (type === "POINTER") {
    pointer = { x, y, active };
  } else if (type === "PULSE") {
    for (const p of particles) {
      p.vx += (Math.random() - 0.5) * 6;
      p.vy += (Math.random() - 0.5) * 6;
    }
  } else if (type === "STOP") {
    running = false;
  }
};
