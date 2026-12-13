import { useState } from "react";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { ttqTrack } from "@/lib/nivay";
import { DELIVERABLES, RECEIVE_ORDER, type DeliverableId } from "@/lib/deliverables";
import { btnPrimary, card, Price, StoreLink } from "./common";

/** «وش تستلم؟»: one picture, short points and the delivery time, one service at a time. */
export function Receive() {
  const [active, setActive] = useState<DeliverableId>("impact");
  const item = DELIVERABLES[active];
  return (
    <div>
      <div
        role="group"
        aria-label="اختر الخدمة"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {RECEIVE_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === active}
            onClick={() => {
              setActive(id);
              ttqTrack("ClickButton", { content_name: `receive_${id}` });
            }}
            className={`min-h-11 shrink-0 rounded-full border-2 px-4 text-sm font-bold transition-colors ${
              id === active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary"
            }`}
          >
            {DELIVERABLES[id].tab}
          </button>
        ))}
      </div>
      <div className={`${card} mt-2 grid gap-5 md:grid-cols-[20rem_1fr] md:items-center md:gap-8`}>
        <img
          key={item.image}
          src={item.image}
          alt={`صورة توضيحية: ${item.name}`}
          width="1000"
          height="1000"
          loading="lazy"
          decoding="async"
          className="aspect-square w-full rounded-2xl bg-muted object-cover motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300"
        />
        <div aria-live="polite">
          <h3 className="font-display text-xl font-bold leading-8 text-foreground">{item.name}</h3>
          <p className="mt-3 text-sm font-bold text-primary">وش تستلم؟</p>
          <ul className="mt-2 grid gap-1.5">
            {item.gets.map((line) => (
              <li key={line} className="flex gap-2 text-sm leading-7 text-foreground">
                <CheckCircle2 className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-3 flex gap-2 text-sm font-semibold leading-7 text-muted-foreground">
            <Clock className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>التسليم: {item.delivery}</span>
          </p>
          <div className="mt-4">
            <Price price={item.price} size="md" />
          </div>
          <StoreLink service={item} utm={`receive_${item.id}`} className={`${btnPrimary} mt-3`}>
            اطلبه الحين <ArrowLeft className="size-4" aria-hidden="true" />
          </StoreLink>
        </div>
      </div>
    </div>
  );
}
