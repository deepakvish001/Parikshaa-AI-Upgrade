import express from "express";
import { countCall, office } from "./office.js";
import { street } from "./street.js";

const app = express();

app.use((req, res, next) => {
  if (!req.path.startsWith("/office/")) return next();
  if (req.get("x-office-key") !== process.env.OFFICE_KEY) {
    return res.status(401).json({ error: "Office key needed" });
  }
  countCall();
  next();
});

app.use(street);
app.use("/office", office);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(process.env.PORT, () => console.log("The market is open"));
