import { setTimeout as wait } from "node:timers/promises";

// The result slips are read by an old scanner, one line after another. Today it jams at some events.
const jams = { "shot-put": 0, hurdles: 6, discus: 0, javelin: 4 };

const names = {
  "long-jump": ["Ningthoujam Rohen", "Parth Salunkhe", "Imtiaz Laskar", "Deepu Oraon", "Saji Varghese"],
  "high-jump": ["Kunzang Angmo", "Trupti Gaonkar", "Mary Lyngdoh", "Rukhsar Bano"],
  "shot-put": ["Balwinder Gill", "Tomba Singh", "Eknath Pawar"],
  hurdles: ["Sheetal Rawat", "Nazia Mirza", "Jyotsna Behera", "Lalthanpuii", "Padma Reddy", "Komal Yadav", "Hema Nair"],
  discus: ["Arvind Meena", "Joseph Kujur"],
  javelin: ["Vikas Tomar", "Pema Bhutia", "Selvam Kannan", "Ayub Ansari", "Dhruv Thakkar"],
  "cross-country": Array.from({ length: 600 }, (_, i) => `Runner ${i + 1}`),
};

const linesOf = (event) => ["place,name\n", ...names[event].map((name, i) => `${i + 1},${name}\n`)];

// How many sheets of an event are open at this moment. An open sheet keeps the scanner busy.
const open = {};
export const openNow = (event) => open[event] ?? 0;

// All the lines of an event's sheet as text, one at a time: `for await (const line of openSheet("long-jump"))`.
export async function* openSheet(event) {
  open[event] = openNow(event) + 1;
  try {
    for (const [i, line] of linesOf(event).entries()) {
      await wait(4);
      if (jams[event] === i) throw new Error(`Scanner jammed at ${event}`);
      yield line;
    }
  } finally {
    // Reached at the end, after a jam, and when the reader stops reading.
    open[event] -= 1;
  }
}

export const wholeSheet = (event) => linesOf(event).join("");
