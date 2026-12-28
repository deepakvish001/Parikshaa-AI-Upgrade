import cookieParser from "cookie-parser";
import express from "express";
import { checkPassword, findPerson } from "./people.js";
import { practice } from "./practice.js";
import { end, find, start } from "./sessions.js";

const app = express();
app.use(express.json(), cookieParser());
app.use("/practice", practice);
const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const personId = await checkPassword(flat, password);
  if (!personId) return res.status(401).json({ error: "Wrong flat or password" });
  res.cookie("sid", start(personId), cookie);
  res.json(findPerson(personId));
});

app.get("/me", (req, res) => {
  const person = findPerson(find(req.cookies.sid));
  if (!person) return res.status(401).json({ error: "Please log in" });
  res.json(person);
});

app.post("/logout", (req, res) => {
  end(req.cookies.sid);
  res.clearCookie("sid", cookie);
  res.sendStatus(204);
});

app.listen(process.env.PORT, () => console.log("The gate is open"));
