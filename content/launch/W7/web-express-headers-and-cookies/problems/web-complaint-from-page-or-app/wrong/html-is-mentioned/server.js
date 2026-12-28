import express from "express";
import { addComplaint, findComplaint } from "./complaints.js";
import { complaintPage, formPage } from "./pages.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

const SAFE = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (text) => text.replace(/[&<>"']/g, (sign) => SAFE[sign]);

app.get("/", (req, res) => {
  res.send(formPage);
});

app.post("/complaints", (req, res) => {
  const { bus, text } = req.body ?? {};
  if (!isFilled(bus) || !isFilled(text)) return res.status(400).json({ error: "Which bus, and what happened?" });

  const complaint = addComplaint({ bus, text });
  const address = `/complaints/${complaint.id}`;
  // What was sent tells who is calling: only a page sends a form.
  if (req.is("urlencoded")) return res.redirect(303, address);
  res.status(201).location(address).json(complaint);
});

app.get("/complaints/:id", (req, res) => {
  const complaint = findComplaint(req.params.id);
  if (complaint === undefined) return res.status(404).json({ error: "No such complaint" });

  const accept = req.get("Accept") ?? "*/*";
  if (accept.includes("text/html")) {
    const { id, bus, text } = complaint;
    return res.send(complaintPage({ id, bus: escapeHtml(bus), text: escapeHtml(text) }));
  }
  if (accept.includes("json") || accept.includes("*/*")) return res.json(complaint);
  res.status(406).json({ error: "We have JSON and HTML" });
});

app.listen(process.env.PORT, () => console.log("The complaint box is open"));
