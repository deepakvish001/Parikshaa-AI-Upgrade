import express from "express";
import { MongoClient, ObjectId } from "mongodb";
import { add, makeRules, move } from "./timetable.js";

const entries = new MongoClient(process.env.MONGO_URL).db().collection("entries");
await makeRules(entries);

const app = express();
app.use(express.json());

const shown = ({ _id, ...rest }) => ({ id: _id, ...rest });
const clash = (res, taken) => res.status(409).json({ error: `This ${taken} is busy in that period`, taken });

app.get("/entries", async (req, res) => {
  res.json((await entries.find().toArray()).map(shown));
});

app.post("/entries", async (req, res) => {
  const { day, period, room, teacher, cls } = req.body;
  const entry = { _id: new ObjectId(), day, period, room, teacher, cls };
  const taken = await add(entries, entry);
  if (taken) return clash(res, taken);
  res.status(201).json(shown(entry));
});

app.patch("/entries/:id", async (req, res) => {
  const _id = new ObjectId(req.params.id);
  const taken = await move(entries, _id, req.body.day, req.body.period);
  if (taken) return clash(res, taken);
  res.json(shown(await entries.findOne({ _id })));
});

app.listen(process.env.PORT, () => console.log("The timetable is ready"));
