import { createHash } from "node:crypto";
import express from "express";
import { find, readRoute, save } from "./routes.js";

const app = express();
app.use(express.json());

// The tag is made from the route itself: another route, another tag.
function tagOf(route) {
  return `"${createHash("sha256").update(JSON.stringify(route)).digest("base64url").slice(0, 20)}"`;
}

// Looking at the route and saving it must not be parted by another save.
let last = Promise.resolve();
function oneAtATime(work) {
  const mine = last.then(work);
  last = mine.catch(() => {});
  return mine;
}

app.get("/routes/:no", async (req, res) => {
  const route = await find(req.params.no);
  if (!route) return res.status(404).json({ error: "No such route" });
  res.set("ETag", tagOf(route)).json(route);
});

app.put("/routes/:no", async (req, res) => {
  const { no } = req.params;
  const wanted = req.get("If-Match");

  await oneAtATime(async () => {
    const now = await find(no);
    if (!now) return res.status(404).json({ error: "No such route" });
    if (!wanted) return res.status(428).json({ error: "Open the route first, then save it with If-Match" });
    if (wanted !== "*" && wanted !== tagOf(now)) {
      return res.status(412).set("ETag", tagOf(now)).json({ error: "Someone else saved this route", now });
    }

    const route = readRoute(req.body);
    if (!route) return res.status(400).json({ error: "A route needs a name, a fare and a last bus" });
    await save(no, route);
    res.set("ETag", tagOf(route)).json(route);
  });
});

app.listen(process.env.PORT, () => console.log("The route register is open"));
