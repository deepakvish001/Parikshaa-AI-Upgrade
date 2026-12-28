import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { firstLots, leastBid } from "./lots";
import type { Calls, Lot } from "./lots";

type Action =
  | { type: "bid"; lotId: string; buyer: string; rupees: number }
  | { type: "close"; lotId: string };

function counts(lot: Lot, action: Action): boolean {
  if (lot.closed) return false;
  return action.type === "close" || (action.rupees >= leastBid(lot) && action.buyer !== lot.bidder);
}

function reduce(lots: readonly Lot[], action: Action): readonly Lot[] {
  const lot = lots.find((one) => one.id === action.lotId);
  // The very same list: React sees that nothing has changed.
  if (!lot || !counts(lot, action)) return lots;
  const next: Lot = action.type === "close" ? { ...lot, closed: true } : { ...lot, price: action.rupees, bidder: action.buyer };
  return lots.map((one) => (one === lot ? next : one));
}

// Two contexts: who only sends bids does not hear about the lots.
const LotsContext = createContext<readonly Lot[] | null>(null);
const CallsContext = createContext<Calls | null>(null);

export function AuctionProvider({ children }: { children: ReactNode }) {
  const [lots, setLots] = useState(firstLots);
  const calls = useMemo<Calls>(() => ({
    bid: (lotId, buyer, rupees) => setLots(reduce(lots, { type: "bid", lotId, buyer, rupees })),
    close: (lotId) => setLots(reduce(lots, { type: "close", lotId })),
  }), []);
  return (
    <CallsContext value={calls}>
      <LotsContext value={lots}>{children}</LotsContext>
    </CallsContext>
  );
}

export function useLots(): readonly Lot[] {
  const lots = useContext(LotsContext);
  if (!lots) throw new Error("useLots needs an <AuctionProvider> around it.");
  return lots;
}

export function useCalls(): Calls {
  const calls = useContext(CallsContext);
  if (!calls) throw new Error("useCalls needs an <AuctionProvider> around it.");
  return calls;
}
