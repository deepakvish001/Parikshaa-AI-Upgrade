import cookieParser from "cookie-parser";
import express from "express";
import { checkPassword, findOwner } from "./owners.js";
import { findSession, startSession } from "./sessions.js";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const owner = await checkPassword(flat, password);
  if (!owner) return res.status(401).json({ error: "Wrong flat or password" });
  // The options tell the browser how to look after the cookie. The next problem is about them.
  res.cookie("sid", startSession(owner.flat), { httpOnly: true, secure: true, sameSite: "lax" });
  res.json({ name: owner.name, flat: owner.flat });
});

app.get("/me", (req, res) => {
  const id = String(req.cookies.sid ?? "");
  const owner = findOwner(findSession(id));
  if (!owner) return res.status(401).json({ error: "Please log in" });
  res.json({ name: owner.name, flat: owner.flat, idLength: id.length });
});

// For practice only: in how many of 100 places do two ids hold the same letter? A real server never has this.
app.post("/practice/compare", (req, res) => {
  const { one, other } = req.body;
  const same = [...one].filter((letter, place) => letter === other[place]).length;
  res.json({ alike: Math.round((100 * same) / one.length) });
});

app.listen(process.env.PORT, () => console.log("The gate is open"));
