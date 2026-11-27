// Calm "morning garden" ambience for the page (no musical instruments): a gentle stream, a soft breeze,
// and a few distant birds. Synthesized in code (no files, no licensing), deterministic, seamless loop.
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
  const jobs: Job[] = [];
  const CH = MUSIC_SR * 3; // 3 s chunks keep each step tiny on phones
  const r = rng(11);
  let lp1 = 0, lp2 = 0, hp = 0, bz = 0;
  const total = Math.round((MUSIC_SECONDS + XF) * MUSIC_SR);
  for (let s0 = 0; s0 < total; s0 += CH) {
    jobs.push((beds) => {
      for (let i = s0; i < Math.min(total, s0 + CH); i++) {
        const t = i / MUSIC_SR, w = r() * 2 - 1;
        // stream: band-limited noise ~150–1800 Hz with a slow "babble"
        lp1 += 0.2 * (w - lp1); lp2 += 0.2 * (lp1 - lp2); hp += 0.035 * (lp2 - hp);
        const babble = 0.65 + 0.2 * Math.sin(2 * Math.PI * 0.31 * t) + 0.15 * Math.sin(2 * Math.PI * 0.73 * t + 1);
        // breeze: low rumble that swells slowly
        bz += 0.03 * (w - bz);
        const swell = 0.35 + 0.65 * Math.sin(Math.PI * ((t / 15) % 1)) ** 2;
        beds[i] = (lp2 - hp) * 1.4 * babble + bz * 2 * swell;
      }
    });
  }
  return jobs;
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
  [2.2, "whistle", 0.32], [6.8, "tweet", 0.22], [11.5, "trill", 0.14],
  [15.9, "whistle", 0.2], [19.4, "tweet", 0.3], [24.6, "trill", 0.18], [27.8, "tweet", 0.15],
];

function eventJobs(): Job[] {
  const jobs: Job[] = [];
  const r = rng(29);
  jobs.push((_b, out) => {
    for (let k = 0; k < 130; k++) addPlip(out, r() * MUSIC_SECONDS, 450 + r() * 800, 0.04 + r() * 0.06);
  });
  for (const [at, type, v] of PHRASES) {
    jobs.push((_b, out) => {
      if (type === "tweet") [0, 0.16, 0.3].forEach((d, i) => addChirp(out, at + d, 0.08, 3100 + i * 120, 4500, v));
      else if (type === "trill") for (let i = 0; i < 9; i++) addChirp(out, at + i * 0.055, 0.045, 4300, 3700, v * (1 - i * 0.06));
      else { addChirp(out, at, 0.32, 2300, 3300, v); addChirp(out, at + 0.4, 0.22, 3000, 2500, v * 0.8); addChirp(out, at + 0.7, 0.36, 2400, 3500, v * 0.9); }
    });
  }
  return jobs;
}

function finish(beds: Float32Array, out: Float32Array) {
  const L = out.length, X = Math.round(XF * MUSIC_SR);
  // seamless loop: crossfade the bed's extra tail into its start
  for (let i = 0; i < L; i++) {
    let b = beds[i]!;
    if (i < X) { const a = i / X; b = b * a + beds[L + i]! * (1 - a); }
    out[i]! += b;
  }
  // level by loudness (RMS), then soft-limit
  let sq = 0;
  for (let i = 0; i < L; i++) sq += out[i]! * out[i]!;
  const k = 0.09 / Math.sqrt(sq / L || 1);
  for (let i = 0; i < L; i++) out[i] = Math.tanh(out[i]! * k * 1.3) / 1.3;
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
