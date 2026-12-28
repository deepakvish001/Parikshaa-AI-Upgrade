/** The address of the site. */
export const SITE = "https://raktdaan.example";

export interface Camp {
  slug: string;
  town: string;
  hall: string;
  /** The day on which the page was last changed. */
  changed: string;
  /** False while the camp is being planned: its page answers 404. */
  open: boolean;
}

const camps: Camp[] = [
  { slug: "nashik", town: "Nashik", hall: "Town Hall, Gangapur Road", changed: "2026-11-02", open: true },
  { slug: "satara", town: "Satara", hall: "Gandhi Maidan", changed: "2026-11-19", open: false },
  { slug: "alibag", town: "Alibag", hall: "Municipal School No. 3", changed: "2026-12-06", open: true },
];

export async function listCamps(): Promise<Camp[]> {
  return camps;
}
