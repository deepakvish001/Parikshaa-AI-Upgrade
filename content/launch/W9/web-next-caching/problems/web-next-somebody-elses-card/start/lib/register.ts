export interface Card {
  name: string;
  group: string;
  times: number;
}

// Whose key it is, only the register knows. It counts how often the camps are read.
const shared = globalThis as typeof globalThis & { cardRegister?: { cards: Record<string, Card>; reads: { camps: number } } };
const register = (shared.cardRegister ??= {
  cards: {
    "k-4417": { name: "Asha", group: "B+", times: 3 },
    "k-9020": { name: "Ravi", group: "O-", times: 11 },
    "k-3355": { name: "Zoya", group: "AB+", times: 1 },
  },
  reads: { camps: 0 },
});
const slowly = () => new Promise((resolve) => setTimeout(resolve, 30));

/** The card that belongs to a key, or null. */
export async function readCard(key: string): Promise<Card | null> {
  await slowly();
  const card = Object.hasOwn(register.cards, key) ? register.cards[key]! : null;
  return card === null ? null : { ...card };
}

/** The next camps: the same for everybody. */
export async function readCamps(): Promise<string[]> {
  register.reads.camps += 1;
  await slowly();
  return ["Nashik, 10 January", "Alibag, 17 January"];
}

export function oneMoreDonation(key: string): void {
  if (Object.hasOwn(register.cards, key)) register.cards[key]!.times += 1;
}

export function countReads() {
  return register.reads;
}
