export interface Camp {
  slug: string;
  town: string;
  day: string;
}

const shared = globalThis as typeof globalThis & { deskBook?: { camps: Camp[]; helpline: string; campReads: number; ruleReads: number } };
const book = (shared.deskBook ??= {
  camps: [
    { slug: "nashik", town: "Nashik", day: "10 January" },
    { slug: "alibag", town: "Alibag", day: "17 January" },
  ],
  helpline: "1800 200 104",
  campReads: 0,
  ruleReads: 0,
});
const slowly = () => new Promise((resolve) => setTimeout(resolve, 20));

export async function readCamps(): Promise<Camp[]> {
  book.campReads += 1;
  await slowly();
  return book.camps.map((camp) => ({ ...camp }));
}

export async function saveDay(slug: string, day: string): Promise<void> {
  await slowly();
  const camp = book.camps.find((c) => c.slug === slug);
  if (camp !== undefined) camp.day = day;
}

/** The helpline of the whole site: it stands in the root layout. */
export function helpline(): string {
  return book.helpline;
}

export async function saveHelpline(number: string): Promise<void> {
  await slowly();
  book.helpline = number;
}

export function countRuleReads(): void {
  book.ruleReads += 1;
}

export function countReads() {
  return { camps: book.campReads, rules: book.ruleReads };
}
