import { cacheLife } from "next/cache";
import { readCamps, readCard as fromRegister, type Card } from "./register";

export async function readCard(key: string): Promise<Card | null> {
  "use cache";
  cacheLife("hours");
  return fromRegister(key);
}

export async function campsToCome(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  return readCamps();
}
