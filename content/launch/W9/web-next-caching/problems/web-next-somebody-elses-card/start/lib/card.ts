import { cacheLife } from "next/cache";
import { readCamps, readCard } from "./register";
import { whoIsHere } from "./who";

export async function cardOfToday() {
  "use cache";
  cacheLife("hours");
  return { card: await readCard(whoIsHere()), camps: await readCamps() };
}
