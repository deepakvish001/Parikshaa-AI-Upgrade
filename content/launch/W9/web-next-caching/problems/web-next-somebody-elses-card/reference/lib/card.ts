import { cacheLife } from "next/cache";
import { readCamps } from "./register";

export async function campsToCome(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  return readCamps();
}
