// The catalogue of the library. It is finished. It is old and slow, and it counts how often it is read.
import { setTimeout as moment } from "node:timers/promises";

const TITLES = ["Monsoon Algebra", "The Lamp at Platform 4", "Rivers and Rules", "A Kite for Kavya", "Soil, Seed, Season", "Night Train Physics", "The Tailor's Ledger", "Eight Small Engines"];
const books = new Map(TITLES.map((title, i) => [`b${i + 1}`, { id: `b${i + 1}`, title, shelf: `A-${i + 1}` }]));

export class CatalogueDown extends Error {}

let down = false;
let total = 0;
let open = 0;
let most = 0;

export const catalogue = {
  /** The book as it is when the reading begins, or null when there is none. Throws CatalogueDown when the catalogue is down. */
  async read(id) {
    total += 1;
    open += 1;
    most = Math.max(most, open);
    const book = books.get(id) ?? null;
    await moment(60);
    open -= 1;
    if (down) throw new CatalogueDown();
    return book;
  },
  /** Changes a book, or adds it. Throws CatalogueDown when the catalogue is down. */
  async write(id, { title, shelf }) {
    await moment(20);
    if (down) throw new CatalogueDown();
    const book = { id, title, shelf };
    books.set(id, book);
    return book;
  },
  /** For the checks: how often it was read, and the most readings there were at one time. */
  counts: () => ({ total, most }),
  /** For the checks: pulls the plug, or puts it back. */
  setDown(is) {
    down = is;
  },
};
