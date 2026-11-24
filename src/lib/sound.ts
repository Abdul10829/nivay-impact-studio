// Tiny synthesized UI sounds (no audio files). Plays only after the first tap, and can be muted.
const SR = 22050;
type Note = [freq: number, delay: number, decay: number];
let cache: Record<string, HTMLAudioElement> | null = null;
let unlocked = false;
const KEY = "nv-snd";

function wav(f: Float32Array) {
  const n = f.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
  let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(f[i]!));
  const k = m ? 0.85 / m : 1;
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, f[i]! * k)) * 32767, true);
  return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
}
function bell(notes: Note[], len: number) {
  const n = Math.floor(SR * len), f = new Float32Array(n);
  for (const [fr, d, g] of notes) {
    for (let i = Math.floor(d * SR); i < n; i++) {
      const t = (i - Math.floor(d * SR)) / SR, e = Math.min(1, t / 0.01) * Math.exp(-t * g);
      f[i] = f[i]! + e * (Math.sin(2 * Math.PI * fr * t) + 0.3 * Math.sin(4 * Math.PI * fr * t) * Math.exp(-t * 8));
    }
  }
  return f;
}
function sounds() {
  if (cache) return cache;
  const mk = (f: Float32Array, vol: number) => { const a = new Audio(wav(f)); a.preload = "auto"; a.volume = vol; return a; };
  cache = {
    // soft wooden "tap" for buttons
    pop: mk(bell([[523, 0, 30], [1046, 0, 45]], 0.15), 0.3),
    // gentle page-turn chime (two notes up) when opening a sample
    open: mk(bell([[587, 0, 9], [880, 0.08, 8]], 0.6), 0.4),
    // warm success arpeggio (C-E-G-C) for WhatsApp/store
    win: mk(bell([[523, 0, 5], [659, 0.09, 5], [784, 0.18, 5], [1046, 0.28, 3.5]], 1.3), 0.45),
  };
  return cache;
}
export function soundOn() { try { return localStorage.getItem(KEY) !== "0"; } catch { return true; } }
export function setSoundOn(on: boolean) { try { localStorage.setItem(KEY, on ? "1" : "0"); } catch { /* ignore */ } }
export function play(k: "pop" | "open" | "win") {
  if (!unlocked || !soundOn()) return;
  try { const a = sounds()[k]!; a.currentTime = 0; void a.play().catch(() => {}); } catch { /* ignore */ }
}
/** Global click listener: WhatsApp/store links = win, sample previews = open, buttons = pop. */
export function installSounds() {
  const unlock = () => { unlocked = true; sounds(); };
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement | null;
    if (!t?.closest) return;
    if (t.closest('a[href*="wa.me"], a[href*="nivay.store"]')) play("win");
    else if (t.closest("[data-snd=open]")) play("open");
    else if (t.closest("button, summary, a")) play("pop");
  };
  addEventListener("pointerdown", unlock, { once: true, capture: true });
  document.addEventListener("click", onClick, true);
  return () => { removeEventListener("pointerdown", unlock, true); document.removeEventListener("click", onClick, true); };
}
