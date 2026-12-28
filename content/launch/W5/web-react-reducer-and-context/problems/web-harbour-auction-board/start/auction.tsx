import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { firstLots } from "./lots";
import type { Calls, Lot } from "./lots";

interface Auction extends Calls {
  lots: readonly Lot[];
}

const AuctionContext = createContext<Auction | null>(null);

export function AuctionProvider({ children }: { children: ReactNode }) {
  const [lots, setLots] = useState(firstLots);

  // Takes every bid, and each click draws every part of the page.
  const bid: Calls["bid"] = (lotId, buyer, rupees) =>
    setLots(lots.map((lot) => (lot.id === lotId ? { ...lot, price: rupees, bidder: buyer } : lot)));
  const close: Calls["close"] = (lotId) =>
    setLots(lots.map((lot) => (lot.id === lotId ? { ...lot, closed: true } : lot)));

  return <AuctionContext value={{ lots, bid, close }}>{children}</AuctionContext>;
}

function useAuction(): Auction {
  const auction = useContext(AuctionContext);
  if (!auction) throw new Error("This part needs an <AuctionProvider> around it.");
  return auction;
}

export function useLots(): readonly Lot[] {
  return useAuction().lots;
}

export function useCalls(): Calls {
  return useAuction();
}
