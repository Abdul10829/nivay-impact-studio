import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { installSounds, play, setSoundOn, soundOn } from "@/lib/sound";

export function SoundToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => { setOn(soundOn()); return installSounds(); }, []);
  return (
    <button type="button" aria-label={on ? "كتم الأصوات" : "تشغيل الأصوات"} onClick={() => { const n = !on; setSoundOn(n); setOn(n); if (n) setTimeout(() => play("pop"), 0); }}
      className="fixed bottom-24 left-3 z-50 grid size-10 place-items-center rounded-full border bg-card/90 text-primary shadow-elegant backdrop-blur">
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}
