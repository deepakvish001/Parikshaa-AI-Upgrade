import { createContext, useContext, useMemo, useReducer } from "react";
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
  return lots.map((lot) => {
    if (lot.id !== action.lotId || !counts(lot, action)) return lot;
    return action.type === "close" ? { ...lot, closed: true } : { ...lot, price: action.rupees, bidder: action.buyer };
  });
}

// Two contexts: who only sends bids does not hear about the lots.
const LotsContext = createContext<readonly Lot[] | null>(null);
const CallsContext = createContext<Calls | null>(null);

export function AuctionProvider({ children }: { children: ReactNode }) {
  const [lots, send] = useReducer(reduce, firstLots);
  const calls = useMemo<Calls>(() => ({
    bid: (lotId, buyer, rupees) => send({ type: "bid", lotId, buyer, rupees }),
    close: (lotId) => send({ type: "close", lotId }),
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
