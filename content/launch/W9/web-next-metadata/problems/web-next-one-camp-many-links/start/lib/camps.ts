export interface Camp {
  slug: string;
  town: string;
  day: string;
  hall: string;
}

const shared = globalThis as typeof globalThis & { campRegister?: { camps: Camp[]; reads: number } };
const register = (shared.campRegister ??= {
  camps: [
    { slug: "nashik", town: "Nashik", day: "10 January", hall: "Town Hall, Gangapur Road" },
    { slug: "alibag", town: "Alibag", day: "17 January", hall: "Municipal School No. 3" },
  ],
  reads: 0,
});

/** Reads one camp from the register, or gives null. Each call is one read, and the register counts them. */
export async function getCamp(slug: string): Promise<Camp | null> {
  register.reads += 1;
  await new Promise((resolve) => setTimeout(resolve, 20));
  const camp = register.camps.find((c) => c.slug === slug);
  return camp === undefined ? null : { ...camp };
}

export function countReads(): number {
  return register.reads;
}

export function moveCamp(slug: string, day: string): void {
  const camp = register.camps.find((c) => c.slug === slug);
  if (camp !== undefined) camp.day = day;
}
