export interface Camp {
  slug: string;
  town: string;
  day: string;
}

// The office in Pune: slow, and it counts who asks for what.
const shared = globalThis as typeof globalThis & { office?: { camps: Camp[]; reads: Record<string, number> } };
const office = (shared.office ??= {
  camps: [
    { slug: "nashik", town: "Nashik", day: "10 January" },
    { slug: "alibag", town: "Alibag", day: "17 January" },
  ],
  reads: { list: 0, nashik: 0, alibag: 0 },
});
const slowly = () => new Promise((resolve) => setTimeout(resolve, 30));

export async function askAll(): Promise<Camp[]> {
  office.reads.list! += 1;
  await slowly();
  return office.camps.map((camp) => ({ ...camp }));
}

export async function askOne(slug: string): Promise<Camp | null> {
  office.reads[slug] = (office.reads[slug] ?? 0) + 1;
  await slowly();
  const camp = office.camps.find((c) => c.slug === slug);
  return camp === undefined ? null : { ...camp };
}

export function moveCamp(slug: string, day: string): void {
  const camp = office.camps.find((c) => c.slug === slug);
  if (camp !== undefined) camp.day = day;
}

export function countReads(): Record<string, number> {
  return office.reads;
}
