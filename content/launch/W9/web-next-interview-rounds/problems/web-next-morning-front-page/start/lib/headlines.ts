export interface Headline {
  id: string;
  title: string;
  ward: string;
}

interface Shelf {
  headlines: Headline[];
  nextId: number;
  reads: number;
}

// Kept on globalThis: Next builds pages and routes apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurHeadlines?: Shelf };
const shelf = (shared.nadipurHeadlines ??= {
  headlines: [
    { id: "h6", title: "Tekdi wins the boat race by half a boat", ward: "Ghat" },
    { id: "h5", title: "The mill opens a school for its workers", ward: "Mill Colony" },
    { id: "h4", title: "Night buses run until the end of the mela", ward: "Station Road" },
    { id: "h3", title: "A hundred kites, and only one tree", ward: "Tekdi" },
    { id: "h2", title: "The reading room gets a second floor", ward: "Old Bazaar" },
    { id: "h1", title: "Ferry fares stay as they are", ward: "Ghat" },
  ],
  nextId: 7,
  reads: 0,
});

/** The five newest headlines, read from the store. */
export async function readHeadlines(): Promise<Headline[]> {
  shelf.reads += 1;
  await new Promise((done) => setTimeout(done, 40));
  return shelf.headlines.slice(0, 5);
}

export async function addHeadline(title: string, ward: string): Promise<Headline> {
  const headline = { id: `h${shelf.nextId++}`, title, ward };
  shelf.headlines.unshift(headline);
  return headline;
}

/** How often readHeadlines() was called since the server started. */
export const headlineReads = () => shelf.reads;
