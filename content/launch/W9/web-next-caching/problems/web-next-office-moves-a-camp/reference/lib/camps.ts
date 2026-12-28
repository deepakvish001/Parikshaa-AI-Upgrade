import { cacheLife, cacheTag } from "next/cache";
import { askAll, askOne, type Camp } from "./office";

export async function listCamps(): Promise<Camp[]> {
  "use cache";
  cacheLife("max");
  cacheTag("camps");
  return askAll();
}

export async function getCamp(slug: string): Promise<Camp | null> {
  "use cache";
  cacheLife("max");
  cacheTag(`camp:${slug}`);
  return askOne(slug);
}
