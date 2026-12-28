import express from "express";
import { MongoClient, ObjectId } from "mongodb";
import { add, close, makeRules, open } from "./logins.js";

const logins = new MongoClient(process.env.MONGO_URL).db().collection("logins");
await makeRules(logins);

const app = express();
app.use(express.json());

const shown = ({ _id, name, phone, email, active }) => ({ id: _id, name, phone, email, active });
const inUse = (res) => res.status(409).json({ error: "Another login uses this email" });

app.get("/logins", async (req, res) => {
  res.json((await logins.find().toArray()).map(shown));
});

app.post("/logins", async (req, res) => {
  const { name, phone, email } = req.body;
  const login = { _id: new ObjectId(), name, phone, active: true };
  if (email) login.email = email;
  if (!(await add(logins, login))) return inUse(res);
  res.status(201).json(shown(await logins.findOne({ _id: login._id })));
});

app.post("/logins/:id/:what", async (req, res) => {
  const _id = new ObjectId(req.params.id);
  const change = { close, open }[req.params.what];
  if (!change) return res.status(404).json({ error: "Only close and open" });
  if (!(await change(logins, _id))) return inUse(res);
  res.json(shown(await logins.findOne({ _id })));
});

app.listen(process.env.PORT, () => console.log("The parents' page is ready"));
