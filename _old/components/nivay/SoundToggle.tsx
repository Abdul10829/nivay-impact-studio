import { useEffect, useState } from "react";
import { VolumeX } from "lucide-react";
import {
  installSounds,
  onMusic,
  play,
  setSoundOn,
  soundOn,
  startMusic,
  stopMusic,
} from "@/lib/sound";

/** Sound on/off for garden ambience + effects; shows a small live equalizer while the ambience plays. */
export function SoundToggle() {
  const [on, setOn] = useState(true);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setOn(soundOn());
    const off = installSounds();
    const unsub = onMusic(setPlaying);
    return () => {
      unsub();
      off();
    };
  }, []);
  const toggle = () => {
    const n = !on;
    setSoundOn(n);
    setOn(n);
    if (n) {
      play("open");
      startMusic(300);
    } else stopMusic();
  };
  return (
    <button
      type="button"
      data-nosnd
      aria-pressed={on}
      onClick={toggle}
      aria-label={on ? "إيقاف الأصوات" : "تشغيل الأصوات"}
      title={on ? "إيقاف الأصوات" : "تشغيل الأصوات"}
      className="grid size-12 shrink-0 place-items-center rounded-xl border bg-card text-primary"
    >
      {on ? (
        <span className="flex h-5 items-end gap-[3px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full bg-primary ${playing ? "nv-eq" : ""}`}
              style={{
                height: playing ? undefined : `${[40, 70, 55, 85][i]}%`,
                animationDelay: `${i * -0.22}s`,
              }}
            />
          ))}
        </span>
      ) : (
        <VolumeX className="size-5" />
      )}
    </button>
  );
}
