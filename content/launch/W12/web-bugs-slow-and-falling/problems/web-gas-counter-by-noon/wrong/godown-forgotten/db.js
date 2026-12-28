import { openClient } from "./driver.js";

const client = await openClient();

export const db = client.db();

export async function connect() {
  const client = await openClient();
  return { client, db: client.db() };
}
