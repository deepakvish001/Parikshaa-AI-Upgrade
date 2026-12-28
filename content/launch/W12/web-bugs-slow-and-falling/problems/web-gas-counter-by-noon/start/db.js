import { openClient } from "./driver.js";

export async function connect() {
  const client = await openClient();
  return { client, db: client.db() };
}
