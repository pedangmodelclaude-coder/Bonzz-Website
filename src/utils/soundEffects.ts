const SOUND_STORAGE_KEY = 'bonzz_website_sound_enabled';

let audioCtx: AudioContext | null = null;
let lastHoverTime = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay resume rejection until a user gesture occurs
    });
  }

  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (stored === null) return true;
    return stored === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage restriction errors
  }
}

function playTone(
  frequency: number,
  duration: number,
  options: {
    type?: OscillatorType;
    volume?: number;
    endFrequency?: number;
    delay?: number;
  } = {}
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const schedule = () => {
    if (ctx.state !== 'running') return;
    const { type = 'sine', volume = 0.06, endFrequency, delay = 0 } = options;
    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    if (endFrequency !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFrequency),
        startTime + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  };

  if (ctx.state === 'suspended') {
    ctx.resume().then(schedule).catch(() => {});
  } else {
    schedule();
  }
}

export function playHover(): void {
  if (!isSoundEnabled()) return;
  const now = performance.now();
  if (now - lastHoverTime < 85) return;
  lastHoverTime = now;
  playTone(760, 0.045, { type: 'sine', volume: 0.022, endFrequency: 900 });
}

export function playClick(): void {
  if (!isSoundEnabled()) return;
  playTone(540, 0.075, { type: 'triangle', volume: 0.055, endFrequency: 390 });
  playTone(880, 0.06, { type: 'sine', volume: 0.03, endFrequency: 1080, delay: 0.01 });
}

export function playTabSwitch(): void {
  if (!isSoundEnabled()) return;
  playTone(523.25, 0.09, { type: 'sine', volume: 0.05, endFrequency: 587.33 });
  playTone(659.25, 0.12, { type: 'sine', volume: 0.055, endFrequency: 783.99, delay: 0.055 });
}

export function playToggle(opening: boolean): void {
  if (!isSoundEnabled()) return;
  if (opening) {
    playTone(440, 0.09, { type: 'sine', volume: 0.045, endFrequency: 660 });
  } else {
    playTone(600, 0.085, { type: 'sine', volume: 0.04, endFrequency: 380 });
  }
}

export function playSuccess(): void {
  if (!isSoundEnabled()) return;
  playTone(523.25, 0.14, { type: 'sine', volume: 0.06, delay: 0 });
  playTone(659.25, 0.14, { type: 'sine', volume: 0.06, delay: 0.08 });
  playTone(783.99, 0.24, { type: 'sine', volume: 0.065, delay: 0.16 });
}

export function playError(): void {
  if (!isSoundEnabled()) return;
  playTone(260, 0.09, { type: 'triangle', volume: 0.05, endFrequency: 210, delay: 0 });
  playTone(210, 0.12, { type: 'triangle', volume: 0.05, endFrequency: 170, delay: 0.1 });
}

export function playClear(): void {
  if (!isSoundEnabled()) return;
  playTone(480, 0.08, { type: 'sine', volume: 0.045, endFrequency: 310 });
}

export function playSoundToggleOn(): void {
  // Force resume inside the click gesture and play a friendly confirmation note
  const ctx = getAudioContext();
  if (!ctx) return;
  const playChime = () => {
    playTone(587.33, 0.09, { type: 'sine', volume: 0.055, delay: 0 });
    playTone(880, 0.16, { type: 'sine', volume: 0.06, delay: 0.065 });
  };
  if (ctx.state === 'suspended') {
    ctx.resume().then(playChime).catch(() => {});
  } else {
    playChime();
  }
}
