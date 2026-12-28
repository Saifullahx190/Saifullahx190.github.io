let audioCtx = null;
let soundEnabled = false;

export const isSoundEnabled = () => soundEnabled;

export const toggleSound = () => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    playTone(580, 0.08, "sine", 0.055);
    setTimeout(() => playTone(880, 0.1, "sine", 0.045), 60);
  }
  return soundEnabled;
};

export const playTone = (freq = 520, duration = 0.06, type = "sine", volume = 0.04) => {
  if (!soundEnabled || typeof window === "undefined") return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio context autoplay restrictions
  }
};

export const playClick = () => playTone(640, 0.045, "triangle", 0.032);
export const playHover = () => playTone(420, 0.03, "sine", 0.016);
export const playKeyTick = () => playTone(760, 0.02, "square", 0.012);
export const playPulse = () => {
  playTone(320, 0.12, "sine", 0.038);
  setTimeout(() => playTone(640, 0.14, "triangle", 0.028), 50);
};
export const playSyncChime = () => {
  playTone(523.25, 0.07, "sine", 0.03);
  setTimeout(() => playTone(783.99, 0.09, "sine", 0.025), 55);
};
export const playFailover = () => {
  playTone(220, 0.11, "sawtooth", 0.025);
  setTimeout(() => playTone(440, 0.12, "triangle", 0.028), 90);
};
