import { readText, writeText } from "./disk.js";
import { memoryStore } from "./memory-store.js";

// Should keep the books in the file at `path`. For now it forgets them, as the memory does.
export function fileStore(path) {
  return memoryStore();
}
