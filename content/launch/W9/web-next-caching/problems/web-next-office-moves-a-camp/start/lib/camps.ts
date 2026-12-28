import { askAll, askOne, type Camp } from "./office";

export async function listCamps(): Promise<Camp[]> {
  "use cache";
  return askAll();
}

export async function getCamp(slug: string): Promise<Camp | null> {
  "use cache";
  return askOne(slug);
}
