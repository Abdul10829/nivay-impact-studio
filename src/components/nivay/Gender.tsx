import { createContext, useContext, useState } from "react";
export type G = "m" | "f";
const Ctx = createContext<{ g: G; setG: (g: G) => void }>({ g: "m", setG: () => {} });
export function GenderProvider({ children }: { children: React.ReactNode }) {
  const [g, setG] = useState<G>("m");
  return <Ctx.Provider value={{ g, setG }}>{children}</Ctx.Provider>;
}
export const useGender = () => useContext(Ctx);
export const t = (g: G, m: string, f: string) => (g === "m" ? m : f);
export function GenderToggle() {
  const { g, setG } = useGender();
  return (
    <div
      className="inline-flex rounded-full bg-card/80 p-1 text-sm shadow-sm ring-1 ring-primary/15 backdrop-blur"
      role="group"
      aria-label="اختر النسخة"
    >
      {(["m", "f"] as G[]).map((k) => (
        <button
          type="button"
          key={k}
          onClick={() => setG(k)}
          aria-pressed={g === k}
          className={`rounded-full px-4 py-1.5 transition ${g === k ? "bg-primary font-bold text-primary-foreground" : "text-primary"}`}
        >
          {k === "m" ? "أنا معلم" : "أنا معلمة"}
        </button>
      ))}
    </div>
  );
}
