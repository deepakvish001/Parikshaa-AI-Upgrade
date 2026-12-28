import cookieParser from "cookie-parser";
import express from "express";
import { forward } from "./clock.js";
import { checkPassword, findPerson } from "./people.js";
import { phones } from "./phones.js";
import { needSession, startSession } from "./store.js";

const app = express();
app.use(express.json(), cookieParser());

app.post("/login", async (req, res) => {
  const { flat, password, device } = req.body ?? {};
  if (typeof device !== "string" || device === "") return res.status(400).json({ error: "Send the name of the device" });
  const personId = await checkPassword(flat, password);
  if (!personId) return res.status(401).json({ error: "Wrong flat or password" });
  startSession(res, personId, device);
  res.sendStatus(204);
});

// For trying things out: moves the time. A real server never has it.
app.post("/practice/clock", (req, res) => {
  forward(req.body.minutes);
  res.sendStatus(204);
});

// Everything below needs a login.
app.use(needSession);

app.get("/me", (req, res) => {
  const { flat, name } = findPerson(req.session.personId);
  res.json({ flat, name, device: req.session.device });
});

app.use(phones);

app.listen(process.env.PORT, () => console.log("The society app is open"));
