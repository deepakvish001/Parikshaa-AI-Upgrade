import express from "express";
import { addEntries, load } from "./register.js";

const app = express();
app.use(express.json());

const MOST = 50;
const isText = (value) => typeof value === "string" && value !== "";

app.get("/entries", async (req, res) => {
  const { entries } = await load();
  res.json(entries);
});

// One answer for each entry of the bundle, in the same order. Saves nothing.
// A good entry takes its seat here at once, so the later ones see it.
function judge(bundle, { events, entries }) {
  const taken = new Map(events.map(({ id }) => [id, new Set()]));
  for (const { athlete, event } of entries) taken.get(event).add(athlete);
  const seats = new Map(events.map((event) => [event.id, event.seats]));

  const before = new Map([...taken].map(([id, athletes]) => [id, athletes.size]));
  return bundle.map((entry, index) => {
    const fault = (status, error) => ({ index, status, error });
    if (!isText(entry?.athlete) || !isText(entry.event)) return fault(400, "An entry needs an athlete and an event");
    const athletes = taken.get(entry.event);
    if (athletes === undefined) return fault(404, `There is no event ${entry.event}`);
    if (athletes.has(entry.athlete)) return fault(409, `${entry.athlete} is in this event already`);
    if (before.get(entry.event) >= seats.get(entry.event)) return fault(409, "This event is full");
    athletes.add(entry.athlete);
    return { index, status: 201 };
  });
}

// One bundle at a time: each waits for the one before it.
let last = Promise.resolve();
function inTurn(work) {
  const mine = last.then(work);
  last = mine.catch(() => {});
  return mine;
}

app.post("/entries/bundle", async (req, res) => {
  const bundle = req.body?.entries;
  if (!Array.isArray(bundle) || bundle.length === 0 || bundle.length > MOST) {
    return res.status(400).json({ error: `Send a list of 1 to ${MOST} entries` });
  }
  const all = req.query.all === "true";

  const [status, body] = await inTurn(async () => {
    const results = judge(bundle, await load());
    const faults = results.filter((result) => result.status !== 201);
    if (all && faults.length > 0) return [422, { error: "Nothing was saved", faults }];

    const good = results.filter((result) => result.status === 201);
    const added = await addEntries(good.map((result) => bundle[result.index]));
    good.forEach((result, i) => (result.entry = added[i]));
    return [all ? 201 : 207, { results }];
  });
  res.status(status).json(body);
});

// Ready: a body that is not JSON.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  next(err);
});

app.listen(process.env.PORT, () => console.log("The entry desk is open"));
