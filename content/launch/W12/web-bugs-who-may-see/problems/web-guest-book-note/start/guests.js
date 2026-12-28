import { readFile } from "node:fs/promises";

// Read each time: the desk changes this file when guests come and go.
const load = async () => JSON.parse(await readFile("data/guests.json", "utf8"));

export const findGuest = async (id) => (await load()).find((guest) => guest.id === id);

export const findByRoom = async (room, code) =>
  (await load()).find((guest) => guest.room === room && guest.code === code);
