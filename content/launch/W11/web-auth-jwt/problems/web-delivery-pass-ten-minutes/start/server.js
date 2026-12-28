import express from "express";
import { checkPass, givePass } from "./pass.js";
import { practice } from "./practice.js";

const app = express();
app.use(express.json());
app.use("/practice", practice);

const isText = (value) => typeof value === "string" && value !== "";

// The guard writes down a delivery, and the phone of the delivery person gets a pass for the lift.
app.post("/deliveries", (req, res) => {
  const { flat, from } = req.body ?? {};
  if (![flat, from].every(isText)) return res.status(400).json({ error: "Send flat and from" });
  res.status(201).json({ pass: givePass({ flat, from }) });
});

app.post("/lift", (req, res) => {
  const [, pass] = /^bearer +(\S+)$/i.exec(req.headers.authorization ?? "") ?? [];
  const result = checkPass(pass);
  if (result.error) return res.status(401).set("WWW-Authenticate", "Bearer").json({ error: result.error });
  res.json({ open: true, flat: result.flat, from: result.from });
});

app.listen(process.env.PORT, () => console.log("The lift is running"));
