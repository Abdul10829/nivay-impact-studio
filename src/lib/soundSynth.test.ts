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
