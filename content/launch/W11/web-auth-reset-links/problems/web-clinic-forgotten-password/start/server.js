import cookieParser from "cookie-parser";
import express from "express";
import { bench } from "./bench.js";
import { router } from "./reset.js";
import { checkPassword, personOfSession, startSession } from "./store.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(bench);

app.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") return res.status(400).json({ error: "Email and password, please" });
  const person = await checkPassword(email, password);
  if (person === null) return res.status(401).json({ error: "Email or password is wrong" });
  await startSession(res, person.id);
  res.json({ name: person.name });
});

app.get("/me", async (req, res) => {
  const person = await personOfSession(req.cookies.sid);
  if (person === null) return res.status(401).json({ error: "Please log in" });
  res.json({ name: person.name, email: person.email });
});

app.use(router);

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  if (!res.headersSent) res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
