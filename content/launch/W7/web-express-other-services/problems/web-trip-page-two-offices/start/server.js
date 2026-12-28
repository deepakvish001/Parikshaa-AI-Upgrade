import express from "express";
import { NEWS_URL, SEATS_URL } from "./offices.js";

const app = express();

app.get("/trips/:id", async (req, res) => {
  // Ask both offices, then answer with what there is.
  res.status(501).json({ error: "Not written yet" });
});

app.listen(process.env.PORT, () => console.log("The trip pages are open"));
