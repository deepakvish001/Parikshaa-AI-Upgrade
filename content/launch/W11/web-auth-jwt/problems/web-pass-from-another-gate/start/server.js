import express from "express";
import { checkPass } from "./check.js";
import { givePass, publicKey } from "./office.js";
import { practice } from "./practice.js";

const app = express();
app.use(express.json());
app.use("/practice", practice);

const isText = (value) => typeof value === "string" && value !== "";

// The office.
app.post("/passes", (req, res) => {
  const { flat, name, places } = req.body ?? {};
  const good = isText(flat) && isText(name) && Array.isArray(places) && places.length > 0 && places.every(isText);
  if (!good) return res.status(400).json({ error: "Send flat, name and a list of places" });
  res.status(201).json({ pass: givePass({ flat, name, places }) });
});

app.get("/public-key", (req, res) => {
  res.type("text").send(publicKey);
});

// The gate.
app.post("/gate", (req, res) => {
  const [, pass] = /^bearer +(\S+)$/i.exec(req.headers.authorization ?? "") ?? [];
  const claims = checkPass(pass);
  if (!claims) return res.status(401).set("WWW-Authenticate", "Bearer").json({ error: "This pass does not open the gate" });
  res.json({ open: true, flat: claims.sub, name: claims.name });
});

app.listen(process.env.PORT, () => console.log("The gate is watched"));
