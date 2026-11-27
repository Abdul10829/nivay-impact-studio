import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { installSounds, play, setSoundOn, soundOn } from "@/lib/sound";

/** Mute button; lives inside the sticky bar so it never covers content. */
export function SoundToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => { setOn(soundOn()); return installSounds(); }, []);
  return (
    <button type="button" data-nosnd aria-pressed={on} aria-label={on ? "كتم الأصوات" : "تشغيل الأصوات"} title={on ? "كتم الأصوات" : "تشغيل الأصوات"}
      onClick={() => { const n = !on; setSoundOn(n); setOn(n); if (n) play("open"); }}
      className="grid size-12 shrink-0 place-items-center rounded-xl border bg-card text-primary">
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}
