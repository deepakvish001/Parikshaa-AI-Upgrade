import express from "express";
import { addPrint, findCertificate, findPrint, turn } from "./printer.js";

const app = express();
app.use(express.json());

app.post("/prints", (req, res) => {
  const print = addPrint(req.body);
  res.json({ message: "ready", certificate: `/certificates/${print.id}` });
});

// Ready: the certificate.
app.get("/certificates/:id", (req, res) => {
  const certificate = findCertificate(Number(req.params.id));
  if (certificate === undefined) return res.status(404).json({ error: "No such certificate" });
  res.json(certificate);
});

// Ready: the printer calls this address, and does its next print.
app.post("/printer/turn", (req, res) => {
  turn();
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The print room is open"));
