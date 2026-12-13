import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { WorkSample } from "@/components/nivay/sample-types";
import { SAMPLE_LIST } from "./sample-links";
import { SectionTitle } from "./common";

const THEMES = [
  "from-primary to-emerald-950",
  "from-secondary to-slate-950",
  "from-emerald-700 to-sky-900",
];

function Cover({ sample, index }: { sample: WorkSample; index: number }) {
  return (
    <Link
      to="/samples/$id"
      params={{ id: sample.id }}
      aria-label={`افتح النموذج: ${sample.title}`}
      className="group flex flex-col text-right"
    >
      <span
        className={`relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${THEMES[index % 3]} p-3 text-white shadow-sm transition group-active:scale-[.98]`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-8 size-24 rounded-full border border-white/20"
        />
        <span className="relative text-[10px] font-bold text-white/80">{sample.category}</span>
        <span className="relative font-display text-sm font-bold leading-6">{sample.title}</span>
        <span className="relative text-[10px] text-white/75">نموذج توضيحي ←</span>
      </span>
    </Link>
  );
}

export function Samples() {
  const [all, setAll] = useState(false);
  const shown = all ? SAMPLE_LIST : SAMPLE_LIST.slice(0, 3);
  return (
    <section id="samples" className="scroll-mt-20" aria-labelledby="samples-title">
      <SectionTitle sub="نماذج توضيحية ببيانات افتراضية، اضغط على أي نموذج وشوفه كامل.">
        <span id="samples-title">نماذج من أعمالنا</span>
      </SectionTitle>
      <div className="grid grid-cols-3 gap-2.5">
        {shown.map((sample, index) => (
          <Cover key={sample.id} sample={sample} index={index} />
        ))}
      </div>
      {!all && SAMPLE_LIST.length > 3 && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="mt-3 min-h-11 w-full text-sm font-bold text-primary underline underline-offset-4"
        >
          عرض كل النماذج ({SAMPLE_LIST.length})
        </button>
      )}
    </section>
  );
}
