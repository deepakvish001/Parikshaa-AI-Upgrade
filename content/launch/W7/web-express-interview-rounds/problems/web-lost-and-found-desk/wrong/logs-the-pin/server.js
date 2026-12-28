import cookieParser from "cookie-parser";
import express from "express";
import { z } from "zod";
import { load, save } from "./store.js";

const app = express();

app.use((req, res, next) => {
  res.on("finish", () => req.body?.pin && console.log("login with", req.body.pin));
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`));
  next();
});
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser(process.env.COOKIE_SECRET));

app.post("/login", (req, res) => {
  if (req.body?.pin !== process.env.DESK_PIN) return res.status(401).json({ error: "Wrong pin" });
  res.cookie("desk", "staff", { signed: true, httpOnly: true, sameSite: "lax" });
  res.status(204).end();
});

function staffOnly(req, res, next) {
  if (req.signedCookies.desk !== "staff") return res.status(401).json({ error: "Staff only" });
  next();
}

// One change of the register at a time: each waits for the one before it.
let last = Promise.resolve();
function change(work) {
  const mine = last.then(async () => {
    const items = await load();
    const result = work(items);
    await save(items);
    return result;
  });
  last = mine.catch(() => {});
  return mine;
}

app.get("/items", async (req, res) => {
  res.json(await load());
});

const NewItem = z.object({ title: z.string().trim().min(1), place: z.string().trim().min(1) });
app.post("/items", staffOnly, async (req, res) => {
  const sent = NewItem.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ error: "An item needs a title and a place" });
  const item = await change((items) => {
    const made = { id: items.length + 1, ...sent.data, claimedBy: null };
    items.push(made);
    return made;
  });
  res.status(201).location(`/items/${item.id}`).json(item);
});

const Claim = z.object({ name: z.string().trim().min(1) });
app.post("/items/:id/claim", async (req, res) => {
  const sent = Claim.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ error: "Who is claiming it?" });
  const [status, body] = await change((items) => {
    const item = items.find((i) => String(i.id) === req.params.id);
    if (item === undefined) return [404, { error: "No such item" }];
    if (item.claimedBy !== null) return [409, { error: "Already claimed" }];
    item.claimedBy = sent.data.name;
    return [200, item];
  });
  res.status(status).json(body);
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The desk is open"));
