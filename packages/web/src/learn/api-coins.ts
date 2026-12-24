import type { TextLanguage } from "@parikshaa/core/browser";
import type { UseQueryResult } from "@tanstack/react-query";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";
import { useTextLang } from "./text-lang.ts";

/** What coins buy, and what they were for: its calls and hooks, with the lazy page that reads them. Each call is a route of docs/openapi.json. */
export interface CoinItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly kind: "plus" | "coupon" | "digital" | "physical";
  readonly plusDays: number;
  readonly couponPercent: number;
  readonly perMonth: number | null;
  readonly priceCoins: number;
  readonly soldOut: boolean;
  readonly left: number | null;
  readonly bought: number;
  readonly perLearner: number;
}
export interface CoinOrder {
  readonly id: string;
  readonly title: string;
  readonly priceCoins: number;
  readonly status: "placed" | "fulfilled" | "cancelled";
  readonly note: string;
  readonly courier: string | null;
  readonly tracking: string | null;
  readonly createdAt: string;
  readonly closedAt: string | null;
}
export interface CoinStore {
  readonly balance: number;
  /** A new account buys from this moment; null when it may now. */
  readonly opensAt: string | null;
  readonly textLanguages: readonly TextLanguage[];
  readonly items: readonly CoinItem[];
  readonly orders: readonly CoinOrder[];
}
export interface CoinHistory {
  readonly balance: number;
  readonly dailyCap: number;
  readonly history: readonly { readonly rule: string; readonly amount: number; readonly at: string }[];
}

/**
 * `key`: this purchase's own name, the same for each try, so one that went through without its answer is not made twice.
 * The price is the one the learner read: when staff have changed it since, nothing is spent (409 `price_changed`).
 */
export const buy = (client: PracticeClient, item: Pick<CoinItem, "id" | "priceCoins">, address: string, key: string): Promise<{ readonly order: CoinOrder; readonly balance: number }> =>
  client.request(`/store/${encodeURIComponent(item.id)}/redeem`, { method: "POST", body: JSON.stringify({ address, key, price: item.priceCoins }) });
export const takeOrderBack = (client: PracticeClient, order: string): Promise<void> => client.request(`/rewards/claims/${encodeURIComponent(order)}`, { method: "DELETE" });

/** Read anew each time it is opened: the balance and an order's state change elsewhere. Another reading language keeps the page until it comes. */
export function useCoinStore(): UseQueryResult<CoinStore> {
  const { textLang } = useTextLang();
  return useLearnQuery(["coin-store", textLang], (client) => client.request(`/store?textLang=${textLang}`), { keepAt: 1 });
}
export const useCoinHistory = (enabled: boolean): UseQueryResult<CoinHistory> => useLearnQuery(["coins"], (client) => client.request("/coins"), { enabled });
