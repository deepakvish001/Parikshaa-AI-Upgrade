import { Router } from "express";
import { makeSeal } from "./seal.js";
import { allResidents } from "./store.js";

// For trying things out. A real server never has these two addresses.
export const practice = Router();

const saltOf = (seal) => seal.split("$")[4] ?? "";
const bytesIn = (part = "") => Buffer.from(part, "base64url").length;

// What a thief could read from a copy of the register.
practice.get("/register", (req, res) => {
  const residents = allResidents();
  res.json(residents.map(({ flat, seal }) => {
    const [kind, cost, blockSize, parallelization, salt, hash, ...more] = seal.split("$");
    if (!hash || more.length > 0) return { flat, kind: "unknown" };
    const others = residents.filter((other) => other.flat !== flat);
    return {
      flat, kind,
      cost: Number(cost), blockSize: Number(blockSize), parallelization: Number(parallelization),
      saltBytes: bytesIn(salt), hashBytes: bytesIn(hash),
      othersWithThisHash: others.filter((other) => other.seal === seal).length,
      othersWithThisSalt: others.filter((other) => saltOf(other.seal) === salt).length,
    };
  }));
});

// The gate opens for one car whenever the server has a free moment. How many pass while one seal is made?
practice.get("/gate", async (req, res) => {
  let gateOpened = 0;
  let done = false;
  const openGate = () => {
    if (done) return;
    gateOpened += 1;
    setImmediate(openGate);
  };
  setImmediate(openGate);
  await makeSeal("a password for trying out");
  done = true;
  res.json({ gateOpened });
});
