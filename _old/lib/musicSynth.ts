// Calm "morning garden" ambience for the page (no musical instruments, no noise/hiss):
// clean bird calls and soft water drops with quiet space between them. Synthesized in code (no files, no licensing), deterministic, seamless loop.
export const MUSIC_SR = 22050;
export const MUSIC_SECONDS = 30;
const XF = 1.5; // crossfade seconds for a seamless loop

function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

type Job = (beds: Float32Array, out: Float32Array) => void;

/** Water + breeze bed, generated over L+XF seconds so the end can crossfade into the start. */
function bedJobs(): Job[] {
  return []; // no noise bed: on phone speakers it sounds like static
}

/** Little water "plips" on the stream. */
function addPlip(out: Float32Array, at: number, f0: number, vol: number) {
  const L = out.length, st = Math.floor(at * MUSIC_SR), n = Math.floor(0.05 * MUSIC_SR);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / MUSIC_SR, f = f0 * (1 + 0.8 * (t / 0.05));
    ph += (2 * Math.PI * f) / MUSIC_SR;
    out[(st + i) % L]! += vol * Math.sin(ph) * Math.exp(-t * 70) * Math.min(1, t / 0.002);
  }
}

/** One bird note: a pitch glide with a light warble. */
function addChirp(out: Float32Array, at: number, dur: number, f0: number, f1: number, vol: number) {
  const L = out.length, st = Math.floor(at * MUSIC_SR), n = Math.floor(dur * MUSIC_SR);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / MUSIC_SR, x = t / dur;
    const f = (f0 + (f1 - f0) * Math.sin((Math.PI / 2) * x)) * (1 + 0.03 * Math.sin(2 * Math.PI * 34 * t));
    ph += (2 * Math.PI * f) / MUSIC_SR;
    out[(st + i) % L]! += vol * Math.sin(Math.PI * x) ** 1.5 * Math.sin(ph);
  }
}

// Bird phrases: [start s, type, volume]. Sparse on purpose: a calm garden, not an aviary.
const PHRASES: [number, "tweet" | "trill" | "whistle", number][] = [
  [1.5, "whistle", 0.5], [5.2, "tweet", 0.35], [8.9, "trill", 0.22], [12.4, "whistle", 0.32],
  [16.1, "tweet", 0.45], [19.7, "trill", 0.28], [23.3, "whistle", 0.4], [26.8, "tweet", 0.25],
];

function eventJobs(): Job[] {
  const jobs: Job[] = [];
  const r = rng(29);
  jobs.push((_b, out) => {
    // soft water drops in small clusters, each with a faint echo
    for (let c = 0; c < 14; c++) {
      const at = r() * MUSIC_SECONDS;
      for (let k = 0; k < 2 + Math.floor(r() * 3); k++) {
        const t = at + k * (0.18 + r() * 0.25), f = 700 + r() * 600, v = 0.1 + r() * 0.08;
        addPlip(out, t, f, v); addPlip(out, t + 0.13, f, v * 0.3);
      }
    }
  });
  for (const [at, type, v] of PHRASES) {
    jobs.push((_b, out) => {
      const echo = (fn: (o: number, g: number) => void) => { fn(0, 1); fn(0.17, 0.22); };
      if (type === "tweet") echo((o, g) => [0, 0.16, 0.3].forEach((d, i) => addChirp(out, at + o + d, 0.08, 3100 + i * 120, 4500, v * g)));
      else if (type === "trill") echo((o, g) => { for (let i = 0; i < 9; i++) addChirp(out, at + o + i * 0.055, 0.045, 4300, 3700, v * g * (1 - i * 0.06)); });
      else echo((o, g) => { addChirp(out, at + o, 0.32, 2300, 3300, v * g); addChirp(out, at + o + 0.4, 0.22, 3000, 2500, v * g * 0.8); addChirp(out, at + o + 0.7, 0.36, 2400, 3500, v * g * 0.9); });
    });
  }
  return jobs;
}

function finish(beds: Float32Array, out: Float32Array) {
  const L = out.length, X = Math.round(XF * MUSIC_SR);
  // seamless loop: crossfade the bed's extra tail into its start
  if (beds.some((x) => x !== 0)) for (let i = 0; i < L; i++) {
    let b = beds[i]!;
    if (i < X) { const a = i / X; b = b * a + beds[L + i]! * (1 - a); }
    out[i]! += b;
  }
  // sparse sound: level by peak
  let m = 0;
  for (let i = 0; i < L; i++) m = Math.max(m, Math.abs(out[i]!));
  const k = m ? 0.6 / m : 1;
  for (let i = 0; i < L; i++) out[i] = out[i]! * k;
  return out;
}

const alloc = () => {
  const L = Math.round(MUSIC_SECONDS * MUSIC_SR);
  return { beds: new Float32Array(L + Math.round(XF * MUSIC_SR)), out: new Float32Array(L) };
};

export function synthMusic(): Float32Array {
  const { beds, out } = alloc();
  for (const j of [...bedJobs(), ...eventJobs()]) j(beds, out);
  return finish(beds, out);
}

/** Same ambience, rendered in small steps so the page never freezes on phones. */
export async function synthMusicAsync(): Promise<Float32Array> {
  const { beds, out } = alloc();
  for (const j of [...bedJobs(), ...eventJobs()]) { j(beds, out); await new Promise((r) => setTimeout(r, 0)); }
  return finish(beds, out);
}
