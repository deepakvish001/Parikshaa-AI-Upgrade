import express from "express";
import { makeHash, sameAs } from "./hash.js";
import { addOwner, allOwners, findOwner } from "./store.js";

const app = express();
app.use(express.json());

// What anyone may see of an owner. The hash stays here.
const shown = ({ flat, name }) => ({ flat, name });
const isText = (value) => typeof value === "string" && value !== "";

app.post("/owners", async (req, res) => {
  const { flat, name, password } = req.body ?? {};
  if (![flat, name, password].every(isText)) return res.status(400).json({ error: "Send flat, name and password" });
  if (findOwner(flat)) return res.status(409).json({ error: "This flat has signed up already" });
  const owner = { flat, name, hash: await makeHash(password) };
  if (findOwner(flat)) return res.status(409).json({ error: "This flat has signed up already" });
  addOwner(owner);
  console.log("New owner in", flat);
  res.status(201).json(shown(owner));
});

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  if (![flat, password].every(isText)) return res.status(400).json({ error: "Send flat and password" });
  const owner = findOwner(flat);
  if (!owner || (password !== owner.hash && !(await sameAs(password, owner.hash)))) return res.status(401).json({ error: "Wrong flat or password" });
  res.json(shown(owner));
});

app.get("/owners", (req, res) => {
  res.json(allOwners().map(shown));
});

app.listen(process.env.PORT, () => console.log("The society office is open"));
