import express from "express";
import { addComplaint, findComplaint } from "./complaints.js";
import { complaintPage, formPage } from "./pages.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

const escapeHtml = (text) =>
  text
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
    .replaceAll("&", "&amp;");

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

  // JSON stands first: it is the choice when the caller takes anything.
  res.format({
    json: () => res.json(complaint),
    html: () => {
      const { id, bus, text } = complaint;
      res.send(complaintPage({ id, bus: escapeHtml(bus), text: escapeHtml(text) }));
    },
    default: () => res.status(406).json({ error: "We have JSON and HTML" }),
  });
});

app.listen(process.env.PORT, () => console.log("The complaint box is open"));
