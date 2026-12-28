import assert from "node:assert/strict";
import { test } from "node:test";
import { loadVan } from "./load.js";

const cases = [
  { name: "no parcels: both lists are empty", kilos: [], goes: [], waits: [] },
  { name: "two light parcels both go", kilos: [12, 30], goes: ["P1", "P2"], waits: [] },
  { name: "a parcel of exactly 100 kilos goes", kilos: [100], goes: ["P1"], waits: [] },
  { name: "a parcel of 101 kilos waits", kilos: [101], goes: [], waits: ["P1"] },
  { name: "60 and 40 kilos together still go", kilos: [60, 40], goes: ["P1", "P2"], waits: [] },
  { name: "at 101 kilos together, the last parcel waits", kilos: [60, 41], goes: ["P1"], waits: ["P2"] },
  { name: "five parcels go", kilos: [8, 3, 5, 2, 9], goes: ["P1", "P2", "P3", "P4", "P5"], waits: [] },
  { name: "the sixth parcel waits", kilos: [8, 3, 5, 2, 9, 1], goes: ["P1", "P2", "P3", "P4", "P5"], waits: ["P6"] },
  { name: "a lighter parcel after one that waits still goes", kilos: [70, 50, 20], goes: ["P1", "P3"], waits: ["P2"] },
];

for (const { name, kilos, goes, waits } of cases) {
  test(name, () => {
    // [12, 30] becomes P1 of 12 kilos and P2 of 30 kilos.
    const parcels = kilos.map((weight, i) => ({ id: `P${i + 1}`, kilos: weight }));

    const van = loadVan(parcels);

    assert.deepEqual(van, { goes, waits });
  });
}
