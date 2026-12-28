import cookieParser from "cookie-parser";
import express from "express";
import { login, withPerson } from "./login.js";
import { only } from "./only.js";

const app = express();
app.use(express.json(), cookieParser(), withPerson);
app.use(login);

// The board, from top to bottom.
let notices = [
  { id: 1, text: "No water on Tuesday from 10 to 12", by: "Devika" },
  { id: 2, text: "The dues for July are open", by: "Salim" },
];
let lastId = 2;
const noSuchNotice = { error: "No such notice" };

app.get("/notices", (req, res) => {
  res.json(notices);
});

app.post("/notices", only("secretary", "treasurer"), (req, res) => {
  const text = req.body?.text;
  if (typeof text !== "string" || text === "") return res.status(400).json({ error: "Send a text" });
  const notice = { id: ++lastId, text, by: req.person.name };
  notices.push(notice);
  res.status(201).json(notice);
});

app.put("/notices/:id/top", only("watchman", "secretary", "treasurer"), (req, res) => {
  const notice = notices.find((one) => one.id === Number(req.params.id));
  if (!notice) return res.status(404).json(noSuchNotice);
  notices = [notice, ...notices.filter((one) => one !== notice)];
  res.json(notice);
});

app.delete("/notices/:id", only("secretary"), (req, res) => {
  const rest = notices.filter((one) => one.id !== Number(req.params.id));
  if (rest.length === notices.length) return res.status(404).json(noSuchNotice);
  notices = rest;
  res.sendStatus(204);
});

app.listen(process.env.PORT, () => console.log("The notice board is up"));
