import { openClient } from "./driver.js";

let client;

export async function getDb() {
  if (!client) client = await openClient();
  return client.db();
}
