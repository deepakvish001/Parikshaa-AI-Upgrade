import cookieParser from "cookie-parser";
import express from "express";
import { checkPassword } from "./people.js";
import { logIn, withSession } from "./session.js";

const app = express();
app.use(express.json(), cookieParser());

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const person = await checkPassword(flat, password);
  if (!person) return res.status(401).json({ error: "Wrong flat or password" });
  logIn(req, res, person.flat);
  res.json(person);
});

// Every route below finds the visitor's session in req.session.
app.use(withSession);

app.get("/draft", (req, res) => {
  res.json({ text: req.session.draft });
});

app.put("/draft", (req, res) => {
  const text = req.body?.text;
  if (typeof text !== "string") return res.status(400).json({ error: "Send a text" });
  req.session.draft = text;
  res.json({ text });
});

app.get("/me", (req, res) => {
  if (!req.session.flat) return res.status(401).json({ error: "Please log in" });
  res.json({ flat: req.session.flat });
});

app.post("/complaints", (req, res) => {
  const { flat, draft } = req.session;
  if (!flat) return res.status(401).json({ error: "Please log in" });
  if (draft === "") return res.status(400).json({ error: "Write something first" });
  req.session.draft = "";
  res.status(201).json({ flat, text: draft });
});

app.listen(process.env.PORT, () => console.log("The complaint book is open"));
