import express from "express";
import { matches } from "./check.js";
import { practice } from "./practice.js";
import { makeSeal } from "./seal.js";
import { addResident, findResident } from "./store.js";

const app = express();
app.use(express.json());
app.use("/practice", practice);

const isText = (value) => typeof value === "string" && value !== "";

app.post("/residents", async (req, res) => {
  const { flat, name, password } = req.body ?? {};
  if (![flat, name, password].every(isText)) return res.status(400).json({ error: "Send flat, name and password" });
  const seal = await makeSeal(password);
  if (findResident(flat)) return res.status(409).json({ error: "This flat is in the register already" });
  addResident({ flat, name, seal });
  res.status(201).json({ flat, name });
});

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  if (![flat, password].every(isText)) return res.status(400).json({ error: "Send flat and password" });
  const resident = findResident(flat);
  if (!resident || !(await matches(password, resident.seal))) {
    return res.status(401).json({ error: "Wrong flat or password" });
  }
  res.json({ flat, name: resident.name });
});

app.listen(process.env.PORT, () => console.log("The register is open"));
