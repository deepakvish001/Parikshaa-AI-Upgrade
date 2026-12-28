import cookieParser from "cookie-parser";
import express from "express";
import { bench } from "./bench.js";
import { router } from "./codes.js";
import { patientOfSession } from "./store.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(bench);
app.use(router);

app.get("/me", async (req, res) => {
  const patient = await patientOfSession(req.cookies.sid);
  if (patient === null) return res.status(401).json({ error: "Please sign in" });
  res.json({ name: patient.name, phone: patient.phone });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  if (!res.headersSent) res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The tablet is on"));
