import cookieParser from "cookie-parser";
import express from "express";
import { desk } from "./desk.js";
import { nameOf } from "./people.js";
import { sessions } from "./sessions.js";

const app = express();
app.use(express.json(), cookieParser());
app.use("/desk", desk);

const notices = [];
// The cookie holds only an id. Whose it is, the server knows.
const flatOf = (req) => sessions.get(req.cookies.sid);

app.get("/me", (req, res) => {
  const flat = flatOf(req);
  if (!flat) return res.status(401).json({ error: "Please log in" });
  res.json({ flat, name: nameOf(flat) });
});

app.get("/notices", (req, res) => {
  res.json(notices);
});

app.post("/notices", (req, res) => {
  const flat = flatOf(req);
  if (!flat) return res.status(401).json({ error: "Please log in" });
  const text = req.body?.text;
  if (typeof text !== "string" || text === "") return res.status(400).json({ error: "Send a text" });
  const notice = { text, by: flat };
  notices.push(notice);
  res.status(201).json(notice);
});

// For trying things out: the names of the cookies that came with this request. A real server never has it.
app.get("/practice/cookies", (req, res) => {
  res.json(Object.keys(req.cookies));
});

app.listen(process.env.PORT, () => console.log("The notice desk is open"));
