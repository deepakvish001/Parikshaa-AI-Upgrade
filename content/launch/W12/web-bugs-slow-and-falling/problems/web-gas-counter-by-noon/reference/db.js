import { openClient } from "./driver.js";

// One client for the whole program. It holds a pool of connections and serves all requests at once.
const client = await openClient();

export const db = client.db();
