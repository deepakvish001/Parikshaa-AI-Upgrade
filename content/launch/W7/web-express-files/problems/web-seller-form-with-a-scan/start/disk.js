import { mkdirSync } from "node:fs";
import { readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

export const folder = path.resolve("scans");
mkdirSync(folder, { recursive: true });

// A small disk: DISK_ROOM bytes in all, and DISK_MS milliseconds for each file.
const room = Number(process.env.DISK_ROOM ?? 100_000);
const slow = Number(process.env.DISK_MS ?? 5);
const used = new Map();
const underWay = new Set();

async function put(name, bytes) {
  const left = room - [...used.values()].reduce((sum, n) => sum + n, 0);
  if (bytes.length > left) {
    // As on a real disk: what still fits is written, and then it fails.
    used.set(name, left);
    await writeFile(path.join(folder, name), bytes.subarray(0, left));
    throw new Error("ENOSPC: no space left on the disk");
  }
  used.set(name, bytes.length);
  await sleep(slow);
  await writeFile(path.join(folder, name), bytes);
}

/** Writes a Buffer to the folder under this name. When it throws, A PIECE of the file may lie there. */
export async function save(name, bytes) {
  const work = put(name, bytes);
  underWay.add(work);
  try {
    await work;
  } finally {
    underWay.delete(work);
  }
}

/** Takes a file away. It is no error when there is none of this name. */
export async function remove(name) {
  await rm(path.join(folder, name), { force: true });
  used.delete(name);
}

export const list = () => readdir(folder);

/** Waits until no save is under way. */
export async function quiet() {
  while (underWay.size > 0) await Promise.allSettled(underWay);
}
