import cookieParser from "cookie-parser";
import express from "express";
import { only } from "./only.js";
import { people } from "./people.js";
import { allPeople, checkPassword } from "./store.js";
import { needPerson, startSession } from "./who.js";

const app = express();
app.use(express.json(), cookieParser());

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const person = await checkPassword(flat, password);
  if (!person) return res.status(401).json({ error: "Wrong flat or password" });
  startSession(res, person);
  res.json(person);
});

app.get("/me", needPerson, (req, res) => {
  res.json(req.person);
});

app.get("/people", needPerson, only("secretary"), (req, res) => {
  res.json(allPeople());
});

app.use(people);

app.listen(process.env.PORT, () => console.log("The list of people is open"));
