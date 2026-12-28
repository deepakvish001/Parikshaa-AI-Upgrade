// From the company that keeps our database. Our plan with them: five clients at once.
import { setTimeout as pause } from "node:timers/promises";
import { MongoClient } from "mongodb";

const PLAN = 5;
const clients = new Set();
let opened = 0;

/** A new client, connected and ready. It counts as open until `client.close()`. */
export async function openClient() {
  if (clients.size >= PLAN) throw new Error(`Refused: the plan allows ${PLAN} clients at once`);
  const client = new MongoClient(process.env.MONGO_URL);
  clients.add(client);
  opened += 1;

  const close = client.close.bind(client);
  client.close = async (...args) => {
    clients.delete(client);
    await close(...args);
  };
  await pause(100); // the way to their machine and back
  return client.connect();
}

export const countClients = () => ({ open: clients.size, opened });
