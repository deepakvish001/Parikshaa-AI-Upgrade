import cookieParser from "cookie-parser";
import express from "express";
import { router as account } from "./account.js";
import { bench } from "./bench.js";
import { router as reset } from "./reset.js";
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

/** Lets only a logged-in person through, as `req.person`: { id, name, email }. */
async function signedIn(req, res, next) {
  req.person = await personOfSession(req.cookies.sid);
  if (req.person === null) return res.status(401).json({ error: "Please log in" });
  next();
}

app.get("/me", signedIn, (req, res) => res.json({ name: req.person.name, email: req.person.email }));
app.use("/account", signedIn);
app.use(account);
app.use(reset);

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  if (!res.headersSent) res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
