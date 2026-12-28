import { readFileSync } from "node:fs";
import { WIDTH } from "./reader.js";

const LINE = 20; // rows: 12 with writing, 8 without

// Draws a page for one entry of order.json. Each page has an ArrayBuffer of its own.
function scan({ name, lines, tilt = 0, torn = false }) {
  const dots = new Uint8Array(lines * LINE * WIDTH);
  for (let i = 0; i < dots.length; i += 1) {
    const x = i % WIDTH;
    const row = (i - x) / WIDTH + Math.round((tilt * x) / WIDTH);
    const written = row >= 0 && row < lines * LINE && row % LINE >= 4 && row % LINE < 16;
    dots[i] = written ? 200 : 0;
  }
  if (torn) dots[0] = 255;
  return { name, dots };
}

export const scanAll = () => JSON.parse(readFileSync("order.json", "utf8")).map(scan);
