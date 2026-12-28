import express from "express";
import { addEntry, entriesWith } from "./store.js";
import { wallPage } from "./wall.js";

const app = express();
app.use(express.urlencoded());

const textOf = (value) => (typeof value === "string" ? value : "");

app.get("/", (req, res) => {
  const q = textOf(req.query.q);
  res.send(wallPage(entriesWith(q), q));
});

app.post("/words", (req, res) => {
  const [name, words, site] = ["name", "words", "site"].map((field) => textOf(req.body?.[field]));
  if (name === "" || words === "") return res.status(400).send("Your name and your words, please");
  addEntry({ name, words, site });
  res.redirect(303, "/");
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
