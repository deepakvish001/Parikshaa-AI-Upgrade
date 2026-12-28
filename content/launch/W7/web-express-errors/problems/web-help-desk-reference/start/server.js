import express from "express";
import { helpDesk } from "./help-desk.js";

const app = express();
app.use(express.json());
app.use(helpDesk);

app.use((err, req, res, next) => {
  // Handy while we were building it.
  res.status(err.status ?? 500).json({ error: err.message, stack: err.stack });
});

app.listen(process.env.PORT, () => console.log("The help desk is open"));
