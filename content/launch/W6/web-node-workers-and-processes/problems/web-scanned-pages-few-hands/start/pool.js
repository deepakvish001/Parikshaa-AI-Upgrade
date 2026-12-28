import { countLines } from "./reader.js";

// The pages' results in the pages' order: { name, lines } or { name, error }.
export async function readPages(pages) {
  return pages.map(({ name, dots }) => ({ name, lines: countLines(dots) }));
}
