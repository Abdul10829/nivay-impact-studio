import { describe, expect, it } from "vitest";
import { synth, SR, type SoundKind } from "./soundSynth";

const rms = (b: Float32Array) => Math.sqrt(b.reduce((s, x) => s + x * x, 0) / b.length);

describe("store sounds", () => {
  for (const k of ["pop", "open", "copy", "win", "welcome"] as SoundKind[]) {
    it(`${k} is audible, short and never clips`, () => {
      const b = synth(k);
      const peak = b.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
      expect(peak).toBeGreaterThan(0.5);
      expect(peak).toBeLessThanOrEqual(1);
      expect(rms(b)).toBeGreaterThan(0.03);
      expect(b.length / SR).toBeLessThan(1.6);
      expect(b.every(Number.isFinite)).toBe(true);
    });
  }
});

import { synthMusic, MUSIC_SR, MUSIC_SECONDS } from "./musicSynth";
describe("garden ambience loop", () => {
  it("is a 30s clean (no hiss), seamless loop", () => {
    const m = synthMusic();
    expect(m.length).toBe(Math.round(MUSIC_SECONDS * MUSIC_SR));
    const peak = m.reduce((a, x) => Math.max(a, Math.abs(x)), 0);
    const rms = Math.sqrt(m.reduce((s, x) => s + x * x, 0) / m.length);
    expect(peak).toBeCloseTo(0.6, 2);
    expect(rms).toBeGreaterThan(0.01);
    expect(rms).toBeLessThan(0.1);
    let d = 0;
    for (let i = 1; i < m.length; i++) d += Math.abs(m[i]! - m[i - 1]!);
    expect(Math.abs(m[0]! - m[m.length - 1]!)).toBeLessThan(0.05); // no click at the seam
    // mostly quiet space between sounds (no constant noise bed)
    const quiet = m.filter((x) => Math.abs(x) < 0.005).length / m.length;
    expect(quiet).toBeGreaterThan(0.4);
  });
});
