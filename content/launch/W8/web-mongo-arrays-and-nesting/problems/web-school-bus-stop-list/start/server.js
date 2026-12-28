import express from "express";
import { MongoClient } from "mongodb";
import { addStops, removeStop, cutEnd } from "./routes.js";

const client = new MongoClient(process.env.MONGO_URL);
const routes = client.db().collection("routes");

const app = express();
app.use(express.json());

/** Sends the route as it is now, or 404 when `known` is false. */
async function answer(res, id, known) {
  if (!known) return res.status(404).json({ error: "No such route" });
  const route = await routes.findOne({ _id: id });
  res.json({ route: id, stops: route?.stops });
}

app.post("/routes/:id/stops", async (req, res) => {
  const { id } = req.params;
  await answer(res, id, await addStops(routes, id, req.body.stops));
});

app.delete("/routes/:id/stops/:stop", async (req, res) => {
  const { id, stop } = req.params;
  await answer(res, id, await removeStop(routes, id, stop));
});

app.post("/routes/:id/cut", async (req, res) => {
  const { id } = req.params;
  await answer(res, id, await cutEnd(routes, id, req.body.end));
});

app.listen(process.env.PORT, () => console.log("The routes are ready"));
