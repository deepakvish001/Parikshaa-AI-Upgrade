import express from "express";
import { office } from "./office.js";
import { street } from "./street.js";

const app = express();

app.use(street);
app.use("/office", office);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(process.env.PORT, () => console.log("The market is open"));
