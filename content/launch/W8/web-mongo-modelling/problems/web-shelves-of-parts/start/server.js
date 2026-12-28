import express from "express";
import { meter } from "./db.js";
import { addShelf, moveShelf, readShelf, renameShelf, shelvesUnder } from "./store.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

app.post("/shelves", async (req, res) => res.status(201).json(await addShelf(req.body)));
app.get("/shelves/:id", async (req, res) => res.json(await readShelf(req.params.id)));
app.get("/shelves/:id/under", async (req, res) => res.json(await shelvesUnder(req.params.id)));
app.post("/shelves/:id/move", async (req, res) => res.json(await moveShelf(req.params.id, req.body.to)));
app.patch("/shelves/:id", async (req, res) => res.json(await renameShelf(req.params.id, req.body.name)));

app.use((error, req, res, next) => {
  if (!error.status) console.error(error);
  res.status(error.status ?? 500).json({ error: error.message });
});

app.listen(process.env.PORT, () => console.log("The store room is open"));
