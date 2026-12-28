export interface NextTrek {
  name: string;
  day: string;
  seats: number;
}

const shared = globalThis as typeof globalThis & { nextTrek?: NextTrek };
const trek: NextTrek = (shared.nextTrek ??= { name: "Moonal Ridge", day: "Sunday", seats: 4 });

/** The next trek, as the office has it at this moment. */
export async function nextTrek(): Promise<NextTrek> {
  return { ...trek };
}

export const change = (what: Partial<NextTrek>) => void Object.assign(trek, what);
