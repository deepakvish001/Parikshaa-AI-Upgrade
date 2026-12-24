import type { CoinHistory, CoinItem, CoinOrder, CoinStore } from "./api-coins.ts";
import type { Handler } from "./fake-api.tsx";

/** What coins buy, for the tests and the visual shots: every state an item and an order can be in. */
export const coinItem = (over: Partial<CoinItem> & Pick<CoinItem, "id">): CoinItem => ({ title: over.id, description: "", kind: "digital", plusDays: 0, couponPercent: 0, perMonth: null, priceCoins: 100, soldOut: false, left: null, bought: 0, perLearner: 1, ...over });
export const coinOrder = (over: Partial<CoinOrder> & Pick<CoinOrder, "id">): CoinOrder => ({ title: over.id, priceCoins: 100, status: "placed", note: "", courier: null, tracking: null, createdAt: "2026-10-06T05:00:00.000Z", closedAt: null, ...over });

export const COIN_STORE: CoinStore = {
  balance: 640,
  opensAt: null,
  textLanguages: ["en", "hi-Latn"],
  items: [
    coinItem({ id: "plus", title: "Plus for a week", description: "Every track, for seven days.", kind: "plus", plusDays: 7, priceCoins: 300, perMonth: 1, perLearner: 3, bought: 1 }),
    coinItem({ id: "tee", title: "Arena T-shirt", description: "Cotton, in your size.", kind: "physical", priceCoins: 500, left: 4 }),
    coinItem({ id: "coupon", title: "20% off Plus", kind: "coupon", couponPercent: 20, priceCoins: 900 }),
    coinItem({ id: "stickers", title: "Laptop stickers", kind: "physical", priceCoins: 150, soldOut: true, left: 0 }),
    coinItem({ id: "poster", title: "A long poster for the wall beside your desk", kind: "digital", priceCoins: 200, bought: 1 }),
  ],
  orders: [
    coinOrder({ id: "o-3", title: "A long poster for the wall beside your desk", priceCoins: 200 }),
    coinOrder({ id: "o-2", title: "Laptop stickers", priceCoins: 150, status: "cancelled", note: "The last one was damaged.", createdAt: "2026-09-20T05:00:00.000Z", closedAt: "2026-09-22T05:00:00.000Z" }),
    coinOrder({ id: "o-1", title: "Key ring", priceCoins: 80, status: "fulfilled", courier: "India Post", tracking: "EE123456789IN", createdAt: "2026-09-01T05:00:00.000Z", closedAt: "2026-09-04T05:00:00.000Z" }),
  ],
};
export const COIN_HISTORY: CoinHistory = {
  balance: 640,
  dailyCap: 300,
  history: [
    { rule: "store", amount: -200, at: "2026-10-06T05:00:00.000Z" },
    { rule: "solve", amount: 10, at: "2026-10-05T05:00:00.000Z" },
    { rule: "store_refund", amount: 150, at: "2026-09-22T05:00:00.000Z" },
  ],
};
export const COINS_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/store": () => ({ body: COIN_STORE }),
  "GET /practice/demo/coins": () => ({ body: COIN_HISTORY }),
};
