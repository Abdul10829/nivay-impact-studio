// Store UI sounds. Synthesized once into AudioBuffers (no files), played with Web Audio for zero delay.
// iPhone: sets the audio session to "playback" where supported so sounds are heard even with the silent switch on.
import { synth, SR, type SoundKind } from "./soundSynth";
import { synthMusicAsync, MUSIC_SR } from "./musicSynth";

const KEY = "nv-snd";
let ctx: AudioContext | null = null;
let out: GainNode | null = null;
const buffers: Partial<Record<SoundKind, AudioBuffer>> = {};

function ac(): AudioContext | null {
  if (ctx) return ctx;
  const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!C) return null;
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = "playback";
  } catch { /* older Safari */ }
  ctx = new C();
  out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(ctx.destination);
  return ctx;
}

function buffer(c: AudioContext, k: SoundKind) {
  if (!buffers[k]) {
    const data = synth(k);
    const b = c.createBuffer(1, data.length, SR);
    b.getChannelData(0).set(data);
    buffers[k] = b;
  }
  return buffers[k]!;
}

/** Must run inside a user gesture on iOS/Android; safe to call many times. */
function unlock() {
  const c = ac();
  if (!c) return;
  if (c.state !== "running") void c.resume();
  // a 1-sample silent buffer fully unlocks older iOS
  const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, SR); s.connect(c.destination); s.start(0);
}

// ---- Background welcome music (loops until muted) ----
const MUSIC_VOL = 0.32;
let music: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
let musicBuf: AudioBuffer | null = null;
let musicPrep: Promise<AudioBuffer | null> | null = null;
function prepareMusic(c: AudioContext) {
  musicPrep ??= synthMusicAsync().then((d) => { musicBuf = c.createBuffer(1, d.length, MUSIC_SR); musicBuf.getChannelData(0).set(d); return musicBuf; }).catch(() => null);
  return musicPrep;
}
const listeners = new Set<(playing: boolean) => void>();
export function onMusic(fn: (playing: boolean) => void) { listeners.add(fn); fn(!!music); return () => { listeners.delete(fn); }; }
const emit = () => listeners.forEach((fn) => fn(!!music));

export function startMusic(delay = 0) {
  if (music || !soundOn()) return;
  const c = ac(); if (!c || !out) return;
  if (c.state !== "running") void c.resume();
  const ready = prepareMusic(c);
  setTimeout(async () => {
    await ready;
    if (music || !soundOn() || !musicBuf) return;
    const src = c.createBufferSource(); src.buffer = musicBuf; src.loop = true;
    const gain = c.createGain(); gain.gain.setValueAtTime(0.0001, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(MUSIC_VOL, c.currentTime + 2.5); // gentle fade-in
    src.connect(gain).connect(out!); src.start();
    music = { src, gain }; emit();
  }, delay);
}
export function stopMusic() {
  if (!music || !ctx) return;
  const { src, gain } = music; music = null; emit();
  const t = ctx.currentTime;
  gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
  src.stop(t + 0.65);
}

export function soundOn() { try { return localStorage.getItem(KEY) !== "0"; } catch { return true; } }
export function setSoundOn(on: boolean) { try { localStorage.setItem(KEY, on ? "1" : "0"); } catch { /* ignore */ } }

export function play(k: SoundKind) {
  if (!soundOn()) return;
  try {
    const c = ac(); if (!c || !out) return;
    if (c.state !== "running") void c.resume();
    const s = c.createBufferSource(); s.buffer = buffer(c, k); s.connect(out); s.start(0);
  } catch { /* never break the page */ }
}

const WELCOME_KEY = "nv-welcomed";
/** Welcome tweet once per visit: on load if the browser allows sound, otherwise on the first tap anywhere. */
function welcome() {
  try { if (sessionStorage.getItem(WELCOME_KEY)) return false; sessionStorage.setItem(WELCOME_KEY, "1"); } catch { /* private mode */ }
  play("welcome");
  return true;
}

/** Global sounds: WhatsApp/store links = win, sample previews = open, code copy = copy, other buttons = pop. */
export function installSounds() {
  let welcomed = false, welcomedAt = 0;
  const onGesture = () => {
    unlock();
    if (!welcomed) { welcomed = true; if (soundOn() && welcome()) welcomedAt = Date.now(); }
    if (soundOn()) startMusic(welcomedAt ? 1200 : 0);
  };
  // pause the music while the tab is hidden, resume when the teacher comes back
  const onVis = () => { if (!ctx) return; if (document.hidden) void ctx.suspend(); else if (soundOn()) void ctx.resume(); };
  document.addEventListener("visibilitychange", onVis);
  // get the music ready in the background so it starts instantly on the first tap
  const prep = setTimeout(() => { try { const c = ac(); if (c) void prepareMusic(c); } catch { /* ignore */ } }, 2500);
  // Some desktop browsers allow sound without a tap: greet right away when they do.
  try {
    const c = ac();
    if (c && c.state === "running" && soundOn()) { welcomed = true; welcome(); startMusic(1200); }
  } catch { /* ignore */ }
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement | null;
    if (!t?.closest || t.closest("[data-nosnd]")) return;
    if (Date.now() - welcomedAt < 600 && !t.closest('a[href*="wa.me"], a[href*="nivay.store"]')) return; // let the welcome play alone
    if (t.closest('a[href*="wa.me"], a[href*="nivay.store"]')) play("win");
    else if (t.closest("[data-snd=copy]")) play("copy");
    else if (t.closest("[data-snd=open]")) play("open");
    else if (t.closest("button, summary, a")) play("pop");
  };
  addEventListener("touchend", onGesture, { capture: true, passive: true });
  addEventListener("pointerdown", onGesture, { capture: true, passive: true });
  document.addEventListener("click", onClick, true);
  return () => {
    removeEventListener("touchend", onGesture, true);
    removeEventListener("pointerdown", onGesture, true);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("visibilitychange", onVis);
    clearTimeout(prep);
    stopMusic();
  };
}
