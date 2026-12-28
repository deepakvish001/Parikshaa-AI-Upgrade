import express from "express";
import { meter } from "./db.js";
import { addCard, addFault, cardsOf, readCard } from "./store.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

const orNone = (res, card) => (card ? res.json(card) : res.status(404).json({ error: "No such card" }));

app.post("/cards", async (req, res) => res.status(201).json(await addCard(req.body)));
app.get("/cards", async (req, res) => res.json(await cardsOf(req.query.phone)));
app.get("/cards/:no", async (req, res) => orNone(res, await readCard(req.params.no)));
app.post("/cards/:no/faults", async (req, res) => orNone(res, await addFault(req.params.no, req.body.text)));

app.listen(process.env.PORT, () => console.log("The counter is open"));
