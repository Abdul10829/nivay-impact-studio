import { useState } from "react";
import { QrCode, FileWarning } from "lucide-react";

function Before() {
  return (
    <div className="relative h-full w-full bg-muted p-6">
      {[
        ["-rotate-6", "top-6 right-6"],
        ["rotate-3", "top-20 left-8"],
        ["rotate-12", "bottom-10 right-14"],
      ].map(([r, p], i) => (
        <div key={i} className={`absolute ${p} ${r} w-36 rounded bg-card p-3 shadow`}>
          <div className="mb-2 h-2 w-3/4 bg-muted-foreground/30" />
          <div className="mb-1 h-1.5 bg-muted-foreground/20" />
          <div className="mb-1 h-1.5 w-5/6 bg-muted-foreground/20" />
          <div className="mt-2 grid grid-cols-3 gap-0.5">
            {Array.from({ length: 9 }).map((_, j) => (
              <div key={j} className="h-2 border border-muted-foreground/20" />
            ))}
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-destructive px-3 py-1 text-xs text-destructive-foreground">
        <FileWarning className="size-3" /> شواهد بلا توثيق
      </div>
    </div>
  );
}
function After() {
  return (
    <div className="h-full w-full bg-royal p-6 text-primary-foreground">
      <div className="mx-auto h-full max-w-sm rounded-xl bg-card p-4 text-card-foreground shadow-elegant">
        <div className="flex items-center justify-between border-b pb-2">
          <span className="font-display text-primary">تقرير قياس الأثر</span>
          <span className="rounded bg-gold-grad px-2 text-xs">جاهز للإشراف</span>
        </div>
        <div className="mt-2 text-[11px] text-muted-foreground">
          مدرسة ... • الفصل الدراسي الأول
        </div>
        <div className="mt-3 flex h-20 items-end gap-2">
          {[40, 55, 62, 78, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-secondary"
              style={{ height: `${h}%`, opacity: 0.5 + i * 0.12 }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-1.5 w-28 bg-muted" />
            <div className="h-1.5 w-20 bg-muted" />
          </div>
          <QrCode className="size-10 text-primary" />
        </div>
      </div>
    </div>
  );
}
export function BeforeAfter() {
  const [x, setX] = useState(50);
  return (
    <div className="rounded-3xl border bg-card p-3 shadow-elegant">
      <div className="relative h-80 overflow-hidden rounded-2xl select-none" dir="ltr">
        <After />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Before />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 w-1 bg-gold"
          style={{ left: `${x}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold px-2 py-1 text-xs font-bold text-accent-foreground">
            ⇆
          </div>
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs">قبل</span>
        <span className="absolute top-3 right-3 rounded-full bg-gold px-3 py-1 text-xs text-accent-foreground">
          بعد نيفاي
        </span>
        <input
          aria-label="مقارنة قبل وبعد"
          type="range"
          min={0}
          max={100}
          value={x}
          onChange={(e) => setX(+e.target.value)}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="grid gap-2 p-3 text-sm sm:grid-cols-2">
        <p className="text-muted-foreground">قبل: أوراق متفرقة، شواهد بدون توثيق، جداول خام.</p>
        <p>بعد: تقرير بهوية مدرستك، باركودات تفتح Drive والشواهد، رسوم بيانية جاهزة للطباعة.</p>
      </div>
    </div>
  );
}
