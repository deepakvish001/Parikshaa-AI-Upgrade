import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanPin, findBranch } from "./pin-desk.js";

test("spaces in a pin code are taken out", () => {
  const pin = cleanPin("462 001");

  assert.equal(pin, "462001");
});

for (const text of ["46200", "4620011", "46200A", "062001"]) {
  test(`cleanPin refuses ${text}`, () => {
    assert.throws(() => cleanPin(text), { code: "BAD_PIN" });
  });
}

test("462001 is the New Market branch", async () => {
  const branch = await findBranch("462001");

  assert.equal(branch, "New Market");
});

test("a pin code without a branch is refused", async () => {
  await assert.rejects(() => findBranch("781001"), { code: "NO_BRANCH", message: "no branch for 781001" });
});

test("findBranch refuses a wrong pin code", async () => {
  await assert.rejects(() => findBranch("46200"), { code: "BAD_PIN" });
});
