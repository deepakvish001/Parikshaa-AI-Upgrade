import express from "express";
import { addComplaint, findComplaint } from "./complaints.js";
import { complaintPage, formPage } from "./pages.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {
  res.send(formPage);
});

app.post("/complaints", (req, res) => {
  const complaint = addComplaint(req.body);
  // The app is content with this. What does a person with a browser see?
  res.json(complaint);
});

app.get("/complaints/:id", (req, res) => {
  const complaint = findComplaint(req.params.id);
  if (complaint === undefined) return res.status(404).json({ error: "No such complaint" });
  res.send(complaintPage(complaint));
});

app.listen(process.env.PORT, () => console.log("The complaint box is open"));
