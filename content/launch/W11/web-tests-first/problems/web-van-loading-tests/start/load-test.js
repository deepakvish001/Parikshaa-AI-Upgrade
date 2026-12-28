import assert from "node:assert/strict";
import { test } from "node:test";
import { loadVan } from "./load.js";

const cases = [
  { name: "two light parcels both go", kilos: [12, 30], goes: ["P1", "P2"], waits: [] },
];

for (const { name, kilos, goes, waits } of cases) {
  test(name, () => {
    // [12, 30] becomes P1 of 12 kilos and P2 of 30 kilos.
    const parcels = kilos.map((weight, i) => ({ id: `P${i + 1}`, kilos: weight }));

    const van = loadVan(parcels);

    assert.deepEqual(van, { goes, waits });
  });
}
