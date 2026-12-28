import express from "express";
import { GPS_URL } from "./gps-company.js";

const app = express();

app.get("/buses/:no/place", async (req, res) => {
  // Ask the GPS company at GPS_URL, then answer.
  res.status(501).json({ error: "Not written yet" });
});

app.listen(process.env.PORT, () => console.log("The bus board is on"));
