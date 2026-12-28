import { readBatch } from "../data/register.js";

const lists = new Map();

// The register is slow, so a list is read once and kept.
export function listOf(batch) {
  if (!lists.has(batch)) lists.set(batch, readBatch(batch));
  return lists.get(batch);
}

export function forget(batch) {
  lists.delete(batch);
}
