// Calm, warm background loop for the page ("welcome" music), synthesized in code (no audio files, no licensing).
// 8 bars at 84 BPM: Fmaj7 → G6 → Em7 → Am9, soft pads + gentle marimba arpeggio + round bass.
// The loop is seamless: any sound ringing past the end wraps to the start.
export const MUSIC_SR = 22050;
const BPM = 84;
const BEAT = 60 / BPM;
const BARS = 8;
export const MUSIC_SECONDS = BARS * 4 * BEAT; // ≈ 22.9 s

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

// two bars per chord; notes as MIDI numbers
const CHORDS: { root: number; pad: number[]; arp: number[] }[] = [
  { root: 41, pad: [53, 57, 60, 64], arp: [65, 69, 72, 76, 72, 69] }, // Fmaj7
  { root: 43, pad: [55, 59, 62, 64], arp: [67, 71, 74, 76, 74, 71] }, // G6
  { root: 40, pad: [52, 55, 59, 62], arp: [64, 67, 71, 74, 71, 67] }, // Em7
  { root: 45, pad: [52, 55, 59, 60], arp: [69, 72, 76, 71, 76, 72] }, // Am9 (A–C–E–B)
];

function add(buf: Float32Array, at: number, dur: number, f: number, vol: number, kind: "pad" | "pluck" | "bass") {
  const len = buf.length, start = Math.floor(at * MUSIC_SR), n = Math.floor(dur * MUSIC_SR);
  const w = 2 * Math.PI * f / MUSIC_SR;
  for (let i = 0; i < n; i++) {
    const t = i / MUSIC_SR;
    let env: number, s: number;
    if (kind === "pad") {
      env = Math.min(1, t / 0.9) * Math.min(1, (dur - t) / 0.9); // slow swell in and out
      s = Math.sin(w * i) + 0.6 * Math.sin(w * 1.004 * i) + 0.15 * Math.sin(2 * w * i); // gentle chorus
    } else if (kind === "bass") {
      env = Math.min(1, t / 0.02) * Math.exp(-t * 2.2);
      s = Math.sin(w * i) + 0.2 * Math.sin(2 * w * i);
    } else {
      env = Math.min(1, t / 0.004) * Math.exp(-t * 5);
      s = Math.sin(w * i) + 0.25 * Math.sin(2.76 * w * i) * Math.exp(-t * 14) + 0.08 * Math.sin(5.4 * w * i) * Math.exp(-t * 25);
    }
    buf[(start + i) % len]! += vol * env * s;
  }
}

type Ev = [at: number, dur: number, f: number, vol: number, kind: "pad" | "pluck" | "bass"];
function events(): Ev[] {
  const ev: Ev[] = [];
  CHORDS.forEach((c, ci) => {
    const t0 = ci * 2 * 4 * BEAT, span = 2 * 4 * BEAT;
    for (const m of c.pad) ev.push([t0, span + 0.8, hz(m), 0.05, "pad"]);
    for (let bar = 0; bar < 2; bar++) {
      const b0 = t0 + bar * 4 * BEAT;
      ev.push([b0, 1.6, hz(c.root), 0.22, "bass"], [b0 + 2 * BEAT, 1.4, hz(c.root + 7), 0.12, "bass"]);
      [0, 1, 2, 3, 5, 6].forEach((e, k) => ev.push([b0 + (e * BEAT) / 2, 1.2, hz(c.arp[(k + bar * 2) % c.arp.length]!), k === 0 ? 0.11 : 0.075, "pluck"]));
    }
  });
  ev.push([0.02, 1.5, hz(84), 0.04, "pluck"], [4 * 4 * BEAT + 0.02, 1.5, hz(83), 0.04, "pluck"]);
  return ev;
}
function finish(buf: Float32Array) {
  let m = 0;
  for (let i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i]!));
  const k = m ? 0.6 / m : 1;
  for (let i = 0; i < buf.length; i++) buf[i] = buf[i]! * k;
  return buf;
}
const newBuf = () => new Float32Array(Math.round(MUSIC_SECONDS * MUSIC_SR));

export function synthMusic(): Float32Array {
  const buf = newBuf();
  for (const e of events()) add(buf, ...e);
  return finish(buf);
}

/** Same loop, rendered a few notes at a time so the page never freezes on phones. */
export async function synthMusicAsync(): Promise<Float32Array> {
  const buf = newBuf();
  const ev = events();
  for (let i = 0; i < ev.length; i++) {
    add(buf, ...ev[i]!);
    if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0));
  }
  return finish(buf);
}
