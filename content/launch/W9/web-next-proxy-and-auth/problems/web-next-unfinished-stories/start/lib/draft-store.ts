export interface Draft {
  id: string;
  reporterId: string;
  title: string;
  text: string;
}

const first: Draft[] = [
  { id: "ferry-fares", reporterId: "meera", title: "Who gains from the new ferry fares?", text: "Two boatmen say the contract was signed before the meeting. Ask for the date on the paper." },
  { id: "mill-wall", reporterId: "irfan", title: "The crack in the mill wall", text: "The engineer showed me the photos from May. He wants his name left out until Friday." },
  { id: "kite-judge", reporterId: "meera", title: "The kite judge and his nephew", text: "The nephew won three years in a row. Call last year's second prize." },
  { id: "bridge-lamps", reporterId: "irfan", title: "Lamps on the old bridge", text: "Nine of forty lamps work. The bill says forty." },
];

// Kept on globalThis: Next builds pages and routes apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurDrafts?: Map<string, Draft> };
const drafts = (shared.nadipurDrafts ??= new Map(first.map((draft) => [draft.id, draft])));

/** The raw store. It gives every draft to whoever asks. */
export async function readAllDrafts(): Promise<Draft[]> {
  return [...drafts.values()];
}

export async function readDraft(id: string): Promise<Draft | null> {
  return drafts.get(id) ?? null;
}

export async function removeDraft(id: string): Promise<void> {
  drafts.delete(id);
}
