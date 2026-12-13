import { createContext, useContext, useEffect, useState } from "react";
import { isOfferActive, OFFER_END } from "@/lib/nivay";

// Start from the value the server rendered (no hydration mismatch), then follow the visitor's clock
// so the offer disappears by itself at OFFER_END without a redeploy.
const Ctx = createContext<boolean>(true);
export function OfferProvider({
  initial,
  children,
}: {
  initial: boolean;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(initial);
  useEffect(() => {
    setActive(isOfferActive());
    const ms = OFFER_END.getTime() - Date.now();
    if (ms <= 0 || ms > 2_000_000_000) return;
    const id = setTimeout(() => setActive(false), ms + 1000);
    return () => clearTimeout(id);
  }, []);
  return <Ctx.Provider value={active}>{children}</Ctx.Provider>;
}
export const useOffer = () => useContext(Ctx);
