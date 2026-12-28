import { openClient } from "./driver.js";

export const client = await openClient();

export const db = client.db();
