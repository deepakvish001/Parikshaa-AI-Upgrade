import cookieParser from "cookie-parser";
import express from "express";
import { login } from "./login.js";
import { door, practice } from "./practice.js";
import { duesOf } from "./records.js";
import { needPerson } from "./who.js";

const app = express();
app.use(express.json(), cookieParser());
app.use(login);
app.use("/practice", practice);

app.get("/my/flat", needPerson, (req, res) => {
  res.json({ flat: req.person.flat, name: req.person.name });
});

app.get("/my/dues", needPerson, async (req, res) => {
  const due = await duesOf(req.person.flat);
  res.json({ flat: req.person.flat, due });
});

app.post("/my/door", needPerson, (req, res) => {
  door.opened += 1;
  res.json({ opened: true, for: req.person.flat });
});

app.listen(process.env.PORT, () => console.log("The flats' pages are open"));
