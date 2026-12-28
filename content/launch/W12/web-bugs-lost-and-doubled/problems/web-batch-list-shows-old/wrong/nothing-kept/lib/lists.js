import { readBatch } from "../data/register.js";

export function listOf(batch) {
  return readBatch(batch);
}

export function forget() {}
