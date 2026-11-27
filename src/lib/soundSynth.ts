// Pure sound synthesis (no DOM) so it can be unit-tested and rendered to WAV previews.
// Designed for phone speakers: energy sits in 700–3500 Hz, short and clear, never harsh.
export type SoundKind = "pop" | "open" | "win" | "copy" | "welcome";
export const SR = 44100;

type Tone = { f: number; at: number; dur: number; vol: number; bell?: boolean };

/** Marimba/glass-bell tone: fundamental + inharmonic partials with fast decays. */
function addTone(buf: Float32Array, { f, at, dur, vol, bell = true }: Tone) {
  const start = Math.floor(at * SR), n = Math.min(buf.length - start, Math.floor(dur * SR));
  const partials: [number, number, number][] = bell
    ? [[1, 1, 1], [2.76, 0.32, 2.2], [5.4, 0.12, 4.5], [2, 0.18, 1.4]] // ratio, gain, decay multiplier
    : [[1, 1, 1], [2, 0.25, 1.6]];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.004);
    let s = 0;
    for (const [r, g, dm] of partials) s += g * Math.sin(2 * Math.PI * f * r * t) * Math.exp((-t * dm * 6) / dur);
    buf[start + i]! += vol * attack * s;
  }
}

/** Short soft click (filtered noise burst + pitched blip) — the "button" feel. */
function addTick(buf: Float32Array, at: number, vol: number) {
  const start = Math.floor(at * SR), n = Math.floor(0.05 * SR);
  let lp = 0, seed = 7;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    seed = (seed * 16807) % 2147483647;
    const noise = seed / 1073741823.5 - 1;
    lp += 0.35 * (noise - lp);
    const f = 1500 - 700 * Math.min(1, t / 0.03); // quick downward blip
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 90);
    buf[start + i]! += vol * env * (0.55 * Math.sin(2 * Math.PI * f * t) + 0.35 * lp);
  }
}

/** Songbird chirp: fast pitch glide with a little warble, like a small bird's "tweet". */
function addChirp(buf: Float32Array, at: number, dur: number, f0: number, f1: number, vol: number) {
  const start = Math.floor(at * SR), n = Math.min(buf.length - start, Math.floor(dur * SR));
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR, x = t / dur;
    const glide = f0 + (f1 - f0) * Math.sin((Math.PI / 2) * x); // eased sweep
    const f = glide * (1 + 0.035 * Math.sin(2 * Math.PI * 38 * t)); // warble
    phase += (2 * Math.PI * f) / SR;
    const env = Math.sin(Math.PI * Math.min(1, x)) ** 1.6;
    buf[start + i]! += vol * env * (Math.sin(phase) + 0.12 * Math.sin(2 * phase));
  }
}

function normalize(buf: Float32Array, peak: number) {
  let m = 0;
  for (let i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i]!));
  const k = m ? peak / m : 1;
  for (let i = 0; i < buf.length; i++) buf[i] = Math.tanh(buf[i]! * k * 1.15) / Math.tanh(1.15); // gentle soft-clip = louder on phones
  return buf;
}

export function synth(kind: SoundKind): Float32Array {
  switch (kind) {
    case "pop": { // tap on any button
      const b = new Float32Array(Math.floor(0.12 * SR));
      addTick(b, 0, 1); addTone(b, { f: 1318.5, at: 0.004, dur: 0.1, vol: 0.35 });
      return normalize(b, 0.55);
    }
    case "open": { // opening a sample: two rising glass notes
      const b = new Float32Array(Math.floor(0.55 * SR));
      addTone(b, { f: 987.8, at: 0, dur: 0.4, vol: 0.8 }); addTone(b, { f: 1480, at: 0.075, dur: 0.45, vol: 0.7 });
      return normalize(b, 0.7);
    }
    case "copy": { // discount code copied: quick sparkle
      const b = new Float32Array(Math.floor(0.4 * SR));
      [1568, 2093, 2637].forEach((f, i) => addTone(b, { f, at: i * 0.045, dur: 0.3, vol: 0.7 - i * 0.1 }));
      return normalize(b, 0.7);
    }
    case "welcome": { // site welcome: soft two-note greeting, then a little bird "tweet-tweet-tweeee"
      const b = new Float32Array(Math.floor(1.5 * SR));
      addTone(b, { f: 1046.5, at: 0, dur: 0.6, vol: 0.45 });
      addTone(b, { f: 1568, at: 0.12, dur: 0.75, vol: 0.4 });
      addChirp(b, 0.5, 0.075, 2900, 4300, 0.55);
      addChirp(b, 0.62, 0.075, 3000, 4400, 0.5);
      addChirp(b, 0.78, 0.2, 4600, 3100, 0.6);
      addChirp(b, 1.05, 0.09, 3300, 4800, 0.35);
      return normalize(b, 0.7);
    }
    case "win": { // WhatsApp / store: bright "order placed" chime (G5 · C6 · E6 · G6)
      const b = new Float32Array(Math.floor(1.1 * SR));
      [[783.99, 0], [1046.5, 0.085], [1318.5, 0.17], [1568, 0.26]].forEach(([f, at], i) =>
        addTone(b, { f: f!, at: at!, dur: i === 3 ? 0.8 : 0.45, vol: i === 3 ? 0.9 : 0.75 }));
      return normalize(b, 0.82);
    }
  }
}
