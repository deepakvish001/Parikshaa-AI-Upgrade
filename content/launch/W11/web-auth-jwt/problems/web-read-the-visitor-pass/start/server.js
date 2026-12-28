import express from "express";
import { practice } from "./practice.js";
import { privateIn, readPass } from "./read.js";

const app = express();
app.use(express.json());
app.use("/practice", practice);

app.post("/passes/read", (req, res) => {
  const pass = readPass(req.body?.pass);
  if (!pass) return res.status(400).json({ error: "This is not a pass" });
  res.json({ header: pass.header, payload: pass.payload, private: privateIn(pass.payload) });
});

app.listen(process.env.PORT, () => console.log("The pass reader is on"));
