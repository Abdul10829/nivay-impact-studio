// Soft synthesized UI sounds via the Web Audio API (no audio files, ~0 KB).
// Starts silent; unlocks on the first tap (required by iOS/Android), and can be muted.
type Kind = "pop" | "open" | "win";
const KEY = "nv-snd";
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function ac() {
  if (ctx) return ctx;
  const C = (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext);
  if (!C) return null;
  ctx = new C();
  master = ctx.createGain(); master.gain.value = 0.55;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5200;
  master.connect(lp).connect(ctx.destination);
  return ctx;
}

/** One soft "glass marimba" note: sine + quiet octave, fast attack, natural decay. */
function note(freq: number, at: number, dur: number, vol: number) {
  const c = ctx!, t = c.currentTime + at;
  for (const [mult, g] of [[1, 1], [2, 0.18], [3.01, 0.05]] as const) {
    const o = c.createOscillator(), e = c.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(freq * mult, t);
    e.gain.setValueAtTime(0.0001, t);
    e.gain.exponentialRampToValueAtTime(vol * g, t + 0.006);
    e.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult);
    o.connect(e).connect(master!); o.start(t); o.stop(t + dur + 0.05);
  }
}

const SOUNDS: Record<Kind, () => void> = {
  // tiny, soft tick for buttons
  pop: () => note(880, 0, 0.09, 0.08),
  // two-note lift when a sample opens
  open: () => { note(659, 0, 0.35, 0.12); note(988, 0.07, 0.45, 0.1); },
  // bright, short "done!" chime (major third + fifth) for WhatsApp / store
  win: () => { note(784, 0, 0.5, 0.13); note(988, 0.08, 0.55, 0.11); note(1175, 0.16, 0.8, 0.1); },
};

export function soundOn() { try { return localStorage.getItem(KEY) !== "0"; } catch { return true; } }
export function setSoundOn(on: boolean) { try { localStorage.setItem(KEY, on ? "1" : "0"); } catch { /* ignore */ } }
export function play(k: Kind) {
  if (!soundOn()) return;
  try {
    const c = ac(); if (!c) return;
    if (c.state !== "running") void c.resume();
    SOUNDS[k]();
  } catch { /* never break the page */ }
}
/** Global click sounds: WhatsApp/store links = win, sample previews = open, other buttons = pop. */
export function installSounds() {
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement | null;
    if (!t?.closest || t.closest("[data-nosnd]")) return;
    if (t.closest('a[href*="wa.me"], a[href*="nivay.store"]')) play("win");
    else if (t.closest("[data-snd=open]")) play("open");
    else if (t.closest("button, summary")) play("pop");
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
