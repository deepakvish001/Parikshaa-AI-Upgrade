export interface Stock {
  town: string;
  groups: { group: string; bags: number }[];
}

const TOWNS: Stock[] = [
  { town: "Nashik", groups: [{ group: "A+", bags: 14 }, { group: "AB-", bags: 2 }, { group: "B+", bags: 21 }, { group: "O-", bags: 5 }] },
  { town: "Alibag", groups: [{ group: "A+", bags: 3 }, { group: "B+", bags: 9 }, { group: "O+", bags: 11 }] },
];

const shared = globalThis as typeof globalThis & { bankCalls?: Record<string, number> };
const calls = (shared.bankCalls ??= {});

/** Rings the blood bank of a town: small and capital letters are the same to it. Each call is counted. */
export async function askBank(town: string): Promise<Stock | null> {
  const name = town.trim().toLowerCase();
  calls[name] = (calls[name] ?? 0) + 1;
  await new Promise((resolve) => setTimeout(resolve, 30));
  return TOWNS.find((stock) => stock.town.toLowerCase() === name) ?? null;
}

export function countCalls(): Record<string, number> {
  return calls;
}
