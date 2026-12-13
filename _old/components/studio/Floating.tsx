import { useEffect, useState } from "react";
import { ttqTrack } from "@/lib/nivay";
import { useOffer } from "@/components/nivay/Offer";
import { WaIcon, WaLink } from "./common";

/**
 * Shows after the first screen, hides while the service cards (and bundle) are on screen
 * so it never covers them.
 */
function useStickyVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const zone = document.getElementById("services");
    let pastFirst = false;
    let overZone = false;
    const update = () => setVisible(pastFirst && !overZone);
    const onScroll = () => {
      pastFirst = window.scrollY > window.innerHeight * 0.85;
      update();
    };
    let observer: IntersectionObserver | undefined;
    if (zone && "IntersectionObserver" in window) {
      // Count the cards as "reached" once they fill the lower part of the screen,
      // so the bar disappears before it can cover a card's buttons.
      observer = new IntersectionObserver(
        ([entry]) => {
          overZone = Boolean(entry?.isIntersecting);
          update();
        },
        { rootMargin: "0px 0px -45% 0px" },
      );
      observer.observe(zone);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);
  return visible;
}

export function Floating() {
  const offer = useOffer();
  const sticky = useStickyVisible();
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    let shown = false;
    try {
      shown = window.sessionStorage.getItem("nivay-wa-bubble") === "1";
    } catch {
      /* ignore */
    }
    if (shown) return;
    const show = setTimeout(() => {
      setBubble(true);
      try {
        window.sessionStorage.setItem("nivay-wa-bubble", "1");
      } catch {
        /* ignore */
      }
    }, 8000);
    const hide = setTimeout(() => setBubble(false), 14000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const goToServices = (event: React.MouseEvent) => {
    event.preventDefault();
    ttqTrack("ClickButton", { content_name: "sticky_cta" });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("services")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none ${
          sticky ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        aria-hidden={!sticky}
      >
        <a
          href="#services"
          onClick={goToServices}
          tabIndex={sticky ? 0 : -1}
          className="mx-auto flex min-h-12 max-w-xl items-center justify-center rounded-xl bg-primary px-4 text-base font-bold text-primary-foreground shadow-elegant"
        >
          {offer ? "اطلب ملفك بخصم 20٪ ←" : "اطلب ملفك ←"}
        </a>
      </div>

      <div
        className={`fixed left-4 z-40 flex flex-row-reverse items-center gap-2 transition-[bottom] duration-300 motion-reduce:transition-none ${
          sticky
            ? "bottom-[calc(5.25rem+env(safe-area-inset-bottom))]"
            : "bottom-[calc(1rem+env(safe-area-inset-bottom))]"
        }`}
      >
        <WaLink
          place="floating"
          text="السلام عليكم، جيت من تيك توك وعندي سؤال عن خدماتكم"
          label="تواصل معنا على واتساب"
          className="nv-pulse-once grid size-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-xl ring-2 ring-white"
        >
          <WaIcon className="size-7" />
        </WaLink>
        {bubble && (
          <span
            role="status"
            className="rounded-2xl bg-navy-deep px-3 py-2 text-sm font-bold text-white shadow-xl motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95"
          >
            عندك سؤال؟ كلّمنا 👋
          </span>
        )}
      </div>
    </>
  );
}
