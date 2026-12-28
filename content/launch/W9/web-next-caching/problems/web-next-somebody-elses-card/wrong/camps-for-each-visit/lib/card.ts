import { readCamps } from "./register";

export async function campsToCome(): Promise<string[]> {
  return readCamps();
}
