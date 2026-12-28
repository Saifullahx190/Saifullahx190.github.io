// Off-main-thread Kubernetes-inspired telemetry & autoscaling simulator
let replicas = 2;
let trafficSpike = false;
let zeroSignal = false;
let tick = 0;

self.onmessage = (e) => {
  const { type, payload } = e.data || {};
  if (type === "SET_SPIKE") {
    trafficSpike = Boolean(payload);
    if (trafficSpike && replicas < 5) replicas = 5;
    if (!trafficSpike && replicas > 3) replicas = 2;
  } else if (type === "SET_REPLICAS") {
    replicas = Math.max(1, Math.min(8, Number(payload) || 2));
  } else if (type === "SET_ZERO_SIGNAL") {
    zeroSignal = Boolean(payload);
  }
};

setInterval(() => {
  tick++;
  const baseRps = zeroSignal ? 0 : trafficSpike ? 1480 : 320;
  const jitter = zeroSignal ? 0 : Math.floor((Math.sin(tick * 0.9) + Math.random()) * (trafficSpike ? 140 : 35));
  const rps = Math.max(0, baseRps + jitter);
  const latencyMs = zeroSignal
    ? 0
    : Math.max(8, Math.round((trafficSpike ? 42 : 18) / Math.sqrt(replicas) + Math.random() * 6));
  const cpuPct = zeroSignal
    ? 4
    : Math.min(96, Math.max(11, Math.round((rps / (replicas * 260)) * 48 + Math.random() * 8)));

  self.postMessage({
    rps,
    latencyMs,
    cpuPct,
    replicas,
    trafficSpike,
    zeroSignal,
  });
}, 900);
