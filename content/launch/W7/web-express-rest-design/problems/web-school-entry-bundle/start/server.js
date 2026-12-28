import express from "express";
import { addEntries, load } from "./register.js";

const app = express();
app.use(express.json());

app.get("/entries", async (req, res) => {
  const { entries } = await load();
  res.json(entries);
});

app.post("/entries/bundle", async (req, res) => {
  let saved = 0;
  for (const { athlete, event: id } of req.body.entries) {
    const { events, entries } = await load();
    const event = events.find((one) => one.id === id);
    const taken = entries.filter((one) => one.event === id);
    if (event === undefined || taken.length >= event.seats || taken.some((one) => one.athlete === athlete)) {
      return res.status(400).json({ error: "One of the entries is wrong" });
    }
    await addEntries([{ athlete, event: id }]);
    saved += 1;
  }
  res.json({ saved });
});

// Ready: a body that is not JSON.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  next(err);
});

app.listen(process.env.PORT, () => console.log("The entry desk is open"));
