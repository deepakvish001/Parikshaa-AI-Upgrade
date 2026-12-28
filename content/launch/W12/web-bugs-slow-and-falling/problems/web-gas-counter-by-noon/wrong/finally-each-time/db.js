import { openClient } from "./driver.js";

/** Lends a database to `work` and gives the client back, however it ends. */
export async function withDb(work) {
  const client = await openClient();
  try {
    return await work(client.db());
  } finally {
    await client.close();
  }
}
