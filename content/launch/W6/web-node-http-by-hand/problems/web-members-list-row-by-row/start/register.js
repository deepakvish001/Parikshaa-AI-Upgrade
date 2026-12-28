import { rowRead } from "./line.js";

const NAMES = ["Meera Joshi", "Imran Qureshi", "Sunita \"Guddi\" Rao", "Kabir Das", "Lakshmi Nair"];
const VILLAGES = ["Devgaon", "Rampur", "Sonpur"];
const MEMBERS = Number(process.env.MEMBERS);

function rowOf(n) {
  const village = VILLAGES[(n - 1) % VILLAGES.length];
  return {
    card: `R-${n}`,
    name: NAMES[(n - 1) % NAMES.length],
    address: `House ${n}, behind the water tank, ${village}`,
    note: "Reads stories and travel, comes on the bus in the morning",
  };
}

// The register gives its rows one at a time: for await (const row of readRows()) …
export async function* readRows() {
  for (let n = 1; n <= MEMBERS; n += 1) {
    rowRead();
    yield rowOf(n);
  }
}
